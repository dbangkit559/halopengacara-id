#!/usr/bin/env node
/**
 * Otomatis menemukan topik/kata kunci hukum Indonesia yang sedang viral & relevan
 * (menggunakan Google News RSS Indonesia), menyusun artikel SEO berbobot dengan
 * sumber resmi + disclaimer "bukan nasihat hukum" via Gemini Interactions API
 * (gemini-4-hydrogen, dengan fallback generateContent), lalu langsung mempostingnya
 * ke tabel public.articles di Supabase.
 *
 * Pemakaian:
 *   node scripts/auto-publish-article.mjs            # generate & post ke Supabase
 *   node scripts/auto-publish-article.mjs --dry-run  # uji generate tanpa insert DB
 *   node scripts/auto-publish-article.mjs --category "Ketenagakerjaan"
 */

import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';

// --- Helper env loader (.env.local opsional untuk run lokal) ---
function cleanEnv(raw) {
  return String(raw || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/\\[rn]/g, '')
    .trim();
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf-8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = cleanEnv(trimmed.slice(eq + 1));
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
loadEnvFile(path.join(rootDir, '.env.local'));

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const categoryArgIdx = args.indexOf('--category');
const FORCED_CATEGORY = categoryArgIdx !== -1 ? args[categoryArgIdx + 1] : null;

const GEMINI_API_KEY = cleanEnv(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY);
const GEMINI_MODEL = cleanEnv(process.env.GEMINI_MODEL || 'gemini-4-hydrogen');
const SUPABASE_URL = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL).replace(/\/rest\/v1\/?$/i, '');
const SUPABASE_KEY = cleanEnv(
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY
);

if (!GEMINI_API_KEY) {
  console.error('[ERROR] GEMINI_API_KEY / VITE_GEMINI_API_KEY belum diset.');
  process.exit(1);
}
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('[ERROR] SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY / SUPABASE_ANON_KEY belum diset.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
];

const CATEGORIES = [
  'Pidana',
  'Perdata',
  'Hukum Keluarga',
  'Bisnis & Korporasi',
  'Ketenagakerjaan',
  'Properti',
  'Hak Kekayaan Intelektual',
  'Hukum Pajak',
  'Umum',
];

const NEWS_QUERIES = {
  'Pidana': 'hukum pidana KUHP KUHAP indonesia',
  'Perdata': 'gugatan perdata wanprestasi pengadilan negeri indonesia',
  'Hukum Keluarga': 'hukum keluarga perceraian hak asuh anak mahkamah agung indonesia',
  'Bisnis & Korporasi': 'regulasi bisnis UMKM OSS izin usaha hukum korporasi indonesia',
  'Ketenagakerjaan': 'aturan PHK pesangon PKWT UMK ketenagakerjaan indonesia',
  'Properti': 'sertifikat tanah elektronik sengketa properti PBG ATR BPN indonesia',
  'Hak Kekayaan Intelektual': 'hak cipta merek paten DJKI pelanggaran HKI indonesia',
  'Hukum Pajak': 'aturan pajak DJP coretax SPT PPh PPN indonesia',
  'Umum': 'putusan MK MA aturan hukum baru indonesia',
};

const COVER_BY_CATEGORY = {
  'Pidana': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000',
  'Perdata': 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000',
  'Hukum Keluarga': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000',
  'Bisnis & Korporasi': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000',
  'Ketenagakerjaan': 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000',
  'Properti': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000',
  'Hak Kekayaan Intelektual': 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000',
  'Hukum Pajak': 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000',
  'Umum': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000',
};

