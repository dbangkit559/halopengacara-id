import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle2, AlertTriangle, ExternalLink, BookOpen, Link2, ShieldCheck } from 'lucide-react';
import { generateSeoArticle, slugify, SeoArticleDraft } from '../services/geminiService';
import { describeAIError } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';
import { Specialization, Article } from '../types';
import LegalDisclaimer from './LegalDisclaimer';

interface SeoArticleStudioProps {
  onBack: () => void;
  onPublish: (article: Article) => void;
}

const CATEGORIES = Object.values(Specialization);

const CATEGORY_PROMPTS: Record<string, string[]> = {
  [Specialization.CRIMINAL]: [
    'Proses hukum pidana yang wajib diketahui masyarakat awam sebelum melapor ke polisi',
    'Apa itu praduga tak bersalah dan bagaimana penerapannya di Indonesia',
    'Hak tersangka selama pemeriksaan police dan peran pengacara',
  ],
  [Specialization.CIVIL]: [
    'Perbedaan wanprestasi dan perbuatan melawan hukum serta konsekuensinya',
    'Langkah menggugat wanprestasi: syarat, bukti, dan prosedur di pengadilan',
    'Apa itu gugatan sederhana (small claim court) dan kapan bisa dipakai',
  ],
  [Specialization.FAMILY]: [
    'Hak asuh anak setelah perceraian menurut hukum Indonesia',
    'Harta bersama dan harta bawaan dalam perkawinan: cara membaginya',
    'Syarat dan tata cara perceraian di Pengadilan Agama dan Pengadilan Negeri',
  ],
  [Specialization.CORPORATE]: [
    'Legalitas usaha: dari NIB, OSS, hingga izin usaha untuk UMKM',
    'Perbedaan PT, CV, dan Firma serta dampaknya bagi tanggung jawab pendiri',
    'Due diligence standar sebelum investasi atau merger perusahaan',
  ],
  [Specialization.LABOR]: [
    'Hak pesangon dan uang penghargaan masa kerja saat PHK menurut UU Cipta Kerja',
    'Perjanjian kerja PKWT dan PKWTT: perbedaan dan konsekuensi hukumnya',
    'Prosedur pengaduan hubungan industrial dari Bipartit hingga Pengadilan Hubungan Industrial',
  ],
  [Specialization.PROPERTY]: [
    'Cara memeriksa keaslian sertifikat tanah sebelum transaksi jual beli',
    'Perbedaan SHM, HGB, dan hak pakai serta implikasinya bagi pemilik',
    'Risiko dan cara aman membeli rumah second: cek sertifikat, IMB/PBG, dan Pajak',
  ],
  [Specialization.INTELLECTUAL_PROPERTY]: [
    'Cara mendaftarkan merek agar terlindungi di Indonesia',
    'Perbedaan hak cipta dan hak terkait, serta apa yang bisa didaftarkan',
    'Risiko membocorkan ide bisnis dan cara melindungi lewat NDA',
  ],
  [Specialization.TAX]: [
    'Kewajiban NPWP, SPT tahunan, dan tarif PPh untuk pekerja penerima gaji',
    'Dasar penghitungan PPh final untuk UMKM dengan omzet di bawah Rp 4,8 miliar',
    'Apa itu SPT masa dan sanksi bila terlambat lapor',
  ],
  [Specialization.GENERAL]: [
    'Cara memilih pengacara yang tepat dan memeriksa legalitasnya',
    'Biaya hukum di Indonesia: apa saja komponen yang perlu dianggarkan',
  ],
};

const todayISO = () => new Date().toISOString().slice(0, 10);

