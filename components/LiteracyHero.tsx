import React from 'react';
import { BookOpen, Scale, Search, Sparkles, ArrowRight, Gavel } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LiteracyHeroProps {
  onNavigate: (page: string) => void;
}

/**
 * Hero untuk konsep Pusat Literasi & Edukasi Hukum.
 * Fokus: edukasi publik lewat artikel, AI Legal Hub, dan Simulasi Kasus.
 * Direktori advokat tidak ditonjolkan di sini (menunggu kandidat pengacara).
 */
const LiteracyHero: React.FC<LiteracyHeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="relative bg-navy-950 text-white pt-40 pb-28 overflow-hidden isolate">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/95 via-navy-950/90 to-navy-950/100"></div>
      </div>

      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex justify-center items-center gap-3 mb-10 opacity-60">
            <Gavel className="h-5 w-5 text-gold-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400">
              <span className="text-gold-500">Halo</span>pengacara.id
            </span>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-2.5 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-xl animate-fade-in-up">
            <BookOpen size={14} className="text-gold-400" />
            <span className="text-gold-100 font-black text-[9px] tracking-[0.4em] uppercase">{t('lit.tagline')}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-[1.1] drop-shadow-sm">
            {t('lit.heading1')} <br />
            <span className="text-gold-500 italic">{t('lit.heading2')}</span>
          </h1>

          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            {t('lit.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('articles')}
              className="w-full sm:w-auto px-10 py-5 bg-gold-500 hover:bg-white text-navy-950 font-black uppercase tracking-[0.2em] rounded-[1.75rem] transition-all duration-300 shadow-xl shadow-gold-500/20 active:scale-95 text-[11px] flex items-center justify-center gap-3"
            >
              <BookOpen size={16} />
              {t('lit.ctaRead')}
            </button>
            <button
              onClick={() => onNavigate('ai-hub')}
              className="w-full sm:w-auto px-10 py-5 bg-white/10 border border-white/15 backdrop-blur-md hover:bg-white/20 text-white font-black uppercase tracking-[0.2em] rounded-[1.75rem] transition-all duration-300 text-[11px] flex items-center justify-center gap-3"
            >
              <Sparkles size={16} className="text-gold-400" />
              {t('lit.ctaAI')}
            </button>
            <button
              onClick={() => onNavigate('simulation')}
              className="w-full sm:w-auto px-10 py-5 text-slate-200 hover:text-gold-400 font-black uppercase tracking-[0.2em] rounded-[1.75rem] transition-all duration-300 text-[11px] flex items-center justify-center gap-2 group"
            >
              {t('lit.ctaSimulasi')}
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: <Scale size={18} />, key: 'lit.pillar1' },
              { icon: <Search size={18} />, key: 'lit.pillar2' },
              { icon: <Sparkles size={18} />, key: 'lit.pillar3' },
            ].map(item => (
              <div key={item.key} className="bg-white/5 border border-white/10 rounded-[1.75rem] px-5 py-6 backdrop-blur-md">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400 mb-4 mx-auto">{item.icon}</div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-300 leading-relaxed">{t(item.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiteracyHero;