const FALLBACK_TOPICS = {
  'Pidana': 'Hak tersangka dan asas praduga tak bersalah dalam pemeriksaan pidana di Indonesia',
  'Perdata': 'Perbedaan wanprestasi dan perbuatan melawan hukum beserta langkah gugatannya',
  'Hukum Keluarga': 'Pembagian harta bersama dan hak asuh anak menurut hukum Indonesia',
  'Bisnis & Korporasi': 'Panduan legalitas usaha UMKM: NIB, OSS RBA, dan pemilihan badan usaha PT vs CV',
  'Ketenagakerjaan': 'Hak pesangon dan kompensasi PHK pekerja PKWT dan PKWTT di Indonesia',
  'Properti': 'Cara memeriksa keaslian sertifikat tanah dan dokumen wajib sebelum jual beli rumah',
  'Hak Kekayaan Intelektual': 'Prosedur pendaftaran merek dagang di DJKI dan perbedaan hak cipta serta paten',
  'Hukum Pajak': 'Kewajiban NPWP, pelaporan SPT Tahunan, dan sanksi keterlambatan pajak di Indonesia',
  'Umum': 'Cara memperoleh bantuan hukum gratis dan memilih advokat berlisensi di Indonesia',
};

const MANDATORY_DISCLAIMER_MD =
  '\n\n---\n\n> **Disclaimer:** Artikel ini disusun untuk tujuan edukasi dan literasi hukum Indonesia semata, bukan nasihat hukum maupun pendapat hukum resmi, dan tidak menggantikan konsultasi dengan advokat, notaris, atau profesional berlisensi lainnya. Peraturan perundang-undangan dapat berubah; selalu periksa teks resmi terbaru sebelum mengambil keputusan hukum.';

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function isSafeHttpUrl(raw) {
  if (!raw) return undefined;
  try {
    const u = new URL(String(raw).trim());
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return undefined;
    if (/(^|\.)example\.(com|org|net)$/i.test(u.hostname)) return undefined;
    return u.toString();
  } catch {
    return undefined;
  }
}

function todayWIB() {
  const now = new Date();
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return wib.toISOString().slice(0, 10);
}

function estimateReadTime(markdown) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 200))} Menit`;
}

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

/**
 * Ambil berita hukum Indonesia terbaru dari Google News RSS (gratis, tanpa kuota API).
 */
async function fetchTrendingNews(category) {
  const query = NEWS_QUERIES[category] || NEWS_QUERIES['Umum'];
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=id&gl=ID&ceid=ID:id`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'HalopengacaraAutoEditorial/1.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let m;
    while ((m = itemRegex.exec(xml)) !== null && items.length < 10) {
      const block = m[1];
      const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
      const pubMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const srcMatch = block.match(/<source[^>]*>([\s\S]*?)<\/source>/);
      const rawTitle = decodeXml(titleMatch?.[1] || '');
      const link = isSafeHttpUrl(decodeXml(linkMatch?.[1] || ''));
      const source = decodeXml(srcMatch?.[1] || '');
      const pubDate = decodeXml(pubMatch?.[1] || '');
      if (rawTitle && link) {
        items.push({ title: rawTitle, link, source, pubDate });
      }
    }
    return items;
  } catch (err) {
    console.warn('[WARN] Gagal mengambil Google News RSS:', err?.message || err);
    return [];
  }
}

/**
 * Panggil Gemini Interactions API (gemini-4-hydrogen), dengan fallback ke generateContent.
 */
async function askGeminiText(prompt) {
  // 1. Interactions API (mendukung key AQ.* dan gemini-4-hydrogen)
  const t0 = Date.now();
  try {
    const res = await fetch(INTERACTIONS_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(300000),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY,
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(`Interactions API HTTP ${res.status}: ${data?.error?.message || JSON.stringify(data).slice(0, 200)}`);
    }
    const outputs = (data?.steps || [])
      .filter((s) => s?.type === 'model_output')
      .flatMap((s) => s?.content || [])
      .filter((c) => c?.type === 'text' && typeof c?.text === 'string')
      .map((c) => c.text);
    const text = outputs.join('\n').trim();
    if (text) {
      console.log(`[GEMINI] Selesai dalam ${((Date.now() - t0) / 1000).toFixed(1)}s (${text.length} karakter)`);
      return text;
    }
    throw new Error('Interactions API mengembalikan respons kosong.');
  } catch (err) {
    console.warn(`[WARN] Interactions API gagal (${((Date.now() - t0) / 1000).toFixed(1)}s), mencoba fallback generateContent:`, err?.message || err);
  }

  // 2. Fallback classic generateContent (bila memakai AIza... key)
  let lastError = null;
  for (const model of FALLBACK_MODELS) {
    try {
      const res = await ai.models.generateContent({ model, contents: prompt });
      const text = (res?.text || '').trim();
      if (text) return text;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Semua endpoint Gemini gagal merespons.');
}

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || '').trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error(`Respons AI bukan JSON valid: ${candidate.slice(0, 200)}`);
  }
  return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
}

