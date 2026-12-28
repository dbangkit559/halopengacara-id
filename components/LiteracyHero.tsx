import React from 'react';
import { BookOpen, Scale, Search, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LiteracyHeroProps {
  onNavigate: (page: string) => void;
}

/**
 * Hero split 2 kolom — mengikuti pola hero mlangkah.id:
 * kolom kiri teks rata kiri (kicker pill, headline, deskripsi, CTA, strip trust),
 * kolom kanan visual kartu Hukum.
 */
const LiteracyHero: React.FC<LiteracyHeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-ivory-100">
      {/* Ambient background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[480px] bg-gold-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[360px] h-[360px] bg-navy-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-[320px] h-[320px] bg-gold-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
      {/* Watermark timbangan raksasa */}
      <Scale
        aria-hidden="true"
        size={760}
        strokeWidth={1.1}
        className="hidden lg:block absolute -right-48 top-1/2 -translate-y-1/2 text-navy-900/[0.07] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">

          {/* LEFT — copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-navy-900/10 px-4 py-1.5 text-xs font-bold text-navy-900 mb-6 shadow-sm">
              <Sparkles size={14} className="text-gold-600" />
              <span className="tracking-[0.18em] uppercase text-[10px]">{t('lit.tagline')}</span>
            </div>

            <h1 className="font-display font-bold text-[2.5rem] sm:text-5xl lg:text-[3.6rem] leading-[1.06] tracking-tight text-navy-900">
              {t('lit.heading1')} <br className="hidden sm:block" />
              <span className="text-gold-600">{t('lit.heading2')}</span>
            </h1>

            <p className="mt-5 max-w-lg text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              {t('lit.description')}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('articles')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-navy-900 text-ivory-50 px-7 py-3.5 shadow-[0_10px_30px_rgba(11,45,107,0.3)] hover:bg-navy-800 hover:shadow-[0_15px_40px_rgba(11,45,107,0.4)] transition-all hover:-translate-y-0.5 active:translate-y-0 font-bold text-sm"
              >
                <BookOpen size={17} strokeWidth={2.3} />
                <span>{t('lit.ctaRead')}</span>
                <ArrowRight size={16} strokeWidth={2.3} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('ai-hub')}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-navy-900/15 text-navy-900 px-6 py-3.5 font-bold text-sm hover:border-gold-500 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles size={16} strokeWidth={2.3} className="text-gold-600" />
                {t('lit.ctaAI')}
              </button>
              <button
                onClick={() => onNavigate('simulation')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors px-1 py-3"
              >
                {t('lit.ctaSimulasi')}
                <ArrowRight size={15} strokeWidth={2.4} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust strip */}
            <div className="mt-10 pt-6 border-t border-navy-900/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-600 w-full">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-500 animate-pulse" />
                <span className="font-bold text-navy-900">{t('lit.pillar1')}</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-navy-900">
                <Search size={14} strokeWidth={2.3} className="text-gold-600" />
                <span>{t('lit.pillar2')}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                <ShieldCheck size={14} strokeWidth={2.3} className="text-gold-600" />
                <span>{t('lit.pillar3')}</span>
              </div>
            </div>
          </div>

          {/* RIGHT — Ilustrasi hukum HD */}
          <div className="relative lg:col-span-6">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] max-w-full rounded-full bg-gradient-to-br from-gold-500/25 via-navy-500/10 to-transparent blur-[90px] pointer-events-none" />

            <div className="relative flex justify-center lg:justify-end">
              <div className="w-full max-w-[540px] aspect-square flex items-center justify-center">
                <img
                  src="/hero-law.webp"
                  alt="Timbangan keadilan, palu hakim, dan buku hukum Halopengacara.id"
                  width={1024}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(11,45,107,0.18)] select-none"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LiteracyHero;
