import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  Building2,
  ExternalLink,
  User,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalCheckupPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

interface Question {
  id: string;
  category: string;
  text: string;
  hint: string;
  action: string;
  officialLabel: string;
  officialUrl: string;
  isInternal?: boolean;
}

const BUSINESS_QUESTIONS: Question[] = [
  {
    id: 'badan-usaha',
    category: 'Legalitas Usaha',
    text: 'Apakah usaha Anda sudah memiliki bentuk badan usaha yang jelas (PT, PT Perorangan, CV, atau Yayasan) atau terdaftar sebagai usaha perorangan?',
    hint: 'Memisahkan aset pribadi dan aset usaha melindungi Anda dari risiko utang bisnis.',
    action: 'Pertimbangkan mendaftarkan PT Perorangan (UU Cipta Kerja) atau CV melalui AHU Kementerian Hukum (Kemenkum).',
    officialLabel: 'AHU Online Kemenkum',
    officialUrl: 'https://ahu.go.id',
  },
  {
    id: 'nib',
    category: 'Perizinan',
    text: 'Apakah Anda sudah memiliki NIB (Nomor Induk Berusaha) aktif melalui sistem OSS-RBA?',
    hint: 'NIB adalah identitas resmi pelaku usaha yang wajib dimiliki sejak usaha beroperasi (PP No. 28 Tahun 2025, menggantikan PP No. 5 Tahun 2021).',
    action: 'Ajukan NIB secara gratis dan online melalui portal OSS-RBA (oss.go.id).',
    officialLabel: 'Portal OSS-RBA',
    officialUrl: 'https://oss.go.id',
  },
  {
    id: 'npwp',
    category: 'Perpajakan',
    text: 'Apakah usaha Anda memiliki NPWP (atau NIK yang telah terintegrasi) dan mencatat pembukuan/keuangan secara rutin?',
    hint: 'Kepatuhan pajak dan pembukuan rapi memudahkan pengajuan pembiayaan dan menghindari sanksi.',
    action: 'Lakukan pemadanan NIK-NPWP dan mulai pencatatan omzet bulanan secara konsisten.',
    officialLabel: 'DJP Online (Pajak)',
    officialUrl: 'https://djponline.pajak.go.id',
  },
  {
    id: 'merek',
    category: 'Kekayaan Intelektual',
    text: 'Apakah nama merek atau logo utama bisnis Anda sudah didaftarkan ke DJKI Kementerian Hukum (Kemenkum)?',
    hint: 'Indonesia menganut sistem first-to-file berdasarkan UU No. 20 Tahun 2016 jo. UU No. 6 Tahun 2023: pihak pertama yang mendaftar adalah pemegang hak sah.',
    action: 'Cek ketersediaan merek di Pangkalan Data Kekayaan Intelektual (PDKI) lalu daftarkan segera.',
    officialLabel: 'DJKI Kemenkum',
    officialUrl: 'https://www.dgip.go.id',
  },
  {
    id: 'kontrak-mitra',
    category: 'Perjanjian & Kontrak',
    text: 'Apakah kerja sama dengan vendor, klien, atau investor selalu dituangkan dalam perjanjian tertulis yang jelas?',
    hint: 'Perjanjian tertulis mencegah sengketa terkait ruang lingkup kerja, pembayaran, dan pengakhiran.',
    action: 'Siapkan template perjanjian kerja sama atau NDA yang mencakup klausul pembayaran dan penyelesaian sengketa.',
    officialLabel: 'Lihat Bedah Contoh Kontrak',
    officialUrl: 'templates',
    isInternal: true,
  },
  {
    id: 'kontrak-kerja',
    category: 'Ketenagakerjaan',
    text: 'Apakah seluruh karyawan atau pekerja lepas Anda sudah memiliki kontrak kerja tertulis (PKWT/PKWTT) dan pemahaman hak dasar?',
    hint: 'Hubungan kerja mengacu pada UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan dan PP No. 35 Tahun 2021 (sepanjang tidak bertentangan).',
    action: 'Buat kontrak tertulis yang memuat tugas, upah, jam kerja, serta aturan lembur dan pemutusan hubungan kerja.',
    officialLabel: 'Portal Kemnaker RI',
    officialUrl: 'https://kemnaker.go.id',
  },
  {
    id: 'pdp',
    category: 'Data Pribadi',
    text: 'Jika usaha Anda mengumpulkan data pelanggan (nama, HP, alamat, email), apakah Anda memiliki kebijakan privasi dan menjaga keamanannya?',
    hint: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) berlaku bagi pengendali data.',
    action: 'Susun pemberitahuan privasi sederhana dan batasi akses data pelanggan hanya pada pihak yang berwenang.',
    officialLabel: 'Portal Komdigi RI',
    officialUrl: 'https://www.komdigi.go.id',
  },
  {
    id: 'izin-khusus',
    category: 'Sertifikasi & Standar',
    text: 'Untuk produk makanan, minuman, kosmetik, atau jasa khusus, apakah Anda sudah memeriksa kewajiban sertifikasi Halal, BPOM, atau izin sektoral?',
    hint: 'Produk tanpa izin edar yang diwajibkan berisiko dikenai sanksi administratif hingga penarikan produk.',
    action: 'Periksa kewajiban sertifikasi sesuai KBLI usaha Anda melalui OSS dan instansi teknis terkait.',
    officialLabel: 'Sertifikasi Halal (BPJPH)',
    officialUrl: 'https://bpjph.halal.go.id',
  },
];