async function fetchExistingArticles() {
  const { data, error } = await supabase
    .from('articles')
    .select('id, slug, title, category, publishedAt, created_at')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    throw new Error(`Gagal membaca daftar artikel dari Supabase: ${error.message}`);
  }
  return data || [];
}

function pickNextCategory(existing) {
  if (FORCED_CATEGORY && CATEGORIES.includes(FORCED_CATEGORY)) {
    return FORCED_CATEGORY;
  }
  const lastSeen = new Map();
  for (const cat of CATEGORIES) lastSeen.set(cat, 0);
  existing.forEach((row, idx) => {
    if (CATEGORIES.includes(row.category) && lastSeen.get(row.category) === 0) {
      lastSeen.set(row.category, existing.length - idx);
    }
  });
  const sorted = [...CATEGORIES].sort((a, b) => (lastSeen.get(a) ?? 0) - (lastSeen.get(b) ?? 0));
  return sorted[0];
}

async function discoverTrendingTopic(category, existing, newsItems) {
  const dateStr = todayWIB();
  const recentTitles = existing.slice(0, 25).map((a) => `- ${a.title}`).join('\n') || '(belum ada artikel)';
  const newsList = newsItems.length > 0
    ? newsItems.map((n, i) => `[${i}] ${n.title} | Sumber: ${n.source || 'Media Indonesia'} | Tanggal: ${n.pubDate}`).join('\n')
    : '(tidak ada feed berita terbaru)';

  const prompt = `Tanggal hari ini: ${dateStr} (WIB).
Kamu adalah analis tren SEO & editor hukum senior untuk Halopengacara.id di Indonesia.

Berikut daftar berita hukum Indonesia terbaru dari Google News RSS untuk kategori "${category}":
${newsList}

Daftar artikel yang sudah terbit (hindari topik duplikat):
${recentTitles}

TUGAS: Pilih 1 topik edukasi hukum Indonesia yang sedang ramai/relevan dan bernilai pencarian SEO tinggi (utamakan berbasis salah satu berita di atas; jangan angkat gosip/hoaks/pencemaran nama baik individu).

Balas HANYA dengan JSON murni tanpa teks tambahan:
{
  "topic": "Topik edukasi hukum yang jelas & menarik",
  "focusKeyword": "1 frasa kata kunci SEO utama bahasa Indonesia",
  "angle": "Sudut pandang edukatif & dasar hukum Indonesia yang harus dijelaskan",
  "selectedNewsIndices": [0, 1]
}`;

  try {
    const raw = await askGeminiText(prompt);
    const parsed = parseJsonResponse(raw);
    const indices = Array.isArray(parsed.selectedNewsIndices)
      ? parsed.selectedNewsIndices.filter((i) => Number.isInteger(i) && i >= 0 && i < newsItems.length).slice(0, 3)
      : [];
    const matchedNews = indices.length > 0
      ? indices.map((i) => newsItems[i])
      : newsItems.slice(0, 2);
    if (parsed.topic) {
      return {
        topic: String(parsed.topic).trim(),
        focusKeyword: String(parsed.focusKeyword || parsed.topic).trim(),
        angle: String(parsed.angle || '').trim(),
        isTrending: matchedNews.length > 0,
        relatedNews: matchedNews,
      };
    }
  } catch (err) {
    console.warn('[WARN] Gagal riset topik trending, memakai fallback:', err?.message || err);
  }

  return {
    topic: newsItems[0]?.title || FALLBACK_TOPICS[category] || FALLBACK_TOPICS['Umum'],
    focusKeyword: category.toLowerCase(),
    angle: 'Jelaskan dasar hukum, hak & kewajiban, langkah praktis, dan FAQ yang akurat.',
    isTrending: newsItems.length > 0,
    relatedNews: newsItems.slice(0, 2),
  };
}

