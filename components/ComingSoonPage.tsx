import React from 'react';
import { Clock, ArrowLeft, BookOpen, Bell, CheckCircle2, Gavel } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ComingSoonPageProps {
  onBack: () => void;
  onReadLiteracy: () => void;
}

/**
 * Halaman untuk fitur marketplace advokat yang belum dirilis
 * (direktori, booking, konsultasi, pendaftaran advokat).
 * Fitur tetap ada di kode dan akan aktif kembali saat VITE_LAWYER_MARKETPLACE_ENABLED=true.
 */
const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ onBack, onReadLiteracy }) => {
  const { t } = useLanguage();
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'invalid' | 'thanks'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('invalid');
      return;
    }
    try {
      const key = 'hp_waitlist';
      const existing: string[] = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.includes(email.trim())) existing.push(email.trim());
      localStorage.setItem(key, JSON.stringify(existing));
    } catch { /* storage blocked: abaikan */ }
    setStatus('thanks');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-ivory-50 py-28 sm:py-32">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="bg-navy-950 text-ivory-100 rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden">
          <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
          <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-gold-500/[0.1] blur-[100px] pointer-events-none" />

          <div className="relative">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
            >
              <ArrowLeft size={14} /> {t('soon.cta')}
            </button>

            <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
              <Clock size={13} /> {t('lit.soonBadge')}
            </div>

            <h1 className="serif-display text-3xl sm:text-4xl leading-[1.15] text-ivory-50 mb-5">{t('soon.title')}</h1>
            <p className="text-ivory-200/70 text-base leading-relaxed font-light mb-9">{t('soon.desc')}</p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="flex-1 flex items-center gap-3 bg-ivory-50/[0.06] border border-ivory-50/[0.14] rounded-full px-5 focus-within:border-gold-500 transition-colors">
                <Bell size={15} className="text-gold-400 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setStatus('idle'); }}
                  placeholder={t('lit.waitlistPlaceholder')}
                  className="w-full py-3.5 bg-transparent outline-none text-sm text-ivory-50 placeholder:text-ivory-200/40"
                />
              </div>
              <button type="submit" className="btn btn-gold rounded-full shrink-0">
                {t('lit.waitlistBtn')}
              </button>
            </form>
            {status === 'thanks' && (
              <p className="flex items-center gap-2 text-gold-300 text-xs font-medium mb-5"><CheckCircle2 size={14} /> {t('lit.waitlistThanks')}</p>
            )}
            {status === 'invalid' && (
              <p className="text-red-300 text-xs font-medium mb-5">{t('lit.waitlistInvalid')}</p>
            )}

            <button onClick={onReadLiteracy} className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300 hover:text-gold-200 mt-3 transition-colors">
              <BookOpen size={14} /> {t('soon.readCta')}
            </button>
          </div>
        </div>

        <p className="flex items-center justify-center gap-2 text-[11px] text-navy-500 mt-6 kicker">
          <Gavel size={12} className="text-gold-600" /> Halopengacara.id
        </p>
      </div>
    </div>
  );
};

export default ComingSoonPage;