const SeoArticleStudio: React.FC<SeoArticleStudioProps> = ({ onBack, onPublish }) => {
  const { t } = useLanguage();

  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState<string>(Specialization.GENERAL);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<SeoArticleDraft | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const suggestions = CATEGORY_PROMPTS[category] || CATEGORY_PROMPTS[Specialization.GENERAL];

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setError(null);
    setDraft(null);
    try {
      const result = await generateSeoArticle(topic.trim(), category);
      if (!result.content) throw new Error('kosong');
      setDraft(result);
    } catch (e) {
      setError(describeAIError(e));
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = () => {
    if (!draft) return;
    setIsPublishing(true);
    const article: Article = {
      id: `art-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      slug: draft.slug || slugify(draft.title),
      title: draft.title,
      excerpt: draft.excerpt,
      content: draft.content,
      summary: draft.excerpt.slice(0, 140),
      authorId: 'ai-editor',
      authorName: 'Tim Redaksi Halopengacara.id',
      authorImageUrl: '/logo-mark.png',
      category: (CATEGORIES.includes(draft.category as Specialization) ? draft.category : category) as Specialization,
      imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
      publishedAt: todayISO(),
      readTime: draft.readTime,
      status: 'PUBLISHED',
      keywords: draft.keywords,
      sources: draft.sources,
      aiAssisted: true,
      sourcesUnverified: !draft.grounded,
    };
    onPublish(article);
    setIsPublishing(false);
    setPublished(true);
  };

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            {t('soon.cta')}
          </button>
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            <Sparkles size={13} /> Studio Artikel SEO
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Generate Artikel Hukum yang Berbobot &amp; Bersumber
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
            Susun draf artikel edukasi hukum Indonesia yang akurat, mengutip peraturan resmi, dan siap dipublikasikan — dengan disclaimer &ldquo;bukan nasihat hukum&rdquo;.
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <LegalDisclaimer className="mb-8" />

        {/* Form */}
        <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-10 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="md:col-span-2">
              <label htmlFor="seo-topic" className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-500 mb-2">
                Topik / Kata kunci artikel
              </label>
              <input
                id="seo-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && topic.trim() && !isGenerating) handleGenerate(); }}
                placeholder="Contoh: Hak pesangon saat PHK menurut UU Cipta Kerja"
                className="w-full px-4 py-3.5 rounded-xl border border-navy-950/10 bg-white text-navy-950 text-[15px] outline-none focus:border-gold-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="seo-category" className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-500 mb-2">
                Kategori hukum
              </label>
              <select
                id="seo-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-navy-950/10 bg-white text-navy-950 text-[15px] outline-none focus:border-gold-500 transition-colors"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{t('spec.' + c)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="btn btn-ink rounded-full w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isGenerating ? (<><Loader2 size={16} className="animate-spin" /> Menyusun draf…</>) : (<><Sparkles size={16} /> Generate draf SEO</>)}
            </button>
            <p className="text-[12px] text-slate-500 leading-relaxed">
              Hasil ditinjau dulu sebelum diterbitkan. Artikel hanya boleh merujuk peraturan &amp; sumber resmi yang benar-benar ada.
            </p>
          </div>

          {/* Ide topik cepat */}
          <div className="mt-6 pt-5 border-t border-navy-950/[0.08]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-400 mb-3">Ide topik untuk kategori ini</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((sug) => (
                <button
                  key={sug}
                  onClick={() => setTopic(sug)}
                  className="px-3.5 py-2 rounded-full bg-ivory-100 border border-navy-950/10 text-[12px] text-navy-700 hover:border-gold-500 hover:text-gold-700 transition-colors text-left"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-8 flex items-start gap-3 p-5 rounded-2xl bg-red-50 border border-red-100 text-red-700 text-sm leading-relaxed">
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Hasil */}
        {draft && (
          <div className="bg-white rounded-3xl border border-navy-950/[0.07] overflow-hidden">
            <div className="p-6 sm:p-9 border-b border-navy-950/[0.07]">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-400 mb-2">Pratinjau draf</p>
                  <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 leading-[1.15] mb-2">{draft.title}</h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><BookOpen size={13} /> {t('spec.' + draft.category)}</span>
                    <span>~ {draft.readTime}</span>
                    <span className="inline-flex items-center gap-1.5"><Link2 size={13} /> /{draft.slug}</span>
                  </div>
                </div>
                {draft.grounded ? (
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    <ShieldCheck size={13} /> Sumber terverifikasi
                  </span>
                ) : (
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    <AlertTriangle size={13} /> Verifikasi manual
                  </span>
                )}
              </div>

              <p className="text-[15px] text-navy-700 leading-relaxed mb-5">{draft.excerpt}</p>

              {draft.keywords.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {draft.keywords.map((k) => (
                    <span key={k} className="px-2.5 py-1 rounded-full bg-ivory-100 border border-navy-950/10 text-[11px] text-navy-600">
                      {k}
                    </span>
                  ))}
                </div>
              )}

              {!draft.grounded && (
                <p className="mt-5 text-[12px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 leading-relaxed">
                  Pencarian sumber online sedang tidak tersedia untuk permintaan ini. Periksa kembali nama peraturan, nomor, dan pasal pada{' '}
                  <a href="https://peraturan.go.id" target="_blank" rel="noopener noreferrer" className="underline font-semibold">peraturan.go.id</a>{' '}
                  atau JDIH resmi sebelum menerbitkan.
                </p>
              )}
            </div>

            {/* Sumber */}
            {draft.sources.length > 0 && (
              <div className="p-6 sm:p-9 border-b border-navy-950/[0.07] bg-ivory-50">
                <p className="kicker text-gold-700 mb-4">Sumber rujukan ({draft.sources.length})</p>
                <ul className="space-y-3">
                  {draft.sources.map((src, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 w-6 h-6 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center text-[11px] font-semibold shrink-0">
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <p className="text-[14px] text-navy-900 font-medium leading-snug">{src.regulation ? `${src.regulation} — ${src.title}` : src.title}</p>
                        {src.note && <p className="text-[12px] text-slate-500 mt-0.5">{src.note}</p>}
                        {src.url && (
                          <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 hover:text-navy-950 mt-1 transition-colors">
                            {src.url.replace(/^https?:\/\//, '').slice(0, 48)} <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Konten */}
            <div className="p-6 sm:p-9">
              <p className="kicker text-gold-700 mb-4">Isi artikel</p>
              <pre className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-slate-700 bg-slate-50 rounded-2xl p-6 border border-slate-100 max-h-[560px] overflow-y-auto custom-scrollbar">
                {draft.content}
              </pre>
            </div>

            {/* Aksi */}
            <div className="p-6 sm:p-9 border-t border-navy-950/[0.07] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <p className="text-[12px] text-slate-500 leading-relaxed">
                Dengan menerbitkan, Anda memastikan draf sudah ditinjau dan tidak memuat informasi yang tidak dapat dipertanggungjawabkan.
              </p>
              <button
                onClick={handlePublish}
                disabled={isPublishing || published}
                className="btn btn-gold rounded-full shrink-0 w-full sm:w-auto disabled:opacity-60"
              >
                {published ? (<><CheckCircle2 size={16} /> Terbit</>) : (<><Sparkles size={16} /> Terbitkan artikel</>)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeoArticleStudio;