async function generateArticle(category, topicInfo) {
  const dateStr = todayWIB();
  const refBlock = topicInfo.relatedNews.length > 0
    ? topicInfo.relatedNews.map((n, i) => `${i + 1}. "${n.title}" — ${n.source || 'Media'} (${n.pubDate})`).join('\n')
    : '(tidak ada referensi berita eksternal; gunakan peraturan perundang-undangan resmi Indonesia)';

  const prompt = `Tanggal hari ini: ${dateStr} (WIB).
Kamu adalah editor hukum senior untuk Halopengacara.id, pusat literasi hukum Indonesia.

TUGAS: Susun satu artikel edukasi hukum Indonesia yang berbobot, akurat, relevan dengan isu terbaru, dan SEO-optimized.
- Topik: "${topicInfo.topic}"
- Kategori website: "${category}"
- Kata kunci utama (focusKeyword): "${topicInfo.focusKeyword}"
- Sudut bahasan: "${topicInfo.angle}"
- Referensi berita terbaru (hanya gunakan sebagai konteks isu publik):
${refBlock}

ATURAN AKURASI & ANTI-HOAKS (WAJIB):
- Hanya rujuk peraturan perundang-undangan, putusan pengadilan, atau sumber resmi Indonesia yang benar-benar ada (UUD 1945, KUHP/KUHPerdata, UU, PP, Perpres, Permen, Putusan MA/MK, peraturan.go.id, JDIH MA/MK/Kementerian, DJKI, DJP, OJK, BPN).
- Hanya rujuk pakar hukum, buku teks hukum, atau kamus hukum yang benar-benar ada dan relevan dengan bidangnya (mis. karya Prof. Moeljatno, Prof. Satjipto Rahardjo, Prof. R. Subekti, Prof. Sudikno Mertokusumo, Prof. Andi Hamzah, Prof. Jimly Asshiddiqie, Prof. Wirjono Prodjodikoro, Prof. M. Yahya Harahap, Prof. Maria S.W. Sumardjono, Prof. Hikmahanto Juwana, Kamus Hukum/KBBI, atau Black's Law Dictionary untuk istilah hukum umum/Latin).
- DILARANG mengarang nomor undang-undang, nomor pasal, nomor putusan, tanggal, angka sanksi, nomor halaman, ISBN, judul buku fiktif, kutipan langsung fiktif, atau URL palsu. Bila tidak hafal redaksi persis ucapan pakar, sajikan sebagai parafrasa/doktrin umum pakar tersebut (bukan tanda kutip palsu). Kosongkan field url ("") bila tidak pasti.
- DILARANG menulis berita bohong, klaim tanpa dasar, opini provokatif, atau menyudutkan pihak tertentu.
- Bila sebuah ketentuan berpotensi berubah atau sedang berkembang, nyatakan secara hati-hati dan sarankan pembaca memverifikasi teks resmi terbaru.

STRUKTUR KONTEN (Markdown murni, tanpa HTML):
- Minimal 900 kata, Bahasa Indonesia profesional namun mudah dipahami masyarakat awam.
- title: 50-70 karakter, memuat focusKeyword.
- excerpt: meta description 140-160 karakter, memuat focusKeyword.
- Pembuka 2-3 paragraf langsung menjawab kebutuhan pembaca.
- Bagian H2 (##) dan H3 (###):
  1. Konteks & Dasar Hukum di Indonesia
  2. Penjelasan Pokok / Ketentuan Utama
  3. Edukasi Hukum Menurut Pakar, Buku & Kamus Hukum (wajib bahas istilah kunci beserta definisi menurut kamus hukum/KBBI/doktrin dan pandangan/ajaran pakar hukum Indonesia yang relevan — parafrasa akurat tanpa kutipan palsu)
  4. Hak dan Kewajiban Para Pihak
  5. Langkah Praktis & Dokumen Penting
  6. Hal yang Perlu Dihindari
  7. Pertanyaan Umum (FAQ) — 3 sampai 4 tanya-jawab (### Pertanyaan)
- Tutup dengan paragraf disclaimer bahwa artikel bersifat edukasi, BUKAN nasihat hukum, dan tidak menggantikan konsultasi dengan advokat berlisensi.

Balas HANYA dengan JSON murni tanpa teks lain di luar JSON:
{
  "title": "Judul SEO 50-70 karakter",
  "slug": "slug-url-lowercase-tanda-hubung",
  "focusKeyword": "kata kunci utama",
  "excerpt": "Meta description 140-160 karakter",
  "content": "Isi artikel lengkap dalam Markdown (gunakan \\n untuk baris baru)",
  "keywords": ["kata kunci 1", "kata kunci 2", "kata kunci 3", "kata kunci 4", "kata kunci 5"],
  "sources": [
    {
      "regulation": "Label jenis/kode, mis. UU 1/2023 | Buku / Doktrin | Kamus Hukum | Putusan MK",
      "title": "Nama lengkap peraturan / judul buku & penulis / kamus resmi",
      "url": "",
      "note": "Pasal/konsep/istilah yang dirujuk (jangan mengarang nomor halaman/ISBN)"
    }
  ]
}
Pastikan field "sources" memuat 4-7 sumber gabungan: minimal 2 peraturan/putusan resmi Indonesia + minimal 1-2 buku/doktrin pakar atau kamus hukum yang nyata & relevan.`;

  const raw = await askGeminiText(prompt);
  const parsed = parseJsonResponse(raw);

  const aiSources = Array.isArray(parsed.sources)
    ? parsed.sources
        .filter((s) => s && (s.title || s.regulation))
        .map((s) => ({
          title: String(s.title || s.regulation).trim(),
          regulation: s.regulation ? String(s.regulation).trim() : undefined,
          url: isSafeHttpUrl(s.url),
          note: s.note ? String(s.note).trim() : undefined,
          verified: false,
        }))
    : [];

  // Tambahkan referensi berita terverifikasi dari Google News RSS
  const newsSources = topicInfo.relatedNews.map((n) => ({
    title: n.title,
    regulation: n.source ? `Berita · ${n.source}` : 'Berita Terbaru',
    url: n.link,
    note: n.pubDate ? `Dilansir dari Google News RSS (${n.pubDate}).` : 'Konteks isu hukum terbaru Indonesia.',
    verified: true,
  }));

  const seenUrls = new Set();
  const mergedSources = [];
  for (const s of [...aiSources, ...newsSources]) {
    if (mergedSources.length >= 8) break;
    if (s.url && seenUrls.has(s.url)) continue;
    if (s.url) seenUrls.add(s.url);
    mergedSources.push(s);
  }

  let content = String(parsed.content || '').trim();
  if (content && !/bukan nasihat hukum/i.test(content)) {
    content += MANDATORY_DISCLAIMER_MD;
  }

  const title = String(parsed.title || topicInfo.topic).trim();
  const excerpt = String(parsed.excerpt || '').trim();
  const keywords = Array.isArray(parsed.keywords)
    ? parsed.keywords.map((k) => String(k).trim()).filter(Boolean).slice(0, 10)
    : [topicInfo.focusKeyword];

  return {
    title,
    slug: slugify(parsed.slug || title),
    excerpt,
    content,
    keywords,
    sources: mergedSources,
    grounded: newsSources.length > 0,
    wordCount: content.split(/\s+/).filter(Boolean).length,
    readTime: estimateReadTime(content),
  };
}