const PERSONAL_QUESTIONS: Question[] = [
  {
    id: 'ktp-kk',
    category: 'Kependudukan',
    text: 'Apakah dokumen kependudukan utama Anda (KTP elektronik, KK, Akta Kelahiran/Nikah) sudah aktif, akurat, dan tersimpan salinan digitalnya?',
    hint: 'Kesalahan ejaan nama atau tanggal lahir pada dokumen dasar sering menghambat urusan bank, paspor, BPJS, hingga waris.',
    action: 'Periksa kesesuaian data pada Dukcapil setempat dan simpan cadangan digital di tempat aman.',
    officialLabel: 'Ditjen Dukcapil Kemendagri',
    officialUrl: 'https://dukcapil.kemendagri.go.id',
  },
  {
    id: 'nik-npwp',
    category: 'Perpajakan',
    text: 'Apakah Anda sudah melakukan pemadanan NIK sebagai NPWP dan memahami kewajiban pelaporan SPT Tahunan?',
    hint: 'Kepatuhan administrasi pajak mencegah sanksi denda dan memudahkan proses administrasi keuangan.',
    action: 'Cek status NIK-NPWP dan kewajiban pelaporan melalui portal resmi DJP.',
    officialLabel: 'DJP Online (Pajak)',
    officialUrl: 'https://djponline.pajak.go.id',
  },
  {
    id: 'bpjs',
    category: 'Jaminan Sosial',
    text: 'Apakah Anda dan keluarga inti terdaftar aktif di BPJS Kesehatan (serta BPJS Ketenagakerjaan bila bekerja)?',
    hint: 'Jaminan sosial melindungi Anda dari risiko biaya pengobatan besar dan risiko kerja.',
    action: 'Periksa status kepesertaan aktif melalui kanal resmi BPJS Kesehatan atau BPJS Ketenagakerjaan.',
    officialLabel: 'BPJS Kesehatan',
    officialUrl: 'https://www.bpjs-kesehatan.go.id',
  },
  {
    id: 'aset-properti',
    category: 'Aset & Properti',
    text: 'Untuk rumah, tanah, atau kendaraan yang Anda miliki, apakah bukti kepemilikan (SHM/SHGB, BPKB/STNK) atas nama yang sah dan bebas sengketa?',
    hint: 'Dokumen kepemilikan yang jelas melindungi aset dari klaim pihak ketiga di kemudian hari.',
    action: 'Cek keaslian dan status sertifikat tanah melalui layanan resmi Kementerian ATR/BPN.',
    officialLabel: 'ATR/BPN RI',
    officialUrl: 'https://www.atrbpn.go.id',
  },
  {
    id: 'kontrak-pribadi',
    category: 'Perjanjian Pribadi',
    text: 'Saat menyewa rumah/kos, meminjamkan uang, atau membeli aset besar, apakah Anda selalu membuat perjanjian tertulis yang jelas?',
    hint: 'Perjanjian tertulis melindungi kedua belah pihak jika terjadi wanprestasi atau perbedaan pemahaman.',
    action: 'Pelajari klausul dasar kontrak dan simpan salinan bukti transfer serta kesepakatan.',
    officialLabel: 'Lihat Bedah Contoh Kontrak',
    officialUrl: 'templates',
    isInternal: true,
  },
  {
    id: 'kontrak-kerja-pribadi',
    category: 'Pekerjaan',
    text: 'Jika Anda bekerja sebagai karyawan, apakah Anda memegang salinan kontrak kerja (PKWT/PKWTT) dan slip gaji bulanan?',
    hint: 'Kontrak dan slip gaji adalah bukti utama apabila terjadi perselisihan upah, lembur, atau PHK.',
    action: 'Simpan salinan pribadi kontrak kerja, slip gaji, dan riwayat korespondensi pekerjaan penting.',
    officialLabel: 'Portal Kemnaker RI',
    officialUrl: 'https://kemnaker.go.id',
  },
  {
    id: 'keamanan-data',
    category: 'Keamanan Digital',
    text: 'Apakah akun penting Anda (email utama, m-banking, media sosial) sudah memakai kata sandi unik dan autentikasi dua faktor (2FA)?',
    hint: 'Perlindungan akun sejak dini menurunkan risiko penipuan online, phishing, dan penyalahgunaan data pribadi.',
    action: 'Aktifkan 2FA dan jangan pernah membagikan OTP, PIN, atau foto KTP kepada pihak tidak dikenal.',
    officialLabel: 'CekRekening.id (Komdigi)',
    officialUrl: 'https://cekrekening.id',
  },
  {
    id: 'waris-kuasa',
    category: 'Keluarga & Waris',
    text: 'Apakah keluarga inti mengetahui daftar aset penting, rekening, asuransi, dan dokumen berharga Anda untuk keadaan darurat?',
    hint: 'Transparansi inventaris aset memudahkan keluarga mengurus administrasi hukum apabila terjadi hal tak terduga.',
    action: 'Buat daftar inventaris dokumen penting secara rapi dan pelajari dasar pembagian waris.',
    officialLabel: 'Simulasi Waris (Kalkulator)',
    officialUrl: 'calculator',
    isInternal: true,
  },
];

