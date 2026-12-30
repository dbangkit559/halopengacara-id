import React, { useEffect, useMemo, useState } from 'react';
import { Article } from '../types';
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Calendar, Bookmark, Check, Facebook, Twitter, Linkedin, BookOpen, ExternalLink, Scale, AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';
import BookmarkButton from './BookmarkButton';
import Markdown from './Markdown';
import FeedbackModal from './FeedbackModal';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
  onHome?: () => void;
  prevArticle?: Article | null;
  nextArticle?: Article | null;
  onSelectArticle?: (article: Article) => void;
}

const upsertMeta = (attr: 'name' | 'property', key: string, value: string): (() => void) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  const created = !el;
  const prev = el?.getAttribute('content') ?? null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
  return () => {
    if (!el) return;
    if (created) el.remove();
    else if (prev !== null) el.setAttribute('content', prev);
  };
};

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack, onHome, prevArticle, nextArticle, onSelectArticle }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    const slug = article.slug || article.id;
    return `${window.location.origin}/artikel/${encodeURIComponent(slug)}`;
  }, [article.slug, article.id]);

  // SEO lengkap: title, meta description, keywords, Open Graph, canonical, dan JSON-LD Article.
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${article.title} | Halopengacara.id`;

    const cleanups: (() => void)[] = [
      upsertMeta('name', 'description', article.excerpt),
      upsertMeta('property', 'og:type', 'article'),
      upsertMeta('property', 'og:title', article.title),
      upsertMeta('property', 'og:description', article.excerpt),
      upsertMeta('property', 'og:image', article.imageUrl),
      upsertMeta('property', 'og:url', shareUrl),
      upsertMeta('name', 'twitter:card', 'summary_large_image'),
      upsertMeta('name', 'twitter:title', article.title),
      upsertMeta('name', 'twitter:description', article.excerpt),
    ];

    if (article.keywords && article.keywords.length > 0) {
      cleanups.push(upsertMeta('name', 'keywords', article.keywords.join(', ')));
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const createdCanonical = !canonical;
    const prevCanonical = canonical?.getAttribute('href') ?? null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', shareUrl);

    // JSON-LD Article schema dengan citation dari daftar sumber resmi
    const jsonLdId = 'hp-article-jsonld';
    document.getElementById(jsonLdId)?.remove();
    const script = document.createElement('script');
    script.id = jsonLdId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: [article.imageUrl],
      datePublished: article.publishedAt,
      articleSection: article.category,
      keywords: article.keywords?.join(', '),
      mainEntityOfPage: { '@type': 'WebPage', '@id': shareUrl },
      author: { '@type': 'Organization', name: article.authorName },
      publisher: {
        '@type': 'Organization',
        name: 'Halopengacara.id',
        logo: { '@type': 'ImageObject', url: `${window.location.origin}/logo-mark.png` },
      },
      citation: (article.sources || []).map((s) =>
        s.url ? `${s.regulation ? `${s.regulation} - ` : ''}${s.title} (${s.url})` : `${s.regulation ? `${s.regulation} - ` : ''}${s.title}`
      ),
    });
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      cleanups.forEach((fn) => fn());
      if (canonical) {
        if (createdCanonical) canonical.remove();
        else if (prevCanonical !== null) canonical.setAttribute('href', prevCanonical);
      }
      document.getElementById(jsonLdId)?.remove();
    };
  }, [article, shareUrl]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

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
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] text-ivory-200/65 mb-6">
            <button
              type="button"
              onClick={onHome || onBack}
              className="hover:text-gold-300 transition-colors"
            >
              Beranda
            </button>
            <ChevronRight size={12} className="text-ivory-200/40" />
            <button
              type="button"
              onClick={onBack}
              className="hover:text-gold-300 transition-colors"
            >
              Artikel
            </button>
            <ChevronRight size={12} className="text-ivory-200/40" />
            <span className="text-gold-300 truncate max-w-[200px] sm:max-w-[320px]">{article.category}</span>
          </nav>

          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> Kembali ke Artikel
          </button>

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-block px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[9px] font-semibold uppercase tracking-[0.18em]">
              {article.category}
            </span>
            {article.aiAssisted && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ivory-50/10 border border-ivory-50/20 text-ivory-100 text-[9px] font-semibold uppercase tracking-[0.14em]">
                <Sparkles size={10} className="text-gold-300" /> Bantuan AI &amp; Ditinjau Redaksi
              </span>
            )}
          </div>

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
            <BookmarkButton
              id={`artikel-${article.slug || article.id}`}
              type="artikel"
              title={article.title}
              subtitle={article.category}
              url={shareUrl}
              tone="dark"
              className="ml-auto"
            />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <article>
          <p className="font-serif text-xl sm:text-2xl text-navy-900 leading-relaxed italic mb-10 pb-10 border-b border-navy-950/[0.08]">
            {article.excerpt}
          </p>

          <Markdown content={article.content} className="max-w-none" />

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
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[14px] text-navy-900 font-medium leading-snug">
                          {src.regulation ? `${src.regulation}: ${src.title}` : src.title}
                        </p>
                        {src.verified && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-[9px] font-semibold uppercase tracking-[0.12em]">
                            <ShieldCheck size={10} /> Terverifikasi
                          </span>
                        )}
                      </div>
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

          {/* Keywords */}
          {article.keywords && article.keywords.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {article.keywords.map((k) => (
                <span key={k} className="px-3 py-1 rounded-full bg-ivory-100 border border-navy-950/10 text-[11px] text-navy-600">
                  #{k}
                </span>
              ))}
            </div>
          )}

          {/* Disclaimer & Sumber */}
          <LegalDisclaimer variant="full" context="articles" className="mt-12" />

          {/* Laporkan Koreksi / Saran Topik */}
          <div className="mt-6 flex justify-end">
            <FeedbackModal contextTitle={article.title} contextType="artikel" />
          </div>

          {/* Prev / Next Article Navigation */}
          {(prevArticle || nextArticle) && onSelectArticle && (
            <nav aria-label="Artikel Sebelumnya dan Selanjutnya" className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => onSelectArticle(prevArticle)}
                  className="text-left p-5 rounded-2xl bg-white border border-navy-950/10 hover:border-gold-500 transition-all group"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700 mb-2">
                    <ArrowLeft size={12} /> Artikel Sebelumnya
                  </span>
                  <span className="block font-serif text-base text-navy-950 leading-snug group-hover:text-navy-800 line-clamp-2">
                    {prevArticle.title}
                  </span>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}
              {nextArticle && (
                <button
                  type="button"
                  onClick={() => onSelectArticle(nextArticle)}
                  className="text-left sm:text-right p-5 rounded-2xl bg-white border border-navy-950/10 hover:border-gold-500 transition-all group"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700 mb-2">
                    Artikel Selanjutnya <ArrowRight size={12} />
                  </span>
                  <span className="block font-serif text-base text-navy-950 leading-snug group-hover:text-navy-800 line-clamp-2">
                    {nextArticle.title}
                  </span>
                </button>
              )}
            </nav>
          )}

          {/* Share */}
          <div className="mt-14 pt-8 border-t border-navy-950/[0.08]">
            <p className="text-[10px] font-semibold text-navy-500 uppercase tracking-[0.2em] mb-4">Bagikan Artikel</p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { i: <Facebook size={15} />, l: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, c: 'hover:text-blue-700 hover:border-blue-300' },
                { i: <Twitter size={15} />, l: 'X', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`, c: 'hover:text-sky-600 hover:border-sky-300' },
                { i: <Linkedin size={15} />, l: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, c: 'hover:text-blue-800 hover:border-blue-300' },
                { i: copied ? <Check size={15} className="text-green-600" /> : <Bookmark size={15} />, l: copied ? 'Tautan tersalin' : 'Salin tautan', href: '', c: copied ? 'border-green-300 text-green-700 bg-green-50' : 'hover:text-gold-700 hover:border-gold-400' },
              ].map(s => (
                s.href ? (
                  <a key={s.l} href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-navy-950/10 text-navy-600 text-[11px] font-medium transition-colors ${s.c}`}>
                    {s.i} <span>{s.l}</span>
                  </a>
                ) : (
                  <button
                    key={s.l}
                    onClick={handleCopyLink}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-navy-950/10 text-navy-600 text-[11px] font-medium transition-colors ${s.c}`}
                  >
                    {s.i} <span>{s.l}</span>
                  </button>
                )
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