function makeUniqueSlug(baseSlug, existingSlugs) {
  const clean = baseSlug || `artikel-hukum-${todayWIB()}`;
  if (!existingSlugs.has(clean)) return clean;
  const withDate = `${clean}-${todayWIB()}`.slice(0, 80);
  if (!existingSlugs.has(withDate)) return withDate;
  return `${clean}-${Date.now().toString(36).slice(-4)}`.slice(0, 80);
}

async function main() {
  console.log(`[AUTO-PUBLISH] Mulai (${DRY_RUN ? 'DRY RUN' : 'LIVE'}) — ${todayWIB()} WIB | Model: ${GEMINI_MODEL}`);

  const existing = await fetchExistingArticles();
  const existingSlugs = new Set(existing.map((a) => a.slug).filter(Boolean));
  const category = pickNextCategory(existing);
  console.log(`[AUTO-PUBLISH] Kategori terpilih: ${category} (total artikel ada: ${existing.length})`);

  const newsItems = await fetchTrendingNews(category);
  console.log(`[AUTO-PUBLISH] Berita RSS terbaru ditemukan: ${newsItems.length}`);

  const topicInfo = await discoverTrendingTopic(category, existing, newsItems);
  console.log(`[AUTO-PUBLISH] Topik (${topicInfo.isTrending ? 'TRENDING' : 'EVERGREEN'}): ${topicInfo.topic}`);

  const draft = await generateArticle(category, topicInfo);

  if (!draft.title || !draft.excerpt || draft.wordCount < 400) {
    throw new Error(`Kualitas draf tidak memenuhi syarat (kata: ${draft.wordCount}). Dibatalkan.`);
  }
  if (draft.sources.length < 1) {
    throw new Error('Draf tidak memiliki sumber rujukan. Dibatalkan demi akurasi.');
  }

  const finalSlug = makeUniqueSlug(draft.slug, existingSlugs);
  const article = {
    id: `art-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    slug: finalSlug,
    title: draft.title,
    excerpt: draft.excerpt,
    content: draft.content,
    summary: draft.excerpt.slice(0, 145),
    authorId: 'auto-editor',
    authorName: 'Tim Redaksi Halopengacara.id',
    authorImageUrl: '/logo-mark.png',
    category,
    imageUrl: COVER_BY_CATEGORY[category] || COVER_BY_CATEGORY['Umum'],
    publishedAt: todayWIB(),
    readTime: draft.readTime,
    status: 'PUBLISHED',
    keywords: draft.keywords,
    sources: draft.sources,
    aiAssisted: true,
    sourcesUnverified: !draft.grounded,
  };

  console.log(`[AUTO-PUBLISH] Judul: ${article.title}`);
  console.log(`[AUTO-PUBLISH] Slug: ${article.slug} | Kata: ${draft.wordCount} | Sumber: ${article.sources.length} | Berita terverifikasi: ${draft.grounded}`);

  if (DRY_RUN) {
    console.log('[DRY RUN] Artikel TIDAK disimpan ke Supabase. Selesai.');
    console.log('Preview excerpt:', article.excerpt);
    console.log('Preview keywords:', article.keywords.join(', '));
    console.log('Preview sources:', article.sources.map((s) => `${s.regulation || ''} ${s.title}`.trim()).join(' | '));
    return;
  }

  const { data, error } = await supabase
    .from('articles')
    .insert([article])
    .select('id, slug, title, category, publishedAt')
    .single();

  if (error) {
    throw new Error(`Gagal insert artikel ke Supabase: ${error.message}`);
  }

  console.log('[SUCCESS] Artikel terbit otomatis di Supabase:', JSON.stringify(data));
}

main().catch((err) => {
  console.error('[FATAL]', err?.message || err);
  process.exit(1);
});
