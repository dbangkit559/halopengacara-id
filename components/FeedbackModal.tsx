import React, { useState } from 'react';
import { MessageSquareWarning, X, Send, CheckCircle2 } from 'lucide-react';

interface FeedbackModalProps {
  contextTitle: string;
  contextType: 'artikel' | 'pasal' | 'halaman';
  buttonLabel?: string;
}

/**
 * Tombol & modal ringan "Laporkan Koreksi / Saran Topik"
 * untuk menjaga akurasi dan E-E-A-T konten edukasi hukum.
 */
const FeedbackModal: React.FC<FeedbackModalProps> = ({
  contextTitle,
  contextType,
  buttonLabel = 'Laporkan Koreksi / Saran Topik',
}) => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<'koreksi' | 'saran'>('koreksi');
  const [message, setMessage] = useState('');
  const [sourceRef, setSourceRef] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const subject = encodeURIComponent(
      `[${type === 'koreksi' ? 'Koreksi' : 'Saran Topik'}] ${contextType.toUpperCase()}: ${contextTitle}`
    );
    const body = encodeURIComponent(
      [
        `Halaman / Konten: ${contextTitle} (${contextType})`,
        `Jenis Masukan: ${type === 'koreksi' ? 'Laporan Koreksi / Perubahan Aturan' : 'Usulan Topik Edukasi'}`,
        `URL: ${window.location.href}`,
        '',
        `Pesan:\n${message.trim()}`,
        sourceRef.trim() ? `\nSumber Rujukan yang Disarankan:\n${sourceRef.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    window.location.href = `mailto:care@halopengacara.id?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setSent(false);
        }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-navy-950/15 bg-white text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-700 hover:border-gold-500 hover:text-gold-700 transition-colors"
      >
        <MessageSquareWarning size={14} className="text-gold-600" />
        <span>{buttonLabel}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Laporkan koreksi atau saran topik"
        >
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-3xl border border-navy-950/10 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="kicker text-gold-700 mb-1">Bantu Kami Tetap Akurat</p>
                <h3 className="font-display font-bold text-xl text-navy-950">
                  Laporkan Koreksi / Saran Topik
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-full text-slate-400 hover:bg-ivory-100 hover:text-navy-950"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </div>

            {sent ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 size={40} className="mx-auto text-green-600" />
                <p className="font-display font-bold text-lg text-navy-950">
                  Terima kasih atas masukan Anda
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Aplikasi email Anda telah dibuka menuju <strong>care@halopengacara.id</strong>. Tim redaksi akan meninjau koreksi atau saran topik tersebut berdasarkan peraturan resmi terbaru.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn btn-ink rounded-full mt-3"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-slate-500 bg-ivory-50 rounded-xl px-3.5 py-2.5 border border-navy-950/[0.06]">
                  Konten: <strong className="text-navy-900">{contextTitle}</strong>
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'koreksi', label: 'Laporkan Koreksi' },
                    { id: 'saran', label: 'Usul Topik Baru' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setType(opt.id as 'koreksi' | 'saran')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                        type === opt.id
                          ? 'bg-navy-950 text-gold-300 border-navy-950'
                          : 'bg-ivory-50 text-navy-700 border-navy-950/10 hover:border-gold-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-navy-600 mb-1.5">
                    {type === 'koreksi' ? 'Bagian yang perlu diperbaiki' : 'Topik hukum yang ingin dibahas'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      type === 'koreksi'
                        ? 'Contoh: Pasal/ketentuan ini telah diubah oleh peraturan terbaru...'
                        : 'Contoh: Mohon bahas hak pekerja lepas (freelancer) di Indonesia...'
                    }
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 text-sm text-navy-950 outline-none focus:border-gold-500 resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-navy-600 mb-1.5">
                    Tautan / Sumber Resmi (Opsional)
                  </label>
                  <input
                    type="text"
                    value={sourceRef}
                    onChange={(e) => setSourceRef(e.target.value)}
                    placeholder="Mis. https://peraturan.go.id/... atau nama UU"
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-950/15 text-sm text-navy-950 outline-none focus:border-gold-500"
                  />
                </div>

                <button type="submit" className="btn btn-gold rounded-full w-full">
                  <Send size={14} /> Kirim ke Tim Redaksi
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FeedbackModal;
