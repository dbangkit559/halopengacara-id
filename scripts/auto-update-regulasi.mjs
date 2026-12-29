/**
 * Auto-update Ringkasan Regulasi Indonesia ke Supabase (public.regulasi_briefs).
 * Dijalankan otomatis oleh GitHub Actions setiap hari pukul 09:00 WIB (02:00 UTC).
 *
 * Penggunaan:
 *   node scripts/auto-update-regulasi.mjs [--dry-run] [--count 2]
 */

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const countIdx = args.indexOf('--count');
const TARGET_COUNT = countIdx !== -1 ? Math.max(1, Number(args[countIdx + 1]) || 2) : 2;

const GEMINI_API_KEY = String(process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODEL = String(process.env.GEMINI_MODEL || 'gemini-4-hydrogen').trim();
const SUPABASE_URL = String(process.env.SUPABASE_URL || '').trim().replace(/\/rest\/v1\/?$/i, '');
const SUPABASE_KEY = String(
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || ''
).trim();

if (!GEMINI_API_KEY) {
  console.error('Missing GEMINI_API_KEY');
  process.exit(1);
}

async function fetchExistingNumbers() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return new Set();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/regulasi_briefs?select=number&limit=500`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });
  if (!res.ok) return new Set();
  const rows = await res.json();
  return new Set(
    (Array.isArray(rows) ? rows : []).map((r) => String(r.number || '').toLowerCase().trim())
  );
}

async function fetchRecentRegulationNews() {
  const query = encodeURIComponent(
    '(site:peraturan.bpk.go.id OR site:jdih.setneg.go.id OR site:mkri.id OR "resmi diundangkan" OR "resmi berlaku") ("Undang-Undang" OR "Peraturan Pemerintah" OR "Perpres") Indonesia'
  );
  const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=id&gl=ID&ceid=ID:id`;
  const res = await fetch(rssUrl);
  if (!res.ok) return [];
  const xml = await res.text();
  const items = [];
  const regex = /<item>[\s\S]*?<title><!\[CDATA\[(.*?)\]\]><\/title>[\s\S]*?<link>(.*?)<\/link>[\s\S]*?<pubDate>(.*?)<\/pubDate>[\s\S]*?<\/item>/g;
  let m;
  while ((m = regex.exec(xml)) !== null && items.length < 15) {
    items.push({ title: m[1], link: m[2], pubDate: m[3] });
  }
  return items;
}

const STATUTE_NUMBER_RE = /\b(UU|PP|Perpres|Perppu|Permen|Perma|POJK|SEMA|Inpres|Tap\s+MPR)\b.*\bNo\.?\s*\d+.*\bTahun\s*(19|20)\d{2}\b/i;
const OFFICIAL_DOMAIN_RE = /^https:\/\/([a-z0-9-]+\.)*(bpk\.go\.id|setneg\.go\.id|kemenkum\.go\.id|kemenkumham\.go\.id|dpr\.go\.id|mkri\.id|mahkamahagung\.go\.id|ojk\.go\.id|pajak\.go\.id|go\.id)(\/|$)/i;

function isValidBrief(item) {
  const num = String(item.number || '').trim();
  const url = String(item.official_source_url || '').trim();
  if (!item.title || !item.summary || String(item.summary).trim().length < 40) return false;
  if (!STATUTE_NUMBER_RE.test(num)) return false;
  if (!OFFICIAL_DOMAIN_RE.test(url)) return false;
  return true;
}

