import React, { useMemo, useState } from 'react';
import { ArrowLeft, FileSignature, Printer, Copy, Check } from 'lucide-react';
import { openOfficialPdfReport } from '../utils/pdfReport';
import LegalDisclaimer from './LegalDisclaimer';

interface LetterGeneratorPageProps {
  onBack: () => void;
}

type LetterType = 'resign' | 'somasi' | 'bipartit' | 'utang' | 'sewa' | 'kuasa';

const LETTERS: { id: LetterType; label: string; desc: string }[] = [
  { id: 'resign', label: 'Surat Pengunduran Diri (Resign)', desc: 'Pengajuan resign 30 hari sebelumnya (Pasal 36 huruf i jo. Pasal 50 PP 35/2021)' },
  { id: 'somasi', label: 'Surat Somasi Pertama', desc: 'Teguran resmi atas keterlambatan pembayaran / wanprestasi' },
  { id: 'bipartit', label: 'Surat Permohonan Bipartit', desc: 'Ajakan perundingan resmi perselisihan hubungan industrial' },
  { id: 'utang', label: 'Perjanjian Utang Piutang Sederhana', desc: 'Bukti kesepakatan pinjam-meminjam beserta jadwal pelunasan' },
  { id: 'sewa', label: 'Perjanjian Sewa Kost / Rumah', desc: 'Kesepakatan sewa hunian, nilai sewa, deposit, dan jangka waktu' },
  { id: 'kuasa', label: 'Surat Kuasa Khusus Sederhana', desc: 'Pemberian kuasa tertulis untuk pengurusan administrasi tertentu' },
];