const LegalCheckupPage: React.FC<LegalCheckupPageProps> = ({ onBack, onNavigate }) => {
  const [mode, setMode] = useState<'business' | 'personal'>('business');
  const [answersByMode, setAnswersByMode] = useState<Record<'business' | 'personal', Record<string, boolean | null>>>({
    business: {},
    personal: {},
  });
  const [showResult, setShowResult] = useState<Record<'business' | 'personal', boolean>>({
    business: false,
    personal: false,
  });

  const QUESTIONS = mode === 'business' ? BUSINESS_QUESTIONS : PERSONAL_QUESTIONS;
  const answers = answersByMode[mode];
  const isShowingResult = showResult[mode];

  const setAnswer = (id: string, value: boolean) => {
    setAnswersByMode((prev) => ({
      ...prev,
      [mode]: { ...prev[mode], [id]: value },
    }));
  };

  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const yesCount = Object.values(answers).filter((v) => v === true).length;
  const score = Math.round((yesCount / QUESTIONS.length) * 100);
  const missingItems = QUESTIONS.filter((q) => answers[q.id] === false);

  const getStatus = () => {
    if (score >= 80) {
      return {
        label: 'Kesiapan Hukum Baik',
        color: 'text-emerald-700',
        bg: 'bg-emerald-50 border-emerald-200',
        desc:
          mode === 'business'
            ? 'Fondasi legalitas usaha Anda sudah cukup kuat. Tetap lakukan evaluasi berkala seiring pertumbuhan bisnis.'
            : 'Fondasi administrasi dan perlindungan hukum pribadi Anda sudah cukup kuat. Tetap perbarui dokumen secara berkala.',
      };
    }
    if (score >= 50) {
      return {
        label: 'Kesiapan Hukum Cukup (Perlu Penguatan)',
        color: 'text-amber-700',
        bg: 'bg-amber-50 border-amber-200',
        desc: 'Beberapa aspek dasar sudah terpenuhi, namun masih ada celah penting yang sebaiknya segera dilengkapi.',
      };
    }
    return {
      label: 'Perlu Prioritas Pembenahan Legal',
      color: 'text-red-700',
      bg: 'bg-red-50 border-red-200',
      desc:
        mode === 'business'
          ? 'Risiko hukum usaha Anda tergolong tinggi. Fokuskan pembenahan pada poin-poin prioritas di bawah ini.'
          : 'Beberapa perlindungan dasar pribadi belum terpenuhi. Fokuskan pembenahan pada poin-poin prioritas di bawah ini.',
    };
  };

  const handleReset = () => {
    setAnswersByMode((prev) => ({ ...prev, [mode]: {} }));
    setShowResult((prev) => ({ ...prev, [mode]: false }));
  };

  const status = getStatus();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#071936] overflow-x-hidden">
      <div className="bg-[#071936] text-white pt-28 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm text-[#C9A15A] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A15A]/20 border border-[#C9A15A]/40 text-[#C9A15A] text-xs font-semibold mb-4">
            <Building2 className="w-3.5 h-3.5" />
            Diagnostik Mandiri Pribadi &amp; UMKM
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Legal Check-Up Mandiri
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pilih kategori <strong>UMKM &amp; Bisnis</strong> atau <strong>Pribadi / Individu</strong> untuk memetakan tingkat kesiapan hukum Anda lengkap dengan skor dan tautan resmi pengajuan.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setMode('business')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-all ${
              mode === 'business'
                ? 'bg-[#071936] text-white border-[#071936] shadow-sm'
                : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
            }`}
          >
            <Building2 className={`w-4 h-4 ${mode === 'business' ? 'text-[#C9A15A]' : 'text-slate-500'}`} />
            UMKM &amp; Bisnis
          </button>
          <button
            type="button"
            onClick={() => setMode('personal')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-all ${
              mode === 'personal'
                ? 'bg-[#071936] text-white border-[#071936] shadow-sm'
                : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
            }`}
          >
            <User className={`w-4 h-4 ${mode === 'personal' ? 'text-[#C9A15A]' : 'text-slate-500'}`} />
            Pribadi / Individu
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#071936]">Kuesioner Kesiapan Hukum</h2>
              <p className="text-sm text-slate-500">
                Terjawab {answeredCount} dari {QUESTIONS.length} pertanyaan
              </p>
            </div>
            <div className="w-full sm:w-48 h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C9A15A] transition-all duration-300"
                style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-5">
            {QUESTIONS.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-[#071936] text-[#C9A15A] text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-xs font-semibold text-[#C9A15A] uppercase tracking-wider mb-1">
                      {q.category}
                    </span>
                    <p className="font-medium text-[#071936] text-sm sm:text-base mb-1.5">
                      {q.text}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mb-3">{q.hint}</p>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAnswer(q.id, true)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${
                          answers[q.id] === true
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        Ya, Sudah
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnswer(q.id, false)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${
                          answers[q.id] === false
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-red-500'
                        }`}
                      >
                        Belum / Tidak Yakin
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={answeredCount < QUESTIONS.length}
              onClick={() => setShowResult((prev) => ({ ...prev, [mode]: true }))}
              className="px-6 py-3 rounded-xl bg-[#071936] text-white font-semibold text-sm hover:bg-[#0B2D6B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#C9A15A]" />
              Lihat Hasil Check-Up
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi
            </button>
            {answeredCount < QUESTIONS.length && (
              <span className="text-xs text-slate-500">
                Lengkapi semua pertanyaan untuk melihat skor dan checklist prioritas.
              </span>
            )}
          </div>
        </div>

        {isShowingResult && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className={`p-5 rounded-xl border ${status.bg}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Skor Kesiapan Hukum
                  </p>
                  <h3 className={`text-xl sm:text-2xl font-bold ${status.color}`}>
                    {status.label}
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">{status.desc}</p>
                </div>
                <div className="shrink-0 w-24 h-24 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center shadow-sm">
                  <span className={`text-3xl font-extrabold ${status.color}`}>{score}</span>
                  <span className="text-xs text-slate-500">/ 100</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-[#071936] mb-3 flex items-center gap-2">
                {missingItems.length > 0 ? (
                  <>
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Checklist Prioritas yang Perlu Dilengkapi ({missingItems.length})
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Seluruh Poin Dasar Sudah Terpenuhi
                  </>
                )}
              </h4>
              {missingItems.length > 0 ? (
                <div className="space-y-3">
                  {missingItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                    >
                      <p className="text-xs font-semibold text-[#C9A15A] uppercase mb-1">
                        {item.category}
                      </p>
                      <p className="text-sm font-semibold text-[#071936] mb-1">
                        {item.text}
                      </p>
                      <p className="text-sm text-slate-600 mb-3">
                        <span className="font-medium text-[#071936]">Langkah disarankan:</span>{' '}
                        {item.action}
                      </p>
                      {item.isInternal && onNavigate ? (
                        <button
                          type="button"
                          onClick={() => onNavigate(item.officialUrl)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2D6B] hover:text-[#C9A15A] transition-colors"
                        >
                          {item.officialLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-[#071936] hover:border-[#C9A15A] hover:text-[#0B2D6B] transition-colors"
                        >
                          {item.officialLabel}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-600">
                  Pertahankan kepatuhan dan lakukan tinjauan kontrak serta perizinan minimal setahun sekali.
                </p>
              )}
            </div>

            {onNavigate && (
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('direktori-resmi')}
                  className="px-4 py-2.5 rounded-xl bg-[#071936] text-white font-semibold text-sm hover:bg-[#0B2D6B] transition inline-flex items-center gap-2"
                >
                  Lihat Direktori Portal Resmi
                  <ArrowRight className="w-4 h-4 text-[#C9A15A]" />
                </button>
              </div>
            )}
          </div>
        )}

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default LegalCheckupPage;
