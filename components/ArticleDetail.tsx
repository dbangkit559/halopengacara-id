import React, { useEffect } from 'react';
import { Article } from '../types';
import { ArrowLeft, Clock, Calendar, Bookmark, Facebook, Twitter, Linkedin, BookOpen, ExternalLink, Scale, AlertTriangle } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack }) => {
  // SEO: perbarui judul & meta description halaman sesuai artikel yang dibuka.
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${article.title} | Halopengacara.id`;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute('content') || '';
    if (meta) meta.setAttribute('content', article.excerpt);
    return () => {
      document.title = prevTitle;
      if (meta) meta.setAttribute('content', prevDesc);
    };
  }, [article]);

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={article.imageUrl} alt="" aria-hidden="true" className="w-full h-full object-cover opacity-20 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/90 to-navy-950" />
          <div className="absolute inset-0 bg-law-lines opacity-40" />
        </div>
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> Kembali ke Artikel
          </button>

          <span className="inline-block px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[9px] font-semibold uppercase tracking-[0.18em] mb-5">
            {article.category}
          </span>

          <h1 className="serif-display text-3xl sm:text-4xl md:text-[2.9rem] leading-[1.12] text-ivory-50 mb-7">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-ivory-200/70">
            <span className="flex items-center gap-2">
              <img src={article.authorImageUrl} alt={article.authorName} className="w-7 h-7 rounded-full object-cover ring-1 ring-gold-500/50" />
              <span className="font-medium text-ivory-100">{article.authorName}</span>
            </span>
            <span className="hidden sm:inline text-ivory-50/20">•</span>
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {article.publishedAt}</span>
            <span className="hidden sm:inline text-ivory-50/20">•</span>
            <span className="flex items-center gap-1.5"><Clock size={13} /> {article.readTime} baca</span>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <article>
          <p className="font-serif text-xl sm:text-2xl text-navy-900 leading-relaxed italic mb-10 pb-10 border-b border-navy-950/[0.08]">
            {article.excerpt}
          </p>

          <div className="prose-legal max-w-none">
            <p>{article.content}</p>
            <p>
              Secara umum, hal ini diatur dalam undang-undang yang berlaku. Penting bagi masyarakat untuk memahami hak-hak dasarnya agar tidak dirugikan dalam proses hukum. Konsultasi dengan ahli hukum sangat disarankan sebelum mengambil langkah legal apapun.
            </p>
            <h3>Dasar Hukum yang Perlu Diketahui</h3>
            <p>
              Beberapa pasal krusial seringkali menjadi penentu dalam kasus semacam ini. Memahami yurisprudensi dan preseden sebelumnya dapat membantu memperkuat posisi Anda.
            </p>
            <ul>
              <li>Pastikan dokumen lengkap dan sah secara hukum.</li>
              <li>Simpan bukti-bukti pendukung yang relevan.</li>
              <li>Jangan ragu meminta pendampingan profesional.</li>
            </ul>
            <p>
              Kesimpulannya, persiapan yang matang adalah kunci keberhasilan. Jangan menunggu hingga masalah menjadi rumit.
            </p>
          </div>

          {/* Sumber rujukan */}
          {article.sources && article.sources.length > 0 && (
            <section className="mt-12 rounded-2xl border border-navy-950/[0.08] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 kicker text-gold-700 mb-4">
                <Scale size={13} /> Sumber &amp; Dasar Hukum ({article.sources.length})
              </div>
              <ol className="space-y-3">
                {article.sources.map((src, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center text-[11px] font-semibold shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-[14px] text-navy-900 font-medium leading-snug">
                        {src.regulation ? `${src.regulation} — ${src.title}` : src.title}
                      </p>
                      {src.note && <p className="text-[12.5px] text-slate-500 mt-0.5 leading-relaxed">{src.note}</p>}
                      {src.url && (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 hover:text-navy-950 mt-1 transition-colors"
                        >
                          {src.url.replace(/^https?:\/\//, '').slice(0, 50)} <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              {article.sourcesUnverified && (
                <p className="mt-5 flex items-start gap-2 text-[12px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 leading-relaxed">
                  <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                  Sebagian tautan sumber belum diverifikasi otomatis. Periksa kembali teks resmi peraturan di peraturan.go.id atau JDIH sebelum mengutip.
                </p>
              )}
            </section>
          )}

          {/* Disclaimer & Sumber */}
          <LegalDisclaimer variant="full" className="mt-12" />

          {/* Share */}
          <div className="mt-14 pt-8 border-t border-navy-950/[0.08]">
            <p className="text-[10px] font-semibold text-navy-500 uppercase tracking-[0.2em] mb-4">Bagikan Artikel</p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { i: <Facebook size={15} />, l: 'Facebook', c: 'hover:text-blue-700 hover:border-blue-300' },
                { i: <Twitter size={15} />, l: 'Twitter', c: 'hover:text-sky-600 hover:border-sky-300' },
                { i: <Linkedin size={15} />, l: 'LinkedIn', c: 'hover:text-blue-800 hover:border-blue-300' },
                { i: <Bookmark size={15} />, l: 'Simpan', c: 'hover:text-gold-700 hover:border-gold-400' },
              ].map(s => (
                <button key={s.l} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-navy-950/10 text-navy-600 text-[11px] font-medium transition-colors ${s.c}`}>
                  {s.i} <span>{s.l}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AI CTA */}
          <div className="mt-10 rounded-2xl bg-navy-950 text-ivory-100 p-7 sm:p-9 relative overflow-hidden">
            <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-3">
                <BookOpen size={13} /> Literasi Hukum
              </div>
              <h2 className="serif-display text-2xl sm:text-3xl text-ivory-50 mb-3">Punya pertanyaan hukum lain?</h2>
              <p className="text-ivory-200/70 text-sm leading-relaxed max-w-lg">
                Gunakan AI Legal Hub untuk memahami dokumen atau situasi hukum Anda sebagai langkah awal. Selalu verifikasi dengan ahli hukum untuk keputusan final.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ArticleDetail;
