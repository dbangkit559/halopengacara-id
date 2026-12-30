import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldAlert,
  Briefcase,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface SurvivalKitPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

interface CrisisStep {
  title: string;
  detail: string;
}

interface CrisisGuide {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  warning: string;
  steps: CrisisStep[];
  donts: string[];
  links: { label: string; page?: string; href?: string }[];
}

const CRISIS_GUIDES: CrisisGuide[] = [
  {
    id: 'phk',
    title: 'Mengalami PHK Mendadak',
    subtitle: 'Langkah tenang dan terukur untuk melindungi hak normatif pekerja sesuai UU Ketenagakerjaan & PP No. 35 Tahun 2021.',
    icon: <Briefcase className="w-5 h-5" />,
    warning: 'Jangan terburu-buru menandatangani surat pengunduran diri (resign) atau kesepakatan pelepasan hak jika Anda belum membaca dan menghitung nilainya.',
    steps: [
      {
        title: '1. Minta surat pemberitahuan PHK tertulis',
        detail: 'Pengusaha wajib menyampaikan alasan dan tanggal efektif PHK secara tertulis paling lambat 14 hari kerja sebelum tanggal pemutusan (atau 7 hari kerja jika masih masa percobaan).',
      },
      {
        title: '2. Amankan seluruh dokumen hubungan kerja',
        detail: 'Simpan kontrak kerja (PKWT/PKWTT), slip gaji 6 bulan terakhir, bukti absensi, SP jika ada, serta riwayat komunikasi email atau pesan terkait PHK.',
      },
      {
        title: '3. Hitung estimasi hak pesangon dan kompensasi',
        detail: 'Cek komponen Uang Pesangon (UP), Uang Penghargaan Masa Kerja (UPMK), Uang Penggantian Hak (UPH), atau uang kompensasi PKWT sesuai alasan PHK.',
      },
      {
        title: '4. Ajukan perundingan bipartit secara tertulis',
        detail: 'Jika nilai yang ditawarkan belum sesuai, sampaikan penolakan atau usulan secara tertulis dan lakukan perundingan bipartit (maksimal 30 hari kerja).',
      },
      {
        title: '5. Catatkan perselisihan ke Disnaker (Mediasi Tripartit)',
        detail: 'Apabila bipartit tidak mencapai mufakat, ajukan pencatatan perselisihan hubungan industrial ke Dinas Ketenagakerjaan setempat dengan melampirkan risalah perundingan.',
      },
    ],
    donts: [
      'Menandatangani surat resign atas tekanan jika sebenarnya perusahaan yang melakukan PHK.',
      'Menghapus email atau menyerahkan seluruh bukti sebelum membuat salinan pribadi yang sah.',
      'Menolak hadir dalam undangan bipartit tanpa alasan tertulis.',
    ],
    links: [
      { label: 'Hitung Estimasi Pesangon', page: 'kalkulator-hukum' },
      { label: 'Cek Kelayakan Bantuan Hukum Gratis', page: 'bantuan-hukum' },
      { label: 'Buat Draf Surat Resmi', page: 'buat-surat' },
    ],
  },
  {
    id: 'penipuan',
    title: 'Korban Penipuan Online',
    subtitle: 'Tindakan cepat 24 jam pertama untuk mengamankan bukti, melapor ke bank, dan mengajukan laporan resmi.',
    icon: <Smartphone className="w-5 h-5" />,
    warning: 'Hati-hati terhadap pihak yang menawarkan jasa "pemulihan dana" dengan meminta biaya di muka atau kode OTP. Itu merupakan modus penipuan lanjutan.',
    steps: [
      {
        title: '1. Putus akses dan amankan akun',
        detail: 'Segera ganti kata sandi m-banking, email, dan media sosial yang terhubung. Aktifkan autentikasi dua faktor (2FA) dan jangan pernah membagikan OTP.',
      },
      {
        title: '2. Kumpulkan seluruh bukti digital tanpa diedit',
        detail: 'Simpan tangkapan layar bukti transfer, nomor rekening/e-wallet tujuan, nomor telepon pelaku, tautan toko/akun, serta kronologi percakapan secara utuh.',
      },
      {
        title: '3. Hubungi bank atau dompet digital segera',
        detail: 'Laporkan transaksi mencurigakan melalui call center resmi bank pengirim dan penerima agar dapat ditindaklanjuti sesuai prosedur penanganan fraud.',
      },
      {
        title: '4. Laporkan rekening dan nomor pelaku ke kanal resmi',
        detail: 'Laporkan melalui CekRekening.id (Komdigi) dan Indonesia Anti-Scam Centre (OJK) untuk membantu pemblokiran rekening serta pencegahan korban lain.',
      },
      {
        title: '5. Buat laporan polisi (LP) atau pengaduan',
        detail: 'Datangi kantor polisi terdekat (Polsek/Polres/Polda) dengan membawa bukti lengkap dan kronologi tertulis yang runtut untuk dibuatkan Surat Tanda Terima Laporan.',
      },
    ],
    donts: [
      'Menghapus riwayat chat atau memblokir nomor pelaku sebelum seluruh bukti tersimpan rapi.',
      'Mengirimkan uang tambahan dengan alasan "biaya pencairan" atau "verifikasi".',
      'Membagikan data sensitif (KTP, PIN, OTP, CVV) di kolom komentar atau akun tidak resmi.',
    ],
    links: [
      { label: 'Susun Kronologi Kasus dengan AI', page: 'ai-tools' },
      { label: 'Buka Direktori Lembaga Resmi', page: 'direktori-resmi' },
      { label: 'CekRekening.id (Komdigi)', href: 'https://cekrekening.id' },
    ],
  },
];

