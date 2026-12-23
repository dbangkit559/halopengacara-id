import React from 'react';
import { ArrowLeft, FileText, Shield, Info, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TERMS, PRIVACY, DISCLAIMER, OFFICIAL_SOURCES } from '../constants/legalContent';
import LegalDisclaimer from './LegalDisclaimer';

interface StaticPageProps {
  title: string;
  type: 'terms' | 'privacy';
  onNavigate?: (page: string) => void;
}

const StaticPage: React.FC<StaticPageProps> = ({ type, onNavigate }) => {
  const { language, t } = useLanguage();
  const doc = (type === 'terms' ? TERMS : PRIVACY)[language] ?? (type === 'terms' ? TERMS : PRIVACY).id;
  const disclaimer = DISCLAIMER[language] ?? DISCLAIMER.id;

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={() => onNavigate?.('home')}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> {t('soon.cta')}
          </button>
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            {type === 'terms' ? <FileText size={13} /> : <Shield size={13} />} {doc.kicker}
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">{doc.title}</h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">{doc.intro}</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {/* Disclaimer singkat */}
        <LegalDisclaimer className="mb-8" />

        {/* Isi dokumen */}
        <article className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-10 lg:p-14">
          <div className="space-y-9">
            {doc.sections.map(sec => (
              <section key={sec.title}>
                <h2 className="font-display font-semibold text-lg sm:text-xl text-navy-950 mb-3 leading-snug">{sec.title}</h2>
                <div className="space-y-3 text-[15px] text-navy-700 leading-relaxed font-normal">
                  {sec.body.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-navy-950/[0.08]">
            <p className="kicker text-gold-700 mb-2">{disclaimer.sourceTitle}</p>
            <p className="text-[13px] text-navy-600 leading-relaxed mb-3 font-normal">{disclaimer.sourceBody}</p>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_SOURCES.map(s => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-100 border border-navy-950/10 text-navy-800 text-[11px] font-semibold hover:border-gold-500 hover:text-gold-700 transition-colors"
                >
                  {s.label} <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-navy-950/[0.08] flex items-start gap-3">
            <Info size={16} className="text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-semibold text-navy-500 uppercase tracking-[0.18em]">
                {language === 'en' ? 'Last updated' : language === 'zh' ? '最后更新' : 'Pembaruan Terakhir'}: {doc.updated}
              </p>
              <p className="text-[11px] font-semibold text-navy-900 uppercase tracking-[0.18em] mt-1">Halopengacara.id</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default StaticPage;
