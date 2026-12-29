import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Loader2, AlertTriangle, MessageSquare, Clock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

const TARGET_EMAIL = 'info@halopengacara.id';

const SUBJECT_OPTIONS = [
  'Pertanyaan Umum',
  'Koreksi Artikel / Pasal UU',
  'Saran Topik Edukasi Hukum',
  'Kerja Sama / Media',
  'Lainnya',
];

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: SUBJECT_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');

    if (!formData.name.trim()) newErrors.name = 'Nama lengkap wajib diisi.';
    if (!emailRegex.test(formData.email.trim())) newErrors.email = 'Masukkan alamat email yang valid.';
    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(cleanPhone)) newErrors.phone = 'Masukkan nomor HP / WhatsApp yang valid (mis. 081234567890).';
    if (formData.message.trim().length < 10) newErrors.message = 'Pesan minimal 10 karakter.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`[Kontak Halopengacara.id] ${formData.subject} - ${formData.name}`);
    const body = encodeURIComponent(
      [
        `Nama: ${formData.name}`,
        `Nomor HP / WA: ${formData.phone}`,
        `Email: ${formData.email}`,
        `Topik: ${formData.subject}`,
        '',
        `Pesan:\n${formData.message}`,
      ].join('\n')
    );
    window.location.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMsg('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Halopengacara.id] ${formData.subject} - ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
          Nama: formData.name.trim(),
          'Nomor HP / WhatsApp': formData.phone.trim(),
          Email: formData.email.trim(),
          Topik: formData.subject,
          Pesan: formData.message.trim(),
          Sumber: window.location.href,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false') {
        throw new Error(data.message || 'Gagal mengirim pesan melalui server email.');
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: SUBJECT_OPTIONS[0],
        message: '',
      });
    } catch (err) {
      setSubmitStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Koneksi sedang terkendala. Silakan kirim lewat tombol buka aplikasi email di bawah.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen bg-ivory-50 font-sans">
      {/* Header gelap agar konsisten dengan darkHeader navbar */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            <Mail size={13} /> Kontak Redaksi
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            {t('contact.title')}
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Kirimkan pertanyaan seputar platform, laporan koreksi peraturan, saran topik edukasi hukum, atau kerja sama langsung ke tim kami di{' '}
            <a href={`mailto:${TARGET_EMAIL}`} className="text-gold-300 underline underline-offset-2 font-medium">
              {TARGET_EMAIL}
            </a>.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="contact" className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info Kontak */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-8 space-y-6">
              <h2 className="font-display font-bold text-lg text-navy-950">
                Informasi Kontak
              </h2>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-1">
                    Email Resmi
                  </p>
                  <a
                    href={`mailto:${TARGET_EMAIL}`}
                    className="font-bold text-navy-950 hover:text-gold-700 transition-colors break-all"
                  >
                    {TARGET_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-1">
                    Waktu Respons
                  </p>
                  <p className="text-sm font-medium text-navy-900">
                    Maksimal 1 sampai 2 hari kerja
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-50 text-navy-700 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-1">
                    Privasi Pesan
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Jangan mengirimkan nomor KTP, dokumen perkara rahasia, atau data finansial sensitif melalui formulir ini.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-navy-950 text-ivory-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-law-lines opacity-30 pointer-events-none" />
              <div className="relative">
                <MessageSquare size={22} className="text-gold-400 mb-3" />
                <h3 className="font-display font-bold text-base text-ivory-50 mb-2">
                  Butuh Jawaban Edukatif Cepat?
                </h3>
                <p className="text-xs text-ivory-200/75 leading-relaxed">
                  Gunakan fitur <strong>Cari Pasal UU</strong>, <strong>Pustaka Istilah</strong>, atau <strong>Asisten Chat AI</strong> di pojok kanan bawah untuk pemahaman awal.
                </p>
              </div>
            </div>
          </aside>

          {/* Form Kontak */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-10">
              <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 mb-2">
                Kirim Pesan kepada Kami
              </h2>
              <p className="text-sm text-slate-500 mb-8">
                Pesan Anda akan dikirim otomatis ke <strong>{TARGET_EMAIL}</strong>.
              </p>

              {submitStatus === 'success' && (
                <div className="mb-8 rounded-2xl bg-green-50 border border-green-200 p-5 flex items-start gap-3 text-green-800">
                  <CheckCircle2 size={22} className="text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm">Pesan berhasil terkirim!</p>
                    <p className="text-xs mt-1 leading-relaxed">
                      Terima kasih telah menghubungi Halopengacara.id. Tim kami akan membalas ke alamat email yang Anda cantumkan.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-8 rounded-2xl bg-amber-50 border border-amber-200 p-5 flex flex-col gap-3 text-amber-900">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-bold">Pengiriman otomatis belum berhasil.</p>
                      <p className="mt-0.5">{errorMsg}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={openMailtoFallback}
                    className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-950 text-gold-300 text-[11px] font-semibold uppercase tracking-wider hover:bg-navy-800 transition-colors"
                  >
                    <Mail size={13} /> Kirim Lewat Aplikasi Email
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-600 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                      className={`w-full px-4 py-3.5 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50/40' : 'border-navy-950/15 bg-ivory-50/50'} focus:bg-white focus:border-gold-500 outline-none text-sm text-navy-950 transition-colors`}
                    />
                    {errors.name && <p className="text-[11px] text-red-600 mt-1.5">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-600 mb-2">
                      Nomor HP / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      className={`w-full px-4 py-3.5 rounded-xl border ${errors.phone ? 'border-red-400 bg-red-50/40' : 'border-navy-950/15 bg-ivory-50/50'} focus:bg-white focus:border-gold-500 outline-none text-sm text-navy-950 transition-colors`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-600 mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-600 mb-2">
                      Alamat Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nama@email.com"
                      className={`w-full px-4 py-3.5 rounded-xl border ${errors.email ? 'border-red-400 bg-red-50/40' : 'border-navy-950/15 bg-ivory-50/50'} focus:bg-white focus:border-gold-500 outline-none text-sm text-navy-950 transition-colors`}
                    />
                    {errors.email && <p className="text-[11px] text-red-600 mt-1.5">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-600 mb-2">
                      Topik / Keperluan
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-navy-950/15 bg-ivory-50/50 focus:bg-white focus:border-gold-500 outline-none text-sm text-navy-950 transition-colors"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-600 mb-2">
                    Pesan *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tuliskan pertanyaan, saran topik edukasi, atau koreksi peraturan yang ingin Anda sampaikan..."
                    className={`w-full px-4 py-3.5 rounded-xl border ${errors.message ? 'border-red-400 bg-red-50/40' : 'border-navy-950/15 bg-ivory-50/50'} focus:bg-white focus:border-gold-500 outline-none text-sm text-navy-950 resize-y transition-colors`}
                  />
                  {errors.message && <p className="text-[11px] text-red-600 mt-1.5">{errors.message}</p>}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11.5px] text-slate-500">
                    * Kolom wajib diisi. Formulir ini bukan layanan konsultasi hukum privat.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-gold rounded-full shrink-0 w-full sm:w-auto disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={15} className="animate-spin" /> Mengirim...</>
                    ) : (
                      <><Send size={15} /> Kirim Pesan</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
