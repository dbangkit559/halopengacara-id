import React, { useMemo, useState } from 'react';
import { Search, BookOpen, Scale, ArrowLeft, Library, X } from 'lucide-react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../constants/glossary';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

interface GlossaryPageProps {
  onBack: () => void;
  onExploreArticles?: (category: string) => void;
}

const GlossaryPage: React.FC<GlossaryPageProps> = ({ onBack, onExploreArticles }) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');

  const categories = useMemo(() => Object.values(Specialization), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter(item => {
      const matchCat = category === 'ALL' || item.category === category;
      const matchQ = !q || item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Page header */}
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
            <Library size={13} /> {t('nav.literasi')}
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">{t('glossary.title')}</h1>
          <p className="text-ivory-200/70 text-base sm:text-lg max-w-2xl leading-relaxed">{t('glossary.subtitle')}</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer className="mb-6" />

        {/* Search + filter */}
        <div className="bg-ivory-50 rounded-2xl border border-navy-950/[0.07] p-4 sm:p-5 mb-6">
          <div className="flex items-center gap-3 px-2 sm:px-3 pb-3 border-b border-navy-950/[0.07]">
            <Search size={18} className="text-navy-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t('glossary.searchPlaceholder')}
              className="w-full py-2 bg-transparent outline-none text-navy-950 text-sm placeholder:text-navy-400/70"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-navy-400 hover:text-navy-900 p-1" aria-label="Hapus pencarian">
                <X size={15} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pt-3 -mx-1 px-1">
            <button
              onClick={() => setCategory('ALL')}
              className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${category === 'ALL' ? 'bg-navy-950 text-ivory-50 border-navy-950' : 'bg-transparent text-navy-600 border-navy-950/10 hover:border-gold-500'}`}
            >
              {t('glossary.all')}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${category === cat ? 'bg-navy-950 text-ivory-50 border-navy-950' : 'bg-transparent text-navy-600 border-navy-950/10 hover:border-gold-500'}`}
              >
                {t('spec.' + cat)}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[10px] font-semibold text-navy-500 uppercase tracking-[0.2em] mb-5">
          {t('glossary.showing')} <span className="text-navy-950">{filtered.length}</span> / {GLOSSARY_TERMS.length}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filtered.map((item: GlossaryTerm) => (
              <article key={item.term} className="bg-ivory-50 rounded-2xl border border-navy-950/[0.07] p-6 sm:p-7 flex flex-col gap-3 transition-all duration-500 hover:border-gold-500/50 hover:shadow-premium">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display font-bold text-lg sm:text-xl text-navy-950 leading-snug">{item.term}</h2>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-700 text-[9px] font-semibold uppercase tracking-[0.16em]">{t('spec.' + item.category)}</span>
                </div>
                <p className="text-[14px] text-navy-700 leading-relaxed font-normal">{item.definition}</p>
                {item.example && (
                  <p className="text-[13px] text-navy-600 leading-relaxed italic font-normal border-l-2 border-gold-500 pl-3">{item.example}</p>
                )}
                {onExploreArticles && (
                  <button
                    onClick={() => onExploreArticles(item.category)}
                    className="mt-1 self-start inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700 hover:text-navy-950 transition-colors"
                  >
                    <BookOpen size={12} /> {t('glossary.related')}
                  </button>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-ivory-50 rounded-2xl border border-dashed border-navy-950/15">
            <Scale size={36} className="mx-auto text-navy-950/15 mb-4" strokeWidth={1.2} />
            <p className="text-navy-500 text-sm font-normal">{t('glossary.empty')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlossaryPage;
