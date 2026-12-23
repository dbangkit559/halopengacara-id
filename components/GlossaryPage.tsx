import React, { useMemo, useState } from 'react';
import { Search, BookOpen, Scale, ArrowLeft, Library } from 'lucide-react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../constants/glossary';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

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
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-navy-900 font-black uppercase tracking-widest text-[10px] mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> {t('soon.cta')}
        </button>

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-950 text-gold-400 text-[9px] font-black uppercase tracking-[0.35em] mb-5">
            <Library size={12} /> {t('nav.literasi')}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-navy-950 tracking-tighter mb-4">{t('glossary.title')}</h1>
          <p className="text-lg text-slate-500 font-medium max-w-2xl">{t('glossary.subtitle')}</p>
        </header>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-4 mb-6 flex flex-col gap-3">
          <div className="flex items-center gap-3 px-4 border-b border-slate-100 pb-2">
            <Search size={18} className="text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t('glossary.searchPlaceholder')}
              className="w-full py-3 bg-transparent outline-none font-bold text-navy-950 text-sm placeholder:text-slate-300"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setCategory('ALL')}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${category === 'ALL' ? 'bg-navy-950 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
            >
              {t('glossary.all')}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${category === cat ? 'bg-navy-950 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
              >
                {t('spec.' + cat)}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
          {t('glossary.showing')} <span className="text-navy-950">{filtered.length}</span> / {GLOSSARY_TERMS.length}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item: GlossaryTerm) => (
              <article key={item.term} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-7 flex flex-col gap-3 hover:shadow-premium transition-all">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-black text-navy-950 tracking-tight leading-snug">{item.term}</h2>
                  <span className="shrink-0 px-3 py-1 rounded-lg bg-gold-500/10 text-gold-600 text-[9px] font-black uppercase tracking-widest">{t('spec.' + item.category)}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{item.definition}</p>
                {item.example && (
                  <p className="text-xs text-slate-500 leading-relaxed italic border-l-2 border-l-gold-500 pl-3">
                    {item.example}
                  </p>
                )}
                {onExploreArticles && (
                  <button
                    onClick={() => onExploreArticles(item.category)}
                    className="mt-1 self-start flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gold-600 hover:text-navy-950 transition-colors"
                  >
                    <BookOpen size={12} /> {t('glossary.related')}
                  </button>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <Scale size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold">{t('glossary.empty')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlossaryPage;
