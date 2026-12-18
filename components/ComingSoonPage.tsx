import React from 'react';
import { Clock, ArrowLeft, BookOpen, Sparkles, Bell, CheckCircle2 } from 'lucide-react';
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
    // Simpan permintaan notifikasi secara lokal (belum ada backend waitlist).
    try {
      const key = 'hp_waitlist';
      const existing: string[] = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.includes(email.trim())) existing.push(email.trim());
      localStorage.setItem(key, JSON.stringify(existing));
    } catch { /* storagestorage blocked: abaikan */ }
    setStatus('thanks');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-navy-950 text-white rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-3xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-[100px] -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-[9px] font-black uppercase tracking-[0.35em] mb-6">
              <Clock size={12} /> {t('lit.soonBadge')}
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-5 leading-tight">{t('soon.title')}</h1>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed font-medium mb-9">{t('soon.desc')}</p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="flex-1 flex items-center gap-3 bg-white/10 border border-white/15 rounded-2xl px-5">
                <Bell size={16} className="text-gold-400 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setStatus('idle'); }}
                  placeholder={t('lit.waitlistPlaceholder')}
                  className="w-full py-4 bg-transparent outline-none text-sm font-bold text-white placeholder:text-slate-400"
                />
              </div>
              <button type="submit" className="px-7 py-4 rounded-2xl bg-gold-500 hover:bg-white text-navy-950 font-black uppercase tracking-[0.2em] text-[10px] transition-all">
                {t('lit.waitlistBtn')}
              </button>
            </form>
            {status === 'thanks' && (
              <p className="flex items-center gap-2 text-gold-300 text-xs font-bold mb-6"><CheckCircle2 size={14} /> {t('lit.waitlistThanks')}</p>
            )}
            {status === 'invalid' && (
              <p className="text-red-300 text-xs font-bold mb-6">{t('lit.waitlistInvalid')}</p>
            )}

            <div className="flex flex-wrap gap-3 mt-2">
              <button onClick={onBack} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black uppercase tracking-widest text-[10px] transition-all">
                <ArrowLeft size={14} /> {t('soon.cta')}
              </button>
              <button onClick={onReadLiteracy} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gold-500 hover:bg-white text-navy-950 font-black uppercase tracking-widest text-[10px] transition-all">
                <BookOpen size={14} /> {t('soon.readCta')}
              </button>
              <span className="flex items-center gap-2 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <Sparkles size={12} className="text-gold-400" /> {t('lit.sectionSub')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;
