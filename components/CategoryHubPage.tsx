import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Library,
  FileSearch,
  ListChecks,
  FileText,
  HelpCircle,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { Article, Specialization } from '../types';
import { GLOSSARY_TERMS } from '../constants/glossary';
import { CURATED_LAW_ARTICLES } from '../constants/legalArticles';
import { LEGAL_GUIDES } from '../constants/legalGuides';
import { LEGAL_TEMPLATES } from '../constants/legalTemplates';
import { LEGAL_QUIZ_QUESTIONS } from '../constants/legalQuiz';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

interface CategoryHubPageProps {
  initialCategory?: Specialization;
  articles: Article[];
  onBack: () => void;
  onArticleClick: (article: Article) => void;
  onNavigate: (page: string) => void;
}

const HUB_CATEGORIES: Specialization[] = [
  Specialization.CRIMINAL,
  Specialization.CIVIL,
  Specialization.FAMILY,
  Specialization.CORPORATE,
  Specialization.LABOR,
  Specialization.PROPERTY,
  Specialization.INTELLECTUAL_PROPERTY,
  Specialization.TAX,
];

const CategoryHubPage: React.FC<CategoryHubPageProps> = ({
  initialCategory,
  articles,
  onBack,
  onArticleClick,
  onNavigate,
}) => {
  const { t } = useLanguage();
  const [category, setCategory] = useState<Specialization>(
    initialCategory && HUB_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : Specialization.CRIMINAL
  );

  const hubData = useMemo(
    () => ({
      articles: articles.filter((a) => a.category === category && a.status === 'PUBLISHED'),
      glossary: GLOSSARY_TERMS.filter((g) => g.category === category).slice(0, 8),
      pasal: CURATED_LAW_ARTICLES.filter((p) => p.category === category),
      guides: LEGAL_GUIDES.filter((g) => g.category === category),
      templates: LEGAL_TEMPLATES.filter((tpl) => tpl.category === category),
      quizCount: LEGAL_QUIZ_QUESTIONS.filter((q) => q.category === category).length,
    }),
    [category, articles]
  );

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> {t('soon.cta')}
          </button>
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            <Layers size={13} /> Topic Cluster Edukasi
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Hub Hukum: {t('spec.' + category)}
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Seluruh bacaan literasi, istilah penting, pasal undang-undang, panduan alur, contoh surat, dan kuis untuk bidang {t('spec.' + category)} dalam satu halaman terpadu.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14 space-y-10">
        <LegalDisclaimer />

        {/* Switcher 8 Kategori */}
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
          {HUB_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
                category === cat
                  ? 'bg-navy-950 text-ivory-50 border-navy-950 shadow-sm'
                  : 'bg-white text-navy-700 border-navy-950/10 hover:border-gold-500'
              }`}
            >
              {t('spec.' + cat)}
            </button>
          ))}
        </div>

        {/* Ringkasan Angka */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
          {[
            { label: 'Artikel', value: hubData.articles.length, icon: <BookOpen size={16} />, page: 'articles' },
            { label: 'Istilah', value: GLOSSARY_TERMS.filter((g) => g.category === category).length, icon: <Library size={16} />, page: 'glossary' },
            { label: 'Pasal UU', value: hubData.pasal.length, icon: <FileSearch size={16} />, page: 'pasal' },
            { label: 'Panduan', value: hubData.guides.length, icon: <ListChecks size={16} />, page: 'guides' },
            { label: 'Contoh Surat', value: hubData.templates.length, icon: <FileText size={16} />, page: 'templates' },
          ].map((stat) => (
            <button
              key={stat.label}
              onClick={() => onNavigate(stat.page)}
              className="bg-white rounded-2xl border border-navy-950/[0.07] p-4 sm:p-5 text-left hover:border-gold-500 transition-colors"
            >
              <span className="text-gold-600 block mb-2">{stat.icon}</span>
              <p className="font-display font-bold text-2xl text-navy-950">{stat.value}</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{stat.label}</p>
            </button>
          ))}
        </div>

        {/* Artikel Terkait */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-navy-950 flex items-center gap-2.5">
              <BookOpen size={20} className="text-gold-600" /> Artikel {t('spec.' + category)}
            </h2>
            <button onClick={() => onNavigate('articles')} className="link-elegant">
              Semua Artikel <ArrowRight size={13} />
            </button>
          </div>
          {hubData.articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {hubData.articles.slice(0, 6).map((art) => (
                <article
                  key={art.id}
                  onClick={() => onArticleClick(art)}
                  className="bg-white rounded-2xl border border-navy-950/[0.07] overflow-hidden cursor-pointer hover:border-gold-500/60 hover:shadow-premium transition-all flex flex-col"
                >
                  <img src={art.imageUrl} alt={art.title} className="h-36 w-full object-cover" />
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
                      {art.publishedAt} · {art.readTime}
                    </p>
                    <h3 className="font-display font-bold text-[15px] text-navy-950 leading-snug line-clamp-2 mb-2">
                      {art.title}
                    </h3>
                    <p className="text-[12.5px] text-slate-600 line-clamp-2 flex-1">{art.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-navy-950/15 p-8 text-center text-sm text-slate-500">
              Artikel untuk kategori {t('spec.' + category)} akan segera bertambah otomatis melalui sistem publikasi 3x/hari kami.
            </div>
          )}
        </section>

        {/* Pasal UU & Istilah */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-navy-950 flex items-center gap-2">
                <FileSearch size={18} className="text-gold-600" /> Pasal Penting
              </h2>
              <button onClick={() => onNavigate('pasal')} className="text-[11px] font-semibold text-gold-700 hover:text-navy-950">
                Cari Pasal Lain &rarr;
              </button>
            </div>
            {hubData.pasal.length > 0 ? (
              <div className="space-y-3">
                {hubData.pasal.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onNavigate('pasal')}
                    className="w-full text-left p-4 rounded-2xl bg-ivory-50 border border-navy-950/[0.06] hover:border-gold-500 transition-colors"
                  >
                    <p className="text-[11px] font-bold text-gold-700 uppercase tracking-wider mb-1">
                      {p.pasal} · {p.lawShort}
                    </p>
                    <p className="font-display font-bold text-[14px] text-navy-950 mb-1">{p.topic}</p>
                    <p className="text-[12px] text-slate-600 line-clamp-2">{p.officialTextSummary}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Gunakan halaman Cari Pasal UU untuk menelusuri pasal spesifik bidang {t('spec.' + category)}.
              </p>
            )}
          </section>

          <section className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-navy-950 flex items-center gap-2">
                <Library size={18} className="text-gold-600" /> Istilah Kunci
              </h2>
              <button onClick={() => onNavigate('glossary')} className="text-[11px] font-semibold text-gold-700 hover:text-navy-950">
                Lihat Semua Istilah &rarr;
              </button>
            </div>
            <div className="space-y-2.5">
              {hubData.glossary.map((g) => (
                <div key={g.term} className="p-3.5 rounded-xl bg-ivory-50 border border-navy-950/[0.05]">
                  <p className="font-display font-bold text-[13.5px] text-navy-950">{g.term}</p>
                  <p className="text-[12px] text-slate-600 line-clamp-2 mt-0.5">{g.definition}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Panduan, Contoh Surat & Kuis CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-navy-950/[0.07] p-6">
            <ListChecks size={20} className="text-gold-600 mb-3" />
            <h3 className="font-display font-bold text-base text-navy-950 mb-2">Panduan Alur</h3>
            <p className="text-[13px] text-slate-600 mb-4 leading-relaxed">
              {hubData.guides.length > 0
                ? hubData.guides[0].title
                : 'Pelajari alur langkah dan checklist dokumen resmi di Indonesia.'}
            </p>
            <button onClick={() => onNavigate('guides')} className="text-[11px] font-bold uppercase tracking-wider text-gold-700 hover:text-navy-950">
              Buka Panduan &rarr;
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-navy-950/[0.07] p-6">
            <FileText size={20} className="text-gold-600 mb-3" />
            <h3 className="font-display font-bold text-base text-navy-950 mb-2">Contoh Surat</h3>
            <p className="text-[13px] text-slate-600 mb-4 leading-relaxed">
              {hubData.templates.length > 0
                ? hubData.templates[0].title
                : 'Lihat bedah klausul Somasi, Bipartit, Sewa, Kuasa, dan NDA.'}
            </p>
            <button onClick={() => onNavigate('templates')} className="text-[11px] font-bold uppercase tracking-wider text-gold-700 hover:text-navy-950">
              Buka Contoh Surat &rarr;
            </button>
          </div>
          <div className="bg-navy-950 text-ivory-100 rounded-2xl p-6">
            <HelpCircle size={20} className="text-gold-400 mb-3" />
            <h3 className="font-display font-bold text-base text-ivory-50 mb-2">Kuis Mitos vs Fakta</h3>
            <p className="text-[13px] text-ivory-200/75 mb-4 leading-relaxed">
              Uji pemahaman Anda lewat {hubData.quizCount > 0 ? `${hubData.quizCount} soal` : '15 soal'} seputar hukum Indonesia.
            </p>
            <button onClick={() => onNavigate('quiz')} className="text-[11px] font-bold uppercase tracking-wider text-gold-300 hover:text-white">
              Mulai Kuis &rarr;
            </button>
          </div>
        </div>

        <LegalDisclaimer variant="full" />
      </div>
    </div>
  );
};

export default CategoryHubPage;
