import React from 'react';
import {
  BookOpen, Scale, Briefcase, Heart, Home, Copyright, FileText,
  Sparkles, ArrowRight, Library, Users, ShieldCheck, Landmark, Calculator
} from 'lucide-react';
import { Article, Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LiteracyHero from './LiteracyHero';

interface LiteracyHomeProps {
  articles: Article[];
  onNavigate: (page: string) => void;
  onArticleClick: (article: Article) => void;
  onCategoryClick?: (category: string) => void;
}

const TOPICS: { spec: Specialization; icon: React.ReactNode }[] = [
  { spec: Specialization.CIVIL, icon: <Scale size={22} /> },
  { spec: Specialization.FAMILY, icon: <Heart size={22} /> },
  { spec: Specialization.CRIMINAL, icon: <Landmark size={22} /> },
  { spec: Specialization.CORPORATE, icon: <Briefcase size={22} /> },
  { spec: Specialization.LABOR, icon: <Users size={22} /> },
  { spec: Specialization.PROPERTY, icon: <Home size={22} /> },
  { spec: Specialization.INTELLECTUAL_PROPERTY, icon: <Copyright size={22} /> },
  { spec: Specialization.TAX, icon: <Calculator size={22} /> },
];

const LiteracyHome: React.FC<LiteracyHomeProps> = ({ articles, onNavigate, onArticleClick, onCategoryClick }) => {
  const { t } = useLanguage();

  const published = articles.filter(a => a.status === 'PUBLISHED').slice(0, 3);

  const tools = [
    {
      id: 'ai-hub',
      title: t('lit.toolAuditTitle'),
      desc: t('lit.toolAuditDesc'),
      icon: <ShieldCheck size={24} />,
    },
    {
      id: 'simulation',
      title: t('lit.toolSimTitle'),
      desc: t('lit.toolSimDesc'),
      icon: <Sparkles size={24} />,
    },
  ];

  return (
    <div className="animate-fade-in">
      <LiteracyHero onNavigate={onNavigate} />

      {/* Topics */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-gold-500 mb-3">
              <Library size={18} />
              <span className="font-black uppercase tracking-[0.3em] text-[10px]">{t('nav.literasi')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-navy-950 tracking-tighter">{t('lit.catTitle')}</h2>
            <p className="text-slate-500 font-medium mt-2 max-w-xl">{t('lit.catSubtitle')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {TOPICS.map(topic => (
            <button
              key={topic.spec}
              onClick={() => (onCategoryClick ? onCategoryClick(topic.spec) : onNavigate('articles'))}
              className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm p-7 text-left hover:-translate-y-1 hover:shadow-premium transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-navy-950 group-hover:bg-navy-950 group-hover:text-gold-400 transition-all mb-5">
                {topic.icon}
              </div>
              <h3 className="font-black text-sm text-navy-950 tracking-tight mb-1">{t('spec.' + topic.spec)}</h3>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-gold-600 transition-colors">
                {t('lit.exploreLearning')} →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured articles */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-navy-950 tracking-tighter">{t('lit.artikelTitle')}</h2>
            <p className="text-slate-500 font-medium mt-2 max-w-xl">{t('lit.artikelSubtitle')}</p>
          </div>
          <button
            onClick={() => onNavigate('articles')}
            className="hidden md:flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-navy-950 transition-all"
          >
            {t('lit.lihatSemua')} <ArrowRight size={14} />
          </button>
        </div>

        {published.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {published.map(article => (
              <article
                key={article.id}
                onClick={() => onArticleClick(article)}
                className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col group"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-navy-950/90 backdrop-blur px-3 py-1 rounded-lg text-[8px] font-black text-white uppercase tracking-widest">
                    {t('spec.' + article.category)}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-black text-navy-950 leading-snug mb-3 line-clamp-2 tracking-tight group-hover:text-gold-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed line-clamp-3 flex-1">{article.excerpt}</p>
                  <div className="mt-5 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{article.publishedAt} • {article.readTime}</span>
                    <BookOpen size={14} className="text-gold-500" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[3rem] border-2 border-dashed border-slate-200 p-16 text-center">
            <BookOpen size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold">{t('lit.emptyArticles')}</p>
          </div>
        )}
      </section>

      {/* Glossary CTA */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="w-16 h-16 rounded-[1.75rem] bg-navy-950 flex items-center justify-center text-gold-400 shrink-0">
            <FileText size={28} />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-black text-navy-950 tracking-tighter mb-2">{t('lit.glossTitle')}</h2>
            <p className="text-slate-500 font-medium">{t('lit.glossSubtitle')}</p>
          </div>
          <button
            onClick={() => onNavigate('glossary')}
            className="px-7 py-4 rounded-2xl bg-navy-950 text-white hover:bg-gold-500 hover:text-navy-950 font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center gap-2 whitespace-nowrap"
          >
            {t('lit.glossLihat')} <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* AI Tools */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-navy-950 tracking-tighter">{t('lit.toolsTitle')}</h2>
          <p className="text-slate-500 font-medium mt-2 max-w-2xl">{t('lit.toolsSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map(tool => (
            <div
              key={tool.id}
              onClick={() => onNavigate(tool.id)}
              className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 flex items-start gap-6 cursor-pointer hover:-translate-y-1 hover:shadow-premium transition-all group"
            >
              <div className="bg-slate-50 p-5 rounded-2xl text-navy-950 group-hover:bg-navy-950 group-hover:text-gold-400 transition-all shrink-0">
                {tool.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-black text-navy-950 uppercase text-xs tracking-widest mb-2">{tool.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-4">{tool.desc}</p>
                <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold-600 group-hover:text-navy-950 transition-colors">
                  {t('lit.bukaAlat')} <ArrowRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coming soon — lawyer services */}
      <section className="pb-28 max-w-7xl mx-auto px-6">
        <div className="bg-navy-950 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] -mr-20 -mt-20"></div>
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-gold-300 text-[9px] font-black uppercase tracking-[0.35em] mb-6">
              <Sparkles size={12} /> {t('lit.soonBadge')}
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">{t('lit.soonTitle')}</h2>
            <p className="text-slate-300 leading-relaxed font-medium mb-8">{t('lit.soonDesc')}</p>
            <button
              onClick={() => onNavigate('articles')}
              className="px-8 py-4 rounded-2xl bg-gold-500 text-navy-950 hover:bg-white font-black uppercase tracking-[0.2em] text-[10px] transition-all"
            >
              {t('lit.soonCta')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LiteracyHome;
