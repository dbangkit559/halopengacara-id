import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

interface SubscribeCardProps {
  className?: string;
}

const SubscribeCard: React.FC<SubscribeCardProps> = ({ className = '' }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Masukkan alamat email yang valid.');
      return;
    }

    setStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('email', trimmed);
      formData.append('_subject', '[Halopengacara] Pelanggan Baru Artikel & Regulasi');
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('Tanggal', new Date().toLocaleDateString('id-ID'));

      const res = await fetch('https://formsubmit.co/ajax/info@halopengacara.id', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === 'false' || data?.success === false) {
        const msg = String(data?.message || '');
        if (msg.toLowerCase().includes('activation')) {
          setStatus('error');
          setErrorMsg('Menunggu aktivasi email info@halopengacara.id dari FormSubmit. Silakan cek inbox/spam info@halopengacara.id lalu klik Activate.');
          return;
        }
        throw new Error(msg || 'Request failed');
      }
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMsg('Gagal mengirim otomatis. Anda bisa kirim manual lewat tombol di bawah.');
    }
  };

  return (
    <div className={`rounded-2xl border border-ivory-50/10 bg-white/[0.04] p-5 ${className}`}>
      <div className="flex items-center gap-2 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">
        <Mail size={13} /> Berlangganan Artikel
      </div>
      <p className="text-ivory-200/75 text-xs leading-relaxed mb-3.5">
        Dapatkan rangkuman artikel hukum terbaru dan ringkasan regulasi pilihan langsung ke email Anda.
      </p>

      {status === 'success' ? (
        <div className="flex items-start gap-2.5 text-emerald-300 text-xs leading-relaxed">
          <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
          <span>Terima kasih! Email Anda telah terdaftar untuk berlangganan artikel Halopengacara.id.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            aria-label="Email untuk berlangganan artikel"
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-navy-900/70 border border-ivory-50/15 text-ivory-50 text-xs placeholder:text-ivory-200/40 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
            required
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gold-500 text-navy-950 text-xs font-semibold hover:bg-gold-400 transition-colors disabled:opacity-60 shrink-0"
          >
            {status === 'submitting' ? 'Memproses...' : 'Langganan'}
            <ArrowRight size={13} />
          </button>
        </form>
      )}

      {errorMsg && (
        <p className="mt-2 text-[11px] text-amber-300 leading-relaxed">
          {errorMsg}{' '}
          <a
            href={`mailto:info@halopengacara.id?subject=${encodeURIComponent('[Halopengacara] Berlangganan Artikel')}&body=${encodeURIComponent(`Saya ingin berlangganan artikel Halopengacara.id dengan email: ${email.trim()}`)}`}
            className="underline underline-offset-2 font-semibold text-gold-300 hover:text-white"
          >
            Kirim via Email
          </a>
        </p>
      )}
    </div>
  );
};

export default SubscribeCard;
