/**
 * Dynamic XML Sitemap untuk Google Search Console.
 * Mengambil seluruh artikel PUBLISHED dari Supabase secara langsung sehingga
 * setiap artikel yang diposting otomatis 3x/hari langsung masuk sitemap.
 */

const cleanEnv = (raw) =>
  String(raw || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/\\[rn]/g, '')
    .trim();

const escapeXml = (str) =>
  String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export default async function handler(req, res) {
  const baseUrl = 'https://www.halopengacara.id';
  const today = new Date().toISOString().slice(0, 10);

  const supabaseUrl = cleanEnv(
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  ).replace(/\/rest\/v1\/?$/i, '');
  const supabaseKey = cleanEnv(
    process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY
  );

  const urls = [
    { loc: `${baseUrl}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/artikel`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/kategori`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/pustaka-istilah`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/cari-pasal`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/kalkulator-hukum`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/ruang-tanya`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/regulasi`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/linimasa`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/yurisprudensi`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/flashcard`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/hierarki-hukum`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/alur-peradilan`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/direktori-resmi`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/bantuan-hukum`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/buat-surat`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/legal-checkup`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/panduan-darurat`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/belajar-hukum`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/kalkulator-properti`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/laporan-polisi`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/bandingkan-kontrak`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/kuis`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/panduan`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/contoh-surat`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/ai-hub`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/ai-tools`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/simulasi`, lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/tentang-kami`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { loc: `${baseUrl}/kontak`, lastmod: today, changefreq: 'monthly', priority: '0.6' },
    { loc: `${baseUrl}/syarat-ketentuan`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
    { loc: `${baseUrl}/kebijakan-privasi`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
  ];

  if (supabaseUrl && supabaseKey) {
    try {
      const apiUrl = `${supabaseUrl}/rest/v1/articles?select=id,slug,publishedAt,created_at&status=eq.PUBLISHED&order=created_at.desc&limit=500`;
      const r = await fetch(apiUrl, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      });
      if (r.ok) {
        const rows = await r.json();
        if (Array.isArray(rows)) {
          for (const row of rows) {
            const slug = row.slug || row.id;
            if (!slug) continue;
            const lastmod =
              (row.publishedAt && String(row.publishedAt).slice(0, 10)) ||
              (row.created_at && String(row.created_at).slice(0, 10)) ||
              today;
            urls.push({
              loc: `${baseUrl}/artikel/${encodeURIComponent(slug)}`,
              lastmod,
              changefreq: 'weekly',
              priority: '0.8',
            });
          }
        }
      }
    } catch (err) {
      console.error('[sitemap] Failed to fetch articles:', err);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
  res.status(200).send(xml);
}