const LetterGeneratorPage: React.FC<LetterGeneratorPageProps> = ({ onBack }) => {
  const [type, setType] = useState<LetterType>('resign');
  const [senderName, setSenderName] = useState('');
  const [senderInfo, setSenderInfo] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [city, setCity] = useState('Jakarta');
  const [dateStr, setDateStr] = useState(() => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
  const [amount, setAmount] = useState('');
  const [detail, setDetail] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedBody = useMemo(() => {
    const pengirim = senderName.trim() || '[Nama Pengirim]';
    const infoPengirim = senderInfo.trim() || '[Jabatan / Alamat Pengirim]';
    const penerima = recipientName.trim() || '[Nama Penerima / Perusahaan]';
    const kota = city.trim() || '[Kota]';
    const tanggal = dateStr.trim() || '[Tanggal]';
    const nominal = amount.trim() || '[Nominal]';
    const uraian = detail.trim() || '[Tuliskan uraian singkat / alasan / kronologi di sini]';

    if (type === 'resign') {
      return `${kota}, ${tanggal}\n\nKepada Yth.\n${penerima}\nDi tempat\n\nHal: Permohonan Pengunduran Diri\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini:\nNama: ${pengirim}\nJabatan / Info: ${infoPengirim}\n\nDengan ini mengajukan permohonan pengunduran diri dari perusahaan atas kemauan sendiri, efektif terhitung sejak 30 (tiga puluh) hari setelah surat ini diterima.\n\nAlasan / Catatan:\n${uraian}\n\nSaya berterima kasih atas kesempatan dan kerja sama selama ini serta berkomitmen menyelesaikan proses serah terima pekerjaan dengan baik.\n\nHormat saya,\n\n\n(${pengirim})`;
    }
    if (type === 'somasi') {
      return `${kota}, ${tanggal}\n\nKepada Yth.\n${penerima}\nDi tempat\n\nHal: Somasi / Teguran Resmi Pertama\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini, ${pengirim} (${infoPengirim}), dengan ini menyampaikan teguran resmi (somasi) sehubungan dengan kewajiban yang belum dipenuhi sebagai berikut:\n\nUraian Kewajiban:\n${uraian}\nNilai Kewajiban: ${nominal}\n\nMelalui surat ini, kami meminta agar Saudara menyelesaikan kewajiban tersebut paling lambat 7 (tujuh) hari kalender sejak tanggal surat ini. Apabila tidak terdapat penyelesaian, kami mencadangkan hak untuk menempuh langkah hukum lebih lanjut sesuai peraturan perundang-undangan yang berlaku.\n\nHormat saya,\n\n\n(${pengirim})`;
    }
    if (type === 'bipartit') {
      return `${kota}, ${tanggal}\n\nKepada Yth.\nManajemen / HRD ${penerima}\nDi tempat\n\nHal: Permohonan Perundingan Bipartit\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini:\nNama: ${pengirim}\nJabatan / Info: ${infoPengirim}\n\nSehubungan dengan permasalahan hubungan kerja sebagai berikut:\n${uraian}\n\nSesuai ketentuan penyelesaian perselisihan hubungan industrial, bersama ini saya mengajukan permohonan perundingan bipartit untuk mencari penyelesaian musyawarah secara kekeluargaan dalam waktu paling lama 30 (tiga puluh) hari kerja.\n\nMohon konfirmasi jadwal dan tempat pertemuan. Atas perhatiannya saya ucapkan terima kasih.\n\nHormat saya,\n\n\n(${pengirim})`;
    }
    if (type === 'sewa') {
      return `PERJANJIAN SEWA MENYEWA HUNIAN (KOST / RUMAH)\n\nPada hari ini, tanggal ${tanggal}, di ${kota}, kami yang bertanda tangan di bawah ini:\n\n1. ${pengirim} (${infoPengirim}), selanjutnya disebut PIHAK PERTAMA (Pemilik / Yang Menyewakan).\n2. ${penerima}, selanjutnya disebut PIHAK KEDUA (Penyewa).\n\nKedua belah pihak sepakat mengadakan perjanjian sewa menyewa dengan ketentuan:\n- Nilai Sewa / Deposit: ${nominal}\n- Alamat Objek, Jangka Waktu & Ketentuan Lain:\n${uraian}\n\nPIHAK KEDUA wajib menjaga kondisi bangunan dan tidak mengalihkan sewa tanpa izin tertulis PIHAK PERTAMA.\n\nPIHAK PERTAMA                    PIHAK KEDUA\n\n\n(${pengirim})                    (${penerima})`;
    }
    if (type === 'kuasa') {
      return `${kota}, ${tanggal}\n\nSURAT KUASA KHUSUS SEDERHANA\n\nSaya yang bertanda tangan di bawah ini:\nNama: ${pengirim}\nIdentitas / Alamat: ${infoPengirim}\nSelanjutnya disebut PEMBERI KUASA.\n\nDengan ini memberikan kuasa kepada:\nNama: ${penerima}\nSelanjutnya disebut PENERIMA KUASA.\n\nKHUSUS\nUntuk mengurus keperluan sebagai berikut:\n${uraian}\n\nDemikian surat kuasa ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.\n\nPEMBERI KUASA                    PENERIMA KUASA\n\n\n(${pengirim})                    (${penerima})`;
    }
    return `SURAT PERJANJIAN UTANG PIUTANG SEDERHANA\n\nPada hari ini, tanggal ${tanggal}, di ${kota}, kami yang bertanda tangan di bawah ini:\n\n1. ${pengirim} (${infoPengirim}), selanjutnya disebut PIHAK PERTAMA (Pemberi Pinjaman).\n2. ${penerima}, selanjutnya disebut PIHAK KEDUA (Penerima Pinjaman).\n\nKedua belah pihak sepakat untuk mengikatkan diri dalam perjanjian utang piutang dengan ketentuan:\n- Jumlah Pinjaman: ${nominal}\n- Ketentuan & Jadwal Pelunasan:\n${uraian}\n\nDemikian perjanjian ini dibuat dalam rangkap dua yang ditandatangani kedua belah pihak dalam keadaan sadar dan tanpa paksaan.\n\nPIHAK PERTAMA                    PIHAK KEDUA\n\n\n(${pengirim})                    (${penerima})`;
  }, [type, senderName, senderInfo, recipientName, city, dateStr, amount, detail]);

  const activeMeta = LETTERS.find((l) => l.id === type) || LETTERS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(generatedBody).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <FileSignature size={13} /> Pembuat Draf Surat Otomatis
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Generator Draf Surat Hukum Sederhana
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pilih jenis surat, isi data singkat, lalu salin atau unduh sebagai PDF rapi untuk dipelajari dan disesuaikan bersama penasihat hukum Anda.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LETTERS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setType(l.id)}
              className={`text-left p-4 rounded-2xl border-2 transition-all ${
                type === l.id
                  ? 'bg-navy-950 text-ivory-50 border-navy-950 shadow-md'
                  : 'bg-white text-navy-900 border-navy-950/10 hover:border-gold-500'
              }`}
            >
              <p className="font-serif text-sm font-semibold mb-1">{l.label}</p>
              <p className={`text-[11px] leading-snug ${type === l.id ? 'text-ivory-200/75' : 'text-navy-600'}`}>{l.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-navy-950/10 rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-semibold text-navy-950">Isi Data Surat</h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Nama Anda / Pihak Pertama</label>
              <input value={senderName} onChange={(e) => setSenderName(e.target.value)} placeholder="Contoh: Budi Santoso" className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Jabatan / Alamat Singkat</label>
              <input value={senderInfo} onChange={(e) => setSenderInfo(e.target.value)} placeholder="Contoh: Staf Admin / Jl. Sudirman No. 1" className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Nama Penerima / Pihak Kedua</label>
              <input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Contoh: HRD PT Maju Jaya" className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Kota</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Tanggal</label>
                <input value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
              </div>
            </div>
            {(type === 'somasi' || type === 'utang') && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Nominal (Rp)</label>
                <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Contoh: Rp10.000.000" className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Uraian / Alasan / Ketentuan</label>
              <textarea rows={4} value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Tuliskan detail singkat (jangan cantumkan NIK/nomor rekening)..." className="w-full px-3.5 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-sm resize-y" />
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-navy-950/10 rounded-3xl p-6 shadow-sm flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-navy-950/10">
              <h2 className="font-serif text-xl font-semibold text-navy-950">Pratinjau Draf</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy-950/15 bg-ivory-50 text-navy-900 text-xs font-semibold hover:border-gold-500"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                  {copied ? 'Tersalin' : 'Salin Teks'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openOfficialPdfReport({
                      title: activeMeta.label,
                      subtitle: 'Draf edukatif yang dibuat menggunakan Generator Surat Halopengacara.id',
                      totalLabel: 'Jenis Dokumen',
                      totalValue: 'Draf Edukasi',
                      sections: [{ heading: 'Isi Draf Surat', body: generatedBody }],
                      sourceUrl: 'https://www.halopengacara.id/buat-surat',
                      disclaimer:
                        'Draf ini dibuat hanya sebagai contoh pembelajaran dan wajib disesuaikan dengan fakta kasus serta ditinjau oleh advokat/notaris sebelum ditandatangani atau dikirimkan.',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900"
                >
                  <Printer size={13} /> Unduh PDF Resmi
                </button>
              </div>
            </div>
            <pre className="flex-1 whitespace-pre-wrap font-sans text-sm text-navy-900 leading-relaxed bg-ivory-50 border border-navy-950/5 rounded-2xl p-5">
              {generatedBody}
            </pre>
          </div>
        </div>

        <LegalDisclaimer variant="full" context="templates" />
      </main>
    </div>
  );
};

export default LetterGeneratorPage;