async function generateBriefs(newsItems, existingNumbers) {
  const existingList = Array.from(existingNumbers).slice(0, 60).join(', ') || '(belum ada)';
  const headlines = newsItems.map((n, i) => `${i + 1}. ${n.title} (${n.pubDate})`).join('\n');

  const prompt = `Anda adalah editor hukum Indonesia untuk Halopengacara.id.
Berdasarkan daftar berita regulasi berikut, pilihkan ${TARGET_COUNT} peraturan perundang-undangan Indonesia yang NYATA, PENTING, dan BELUM ada di daftar berikut: ${existingList}.

Daftar berita terbaru:
${headlines || '(tidak ada berita RSS, pilih peraturan nasional penting Indonesia yang nyata dan masih berlaku)'}

Aturan WAJIB:
- Jangan mengarang nomor undang-undang/PP/Perpres. Hanya tulis peraturan yang benar-benar ada.
- Jika ragu tentang tanggal berlaku, tulis "Lihat ketentuan resmi di JDIH".
- Output HARUS berupa JSON array murni (tanpa markdown) dengan struktur tiap objek:
{
  "title": "Judul singkat peraturan",
  "number": "UU No. X Tahun YYYY / PP No. X Tahun YYYY",
  "category": "Pidana" | "Bisnis & Korporasi" | "Ketenagakerjaan" | "Hukum Pajak" | "Teknologi & Data",
  "status": "Masih Berlaku" | "Sebagian Diubah" | "Masa Transisi / Berlaku",
  "enacted_date": "Tanggal diundangkan",
  "effective_date": "Tanggal berlaku",
  "summary": "Ringkasan 2-3 kalimat bahasa Indonesia yang mudah dipahami.",
  "who_is_affected": ["pihak 1", "pihak 2"],
  "key_points": ["poin 1", "poin 2", "poin 3"],
  "official_source_url": "https://peraturan.bpk.go.id/",
  "official_source_label": "JDIH BPK RI"
}`;

  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      input: prompt,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const rawText =
    data?.outputs?.[0]?.content?.[0]?.text ||
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data?.output_text ||
    '';

  const jsonMatch = rawText.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error(`Failed to parse JSON array from model output: ${rawText.slice(0, 300)}`);
  }
  return JSON.parse(jsonMatch[0]);
}

async function main() {
  const existingNumbers = await fetchExistingNumbers();
  const newsItems = await fetchRecentRegulationNews();
  console.log(`[regulasi] Existing: ${existingNumbers.size}, RSS items: ${newsItems.length}`);

  const candidates = await generateBriefs(newsItems, existingNumbers);
  const toInsert = [];

  for (const item of candidates) {
    const numKey = String(item.number || '').toLowerCase().trim();
    if (!numKey || existingNumbers.has(numKey)) continue;
    if (!isValidBrief(item)) {
      console.warn(`[regulasi] Skipped invalid/unverified brief: ${item.number || item.title}`);
      continue;
    }
    const slug = numKey.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    toInsert.push({
      id: `reg-${slug}`,
      title: String(item.title).trim(),
      number: String(item.number).trim(),
      category: String(item.category || 'Bisnis & Korporasi'),
      status: String(item.status || 'Masih Berlaku'),
      enacted_date: String(item.enacted_date || '-'),
      effective_date: String(item.effective_date || 'Lihat ketentuan resmi di JDIH'),
      summary: String(item.summary || '').trim(),
      who_is_affected: Array.isArray(item.who_is_affected) ? item.who_is_affected : [],
      key_points: Array.isArray(item.key_points) ? item.key_points : [],
      official_source_url: String(item.official_source_url || 'https://peraturan.bpk.go.id/'),
      official_source_label: String(item.official_source_label || 'JDIH BPK RI'),
    });
    existingNumbers.add(numKey);
  }

  console.log(`[regulasi] Prepared ${toInsert.length} new brief(s).`);
  if (DRY_RUN) {
    console.log(JSON.stringify(toInsert, null, 2));
    return;
  }

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY/ANON_KEY');
    process.exit(1);
  }

  if (toInsert.length === 0) {
    console.log('[regulasi] Nothing new to insert.');
    return;
  }

  const insRes = await fetch(`${SUPABASE_URL}/rest/v1/regulasi_briefs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      Prefer: 'resolution=ignore-duplicates',
    },
    body: JSON.stringify(toInsert),
  });

  if (!insRes.ok) {
    const errText = await insRes.text();
    throw new Error(`Supabase insert failed ${insRes.status}: ${errText}`);
  }
  console.log(`[regulasi] Successfully inserted ${toInsert.length} brief(s) into Supabase.`);
}

main().catch((err) => {
  console.error('[regulasi] Fatal error:', err);
  process.exit(1);
});
