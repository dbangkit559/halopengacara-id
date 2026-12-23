import React from 'react';
import { Info, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { DISCLAIMER, OFFICIAL_SOURCES } from '../constants/legalContent';

interface LegalDisclaimerProps {
  /** compact = strip tipis; full = kotak lengkap dengan bagian sumber */
  variant?: 'compact' | 'full';
  className?: string;
}

/**
 * Disclaimer standar platform: konten bersifat edukatif, bukan nasihat hukum,
 * dan sumber rujukan dicantumkan.
 */
export const LegalDisclaimer: React.FC<LegalDisclaimerProps> = ({ variant = 'compact', className = '' }) => {
  const { language } = useLanguage();
  const copy = DISCLAIMER[language] ?? DISCLAIMER.id;

  if (variant === 'full') {
    return (
      <section className={`relative rounded-2xl border border-gold-500/40 bg-gold-500/[0.06] p-6 sm:p-9 ${className}`}>
        <div className="flex items-start gap-4">
          <span className="w-11 h-11 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
            <Info size={22} strokeWidth={2.3} />
          </span>
          <div className="flex-1">
            <h2 className="font-display font-bold text-lg sm:text-xl text-navy-950 mb-3">{copy.title}</h2>
            <div className="space-y-3 text-sm sm:text-[15px] text-navy-800 leading-relaxed font-normal">
              <p>{copy.body1}</p>
              <p>{copy.body2}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-gold-500/30">
              <p className="kicker text-gold-700 mb-2">{copy.sourceTitle}</p>
              <p className="text-[13px] text-navy-700 leading-relaxed mb-3">{copy.sourceBody}</p>
              <div className="flex flex-wrap gap-2">
                {OFFICIAL_SOURCES.map(s => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-navy-950/10 text-navy-800 text-[11px] font-semibold hover:border-gold-500 hover:text-gold-700 transition-colors"
                  >
                    {s.label} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className={`rounded-2xl border border-navy-950/10 bg-white px-5 py-4 flex items-start gap-3 ${className}`}>
      <Info size={18} strokeWidth={2.3} className="text-gold-600 shrink-0 mt-0.5" />
      <p className="text-[13px] text-navy-700 leading-relaxed font-normal">
        <span className="font-semibold text-navy-950">{copy.shortTitle}</span> {copy.shortBody}
      </p>
    </div>
  );
};

export default LegalDisclaimer;