const SurvivalKitPage: React.FC<SurvivalKitPageProps> = ({ onBack, onNavigate }) => {
  const [activeId, setActiveId] = useState<string>(CRISIS_GUIDES[0].id);
  const current = CRISIS_GUIDES.find((g) => g.id === activeId) || CRISIS_GUIDES[0];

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
            <ShieldAlert className="w-3.5 h-3.5" />
            Panduan Darurat Hukum
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Survival Kit Menghadapi Krisis
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Panduan langkah demi langkah yang praktis saat Anda menghadapi situasi hukum mendesak agar tidak salah langkah dalam mengambil keputusan awal.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap gap-3">
          {CRISIS_GUIDES.map((guide) => {
            const active = guide.id === activeId;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveId(guide.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  active
                    ? 'bg-[#071936] text-white border-[#071936] shadow-sm'
                    : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
                }`}
              >
                <span className={active ? 'text-[#C9A15A]' : 'text-slate-500'}>{guide.icon}</span>
                {guide.title}
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#071936] mb-2">{current.title}</h2>
            <p className="text-slate-600 text-sm sm:text-base">{current.subtitle}</p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">
              Peringatan Penting
            </p>
            <p className="text-sm text-amber-900 leading-relaxed">{current.warning}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#071936]">Langkah yang Disarankan</h3>
            {current.steps.map((step) => (
              <div
                key={step.title}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-[#071936] text-sm sm:text-base mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-red-50/70 border border-red-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-red-800 mb-3">
              Hal yang Sebaiknya Dihindari
            </h3>
            <ul className="space-y-2 text-sm text-red-900 list-disc pl-5">
              {current.donts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            {current.links.map((link) =>
              link.page && onNavigate ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onNavigate(link.page!)}
                  className="px-4 py-2.5 rounded-xl bg-[#071936] text-white font-semibold text-sm hover:bg-[#0B2D6B] transition inline-flex items-center gap-2"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 text-[#C9A15A]" />
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl border border-[#071936] text-[#071936] font-semibold text-sm hover:bg-[#071936] hover:text-white transition inline-flex items-center gap-2"
                >
                  {link.label}
                  <ExternalLink className="w-4 h-4" />
                </a>
              )
            )}
          </div>
        </div>

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default SurvivalKitPage;
