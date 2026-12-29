import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  MessageCircleQuestion,
  ChevronDown,
  ChevronUp,
  BookOpenCheck,
  AlertTriangle,
  Scale,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { KLINIK_CATEGORIES, KLINIK_ENTRIES, KlinikEntry } from '../constants/klinikHukum';
import BookmarkButton from './BookmarkButton';

interface KlinikHukumPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const KlinikHukumPage: React.FC<KlinikHukumPageProps> = ({ onBack, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [openId, setOpenId] = useState<string | null>(KLINIK_ENTRIES[0]?.id || null);

  // SEO: FAQPage JSON-LD agar pertanyaan Ruang Tanya berpeluang tampil sebagai rich snippet di Google
  useEffect(() => {
    const id = 'hp-faqpage-jsonld';
    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: KLINIK_ENTRIES.map((e) => ({
        '@type': 'Question',
        name: e.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${e.summary} ${e.answer.join(' ')}`,
        },
      })),
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, []);

  // --- Form Ajukan Pertanyaan ---
  const [askName, setAskName] = useState('');
  const [askEmail, setAskEmail] = useState('');
  const [askCategory, setAskCategory] = useState<string>(KLINIK_CATEGORIES[0]);
  const [askQuestion, setAskQuestion] = useState('');
  const [askStatus, setAskStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [askError, setAskError] = useState('');

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAskError('');
    if (!askName.trim() || !askEmail.trim() || !askQuestion.trim()) {
      setAskError('Mohon lengkapi nama, email, dan pertanyaan Anda.');
      return;
    }
    setAskStatus('submitting');
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@halopengacara.id', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Ruang Tanya Halopengacara] Pertanyaan Baru - ${askCategory}`,
          _template: 'table',
          _captcha: 'false',
          Nama: askName.trim(),
          Email: askEmail.trim(),
          Kategori: askCategory,
          Pertanyaan: askQuestion.trim(),
        }),
      });
      if (!res.ok) throw new Error('Gagal mengirim');
      setAskStatus('success');
      setAskName('');
      setAskEmail('');
      setAskQuestion('');
    } catch {
      setAskStatus('error');
      setAskError('Gagal mengirim otomatis. Anda bisa kirim langsung melalui tombol email di bawah.');
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KLINIK_ENTRIES.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.basis.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const toggleItem = (entry: KlinikEntry) => {
    setOpenId((prev) => (prev === entry.id ? null : entry.id));
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      {/* Dark Header */}
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <MessageCircleQuestion size={13} /> Tanya-Jawab Hukum Praktis
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Ruang Tanya Halopengacara
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Arsip tanya-jawab persoalan hukum sehari-hari di Indonesia yang disusun ringkas, mudah dipahami, dan dilengkapi dasar hukum resmi.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory-200/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari pertanyaan, topik, atau dasar hukum (mis. utang, resign, AJB, waris)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-ivory-200/55 focus:outline-none focus:ring-2 focus:ring-gold-400/60 backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['Semua', ...KLINIK_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                  : 'bg-white text-navy-800 border-navy-950/15 hover:border-gold-500/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <p className="text-xs text-navy-700/75 mb-5">
          Menampilkan <strong className="text-navy-950">{filtered.length}</strong> pertanyaan hukum
          {selectedCategory !== 'Semua' ? ` dalam kategori ${selectedCategory}` : ''}.
        </p>

        {/* Q&A Accordion List */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-navy-950/10 rounded-3xl p-10 text-center">
            <Scale size={28} className="mx-auto text-gold-600 mb-3" />
            <p className="font-serif text-lg font-semibold text-navy-950 mb-1">
              Pertanyaan belum ditemukan
            </p>
            <p className="text-sm text-navy-700/75">
              Coba kata kunci lain atau tanyakan langsung melalui Asisten Halopengacara di pojok layar.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-white border border-navy-950/10 rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
                >
                  <button
                    onClick={() => toggleItem(item)}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[10px] font-semibold uppercase tracking-wider mb-2.5">
                        {item.category}
                      </span>
                      <h2 className="font-serif text-lg sm:text-xl font-semibold text-navy-950 leading-snug">
                        {item.question}
                      </h2>
                      <p className="text-sm text-navy-700/80 mt-1.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full bg-ivory-100 border border-navy-950/10 flex items-center justify-center text-navy-800 mt-1">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-navy-950/5 space-y-4">
                      <div className="space-y-3 text-sm sm:text-[15px] text-navy-900/90 leading-relaxed">
                        {item.answer.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      <div className="bg-ivory-50 border border-navy-950/10 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 mb-2">
                          <BookOpenCheck size={14} className="text-gold-600" /> Dasar Hukum
                        </div>
                        <ul className="space-y-1 text-xs sm:text-sm text-navy-800/85">
                          {item.basis.map((b, i) => (
                            <li key={i}>• {b}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <BookmarkButton
                          id={`tanya-${item.id}`}
                          type="tanya"
                          title={item.question}
                          subtitle={item.category}
                          url="/?halaman=ruang-tanya"
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Form Ajukan Pertanyaan */}
        <section id="ajukan-pertanyaan" className="mt-12 bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[10px] font-semibold uppercase tracking-wider mb-3">
              <Send size={12} /> Ajukan Pertanyaan
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 mb-2">
              Punya Pertanyaan Hukum yang Belum Ada di Arsip?
            </h2>
            <p className="text-sm text-navy-700/80 leading-relaxed">
              Kirim pertanyaan Anda ke tim redaksi <strong>info@halopengacara.id</strong>. Pertanyaan terpilih akan dikurasi dan ditambahkan sebagai materi edukasi di Ruang Tanya Halopengacara.
            </p>
          </div>

          {askStatus === 'success' ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-emerald-900 flex items-start gap-3">
              <CheckCircle2 size={22} className="shrink-0 mt-0.5 text-emerald-600" />
              <div>
                <p className="font-semibold mb-1">Pertanyaan berhasil dikirim!</p>
                <p className="text-sm text-emerald-800/90">
                  Terima kasih sudah berkontribusi. Pertanyaan Anda sudah masuk ke redaksi info@halopengacara.id untuk ditinjau dan dikurasi.
                </p>
                <button
                  onClick={() => setAskStatus('idle')}
                  className="mt-3 text-xs font-semibold underline underline-offset-4 hover:text-emerald-950"
                >
                  Ajukan pertanyaan lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAskSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={askName}
                    onChange={(e) => setAskName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={askEmail}
                    onChange={(e) => setAskEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                  Kategori Hukum
                </label>
                <select
                  value={askCategory}
                  onChange={(e) => setAskCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                >
                  {KLINIK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                  Pertanyaan Anda
                </label>
                <textarea
                  rows={4}
                  value={askQuestion}
                  onChange={(e) => setAskQuestion(e.target.value)}
                  placeholder="Tuliskan kronologi singkat dan pertanyaan hukum Anda tanpa mencantumkan data pribadi rahasia (seperti NIK/nomor rekening)..."
                  className="w-full px-4 py-3 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50 resize-y"
                  required
                />
              </div>

              {askError && (
                <div className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl p-3">
                  {askError}{' '}
                  <a
                    href={`mailto:info@halopengacara.id?subject=${encodeURIComponent(`[Ruang Tanya Halopengacara] ${askCategory}`)}&body=${encodeURIComponent(`Nama: ${askName}\nEmail: ${askEmail}\n\nPertanyaan:\n${askQuestion}`)}`}
                    className="font-semibold underline underline-offset-2"
                  >
                    Buka Email
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={askStatus === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-950 text-white text-sm font-semibold hover:bg-navy-900 transition-colors disabled:opacity-60"
              >
                <Send size={15} />
                {askStatus === 'submitting' ? 'Mengirim...' : 'Kirim Pertanyaan'}
              </button>
            </form>
          )}
        </section>

        {/* Comprehensive Legal Disclaimer */}
        <section className="mt-10 bg-white border border-navy-950/10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="text-gold-600 shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-navy-950">
                Disclaimer Ruang Tanya Halopengacara
              </h3>
              <p className="text-[11px] text-navy-700/65 mt-0.5">
                Pembaruan Terakhir: 29 Desember 2026
              </p>
            </div>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-navy-800/85 leading-relaxed list-disc pl-5">
            <li>
              Seluruh informasi dan data yang disediakan di <strong>Ruang Tanya Halopengacara</strong> bersifat umum dan hanya ditujukan untuk keperluan edukasi serta literasi hukum. Informasi tersebut <strong>bukan nasihat hukum resmi</strong> dan tidak dapat dijadikan alat bukti dalam proses peradilan, arbitrase, maupun penyelesaian sengketa di luar pengadilan, termasuk perselisihan hubungan industrial.
            </li>
            <li>
              Dengan mengirimkan pertanyaan melalui formulir di halaman ini, Anda memahami bahwa <strong>tidak terbentuk hubungan klien dan penasihat hukum</strong> antara Anda dengan Halopengacara.id, serta setuju untuk tidak bergantung sepenuhnya pada informasi yang disajikan tanpa berkonsultasi terlebih dahulu dengan advokat atau penasihat hukum Anda.
            </li>
            <li>
              Ruang Tanya Halopengacara tidak diperuntukkan untuk pertukaran informasi rahasia. Mohon tidak mencantumkan data pribadi sensitif atau dokumen rahasia dalam pertanyaan Anda. Untuk penanganan kasus yang spesifik, silakan hubungi advokat yang kompeten dan berlisensi.
            </li>
            <li>
              Halopengacara.id tidak bertanggung jawab dan tidak dapat digugat maupun dituntut atas segala pernyataan, kekeliruan, ketidaktepatan, atau kekurangan dalam materi yang disajikan di Ruang Tanya Halopengacara.
            </li>
            <li>
              Tim redaksi Halopengacara.id berhak sepenuhnya menyunting judul dan/atau isi pertanyaan yang masuk demi kejelasan, kerahasiaan data, dan kelayakan publikasi tanpa mengubah substansi pertanyaan.
            </li>
            <li>
              Sebagian jawaban di Ruang Tanya Halopengacara mungkin perlu disesuaikan seiring perubahan peraturan perundang-undangan. Anda disarankan untuk selalu memverifikasi kembali keberlakuan dasar hukum yang dirujuk.
            </li>
          </ul>

          {onNavigate && (
            <button
              onClick={() => onNavigate('calculator')}
              className="mt-5 inline-flex items-center text-xs sm:text-sm text-navy-950 font-semibold underline underline-offset-4 hover:text-gold-700"
            >
              Butuh simulasi hitung pesangon atau waris? Buka Kalkulator Hukum →
            </button>
          )}
        </section>
      </main>
    </div>
  );
};

export default KlinikHukumPage;
