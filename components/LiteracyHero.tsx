import React from 'react';
import { BookOpen, Scale, Search, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LiteracyHeroProps {
  onNavigate: (page: string) => void;
}

/**
 * Hero untuk konsep Pusat Literasi & Edukasi Hukum.
 * Gaya editorial firma hukum: ink navy, champagne gold, tipografi serif.
 */
const LiteracyHero: React.FC<LiteracyHeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-navy-950 text-ivory-100 overflow-hidden isolate">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2200&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-[0.14] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/92 to-navy-950" />
        <div className="absolute inset-0 bg-law-lines opacity-60" />
      </div>
      <div className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full bg-gold-500/[0.08] blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-48 -left-24 w-[420px] h-[420px] rounded-full bg-gold-500/[0.05] blur-[120px] pointer-events-none" />
      {/* Watermark timbangan */}
      <Scale
        aria-hidden="true"
        size={760}
        strokeWidth={0.5}
        className="hidden lg:block absolute -right-40 top-1/2 -translate-y-1/2 text-ivory-50/[0.045] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-36 pb-24 md:pt-44 md:pb-32 lg:pt-52 lg:pb-36">
        <div className="max-w-4xl mx-auto text-center">

          {/* Kicker */}
          <div className="flex items-center justify-center gap-3 mb-8 rise">
            <span className="h-px w-8 bg-gold-500/70" />
            <span className="kicker text-gold-300">{t('lit.tagline')}</span>
            <span className="h-px w-8 bg-gold-500/70" />
          </div>

          {/* Headline */}
          <h1 className="serif-display text-[2.6rem] leading-[1.06] sm:text-6xl md:text-7xl lg:text-[5.2rem] text-ivory-50 mb-7 rise rise-1">
            {t('lit.heading1')}
            <br />
            <span className="italic text-gold-400">{t('lit.heading2')}</span>
          </h1>

          {/* Gold rule */}
          <div className="gold-rule mx-auto mb-8 rise rise-1" />

          <p className="text-base sm:text-lg text-ivory-200/75 max-w-2xl mx-auto leading-relaxed font-light mb-11 rise rise-2">
            {t('lit.description')}
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-16 rise rise-2">
            <button onClick={() => onNavigate('articles')} className="btn btn-gold w-full sm:w-auto rounded-full">
              <BookOpen size={15} strokeWidth={2.3} />
              {t('lit.ctaRead')}
            </button>
            <button onClick={() => onNavigate('ai-hub')} className="btn btn-outline-light w-full sm:w-auto rounded-full">
              <Sparkles size={15} strokeWidth={2.3} className="text-gold-400" />
              {t('lit.ctaAI')}
            </button>
            <button
              onClick={() => onNavigate('simulation')}
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory-200/80 hover:text-gold-300 transition-colors py-3 px-2"
            >
              {t('lit.ctaSimulasi')}
              <ArrowRight size={14} strokeWidth={2.3} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-ivory-50/[0.08] border border-ivory-50/[0.08] rounded-2xl overflow-hidden max-w-4xl mx-auto rise rise-3">
            {[
              { icon: <Scale size={19} strokeWidth={2.2} />, key: 'lit.pillar1', n: '01' },
              { icon: <Search size={19} strokeWidth={2.2} />, key: 'lit.pillar2', n: '02' },
              { icon: <Sparkles size={19} strokeWidth={2.2} />, key: 'lit.pillar3', n: '03' },
            ].map(item => (
              <div key={item.key} className="bg-navy-950/80 px-6 py-8 flex flex-col items-center text-center gap-3">
                <span className="text-gold-500/80 text-[10px] font-semibold tracking-[0.3em]">{item.n}</span>
                <span className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400">
                  {item.icon}
                </span>
                <p className="text-[12px] text-ivory-200/75 leading-relaxed max-w-[190px]">{t(item.key)}</p>
              </div>
            ))}
          </div>

          {/* Meta strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory-200/45">
            <span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Bahasa Indonesia</span>
            <span className="hidden sm:inline text-ivory-50/15">|</span>
            <span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Gratis · Non-partisan</span>
            <span className="hidden sm:inline text-ivory-50/15">|</span>
            <span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> Berbasis sumber hukum resmi</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LiteracyHero;
