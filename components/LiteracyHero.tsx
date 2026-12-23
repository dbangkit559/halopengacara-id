import React from 'react';
import { BookOpen, Scale, Search, Sparkles, ArrowRight, ShieldCheck, GraduationCap, ScrollText } from 'lucide-react';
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

          {/* RIGHT — visual composition */}
          <div className="relative lg:col-span-6">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] max-w-full rounded-full bg-gradient-to-br from-gold-500/25 via-navy-500/10 to-transparent blur-[90px] pointer-events-none" />

            <div className="relative flex justify-center lg:justify-end">
              {/* Main card: "kitab literasi hukum" */}
              <div className="relative w-full max-w-[420px] rounded-[2rem] bg-navy-900 text-ivory-50 p-7 sm:p-9 shadow-3xl overflow-hidden rotate-[-2deg]">
                <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold-500/20 blur-2xl pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <img src="/logo-mark.png" alt="" aria-hidden="true" className="w-12 h-12 object-contain" />
                    <span className="kicker text-gold-300">Edisi Literasi</span>
                  </div>
                  <p className="font-display font-semibold text-2xl sm:text-[1.7rem] leading-snug mb-6">
                    “Kenali hakmu <span className="text-gold-400">sebelum</span> bicara hukum.”
                  </p>
                  <div className="h-px bg-gradient-to-r from-gold-500/70 via-ivory-50/10 to-transparent mb-6" />
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: <Scale size={20} strokeWidth={2.3} />, label: 'Pidana' },
                      { icon: <ScrollText size={20} strokeWidth={2.3} />, label: 'Perdata' },
                      { icon: <GraduationCap size={20} strokeWidth={2.3} />, label: 'Keluarga' },
                    ].map((x, i) => (
                      <div key={i} className="rounded-xl bg-ivory-50/[0.06] border border-ivory-50/10 p-3 flex flex-col items-center gap-2 text-center">
                        <span className="w-9 h-9 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center">{x.icon}</span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory-200/75">{x.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge top-left */}
              <div className="absolute -left-1 sm:left-2 top-4 sm:top-8 rounded-2xl bg-white border border-navy-900/10 shadow-premium px-4 py-3 flex items-center gap-3 rotate-[3deg]">
                <span className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center">
                  <BookOpen size={18} strokeWidth={2.3} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-navy-900 uppercase tracking-wider">Literasi Hukum</p>
                  <p className="text-[10px] text-slate-500">Bahasa yang mudah dipahami</p>
                </div>
              </div>

              {/* Floating badge bottom-right */}
              <div className="absolute -right-1 sm:right-2 bottom-2 sm:bottom-6 rounded-2xl bg-white border border-navy-900/10 shadow-premium px-4 py-3 flex items-center gap-3 rotate-[-3deg]">
                <span className="w-9 h-9 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center">
                  <Sparkles size={18} strokeWidth={2.3} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-navy-900 uppercase tracking-wider">Explainer AI</p>
                  <p className="text-[10px] text-slate-500">Jawaban cepat & terarah</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LiteracyHero;
