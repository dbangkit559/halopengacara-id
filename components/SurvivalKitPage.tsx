import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldAlert,
  Briefcase,
  Smartphone,
  CreditCard,
  Car,
  Lock,
  HeartHandshake,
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
    title: 'PHK Mendadak',
    subtitle: 'Langkah tenang dan terukur untuk melindungi hak normatif pekerja sesuai UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan & PP No. 35 Tahun 2021 (sepanjang tidak bertentangan).',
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
      { label: 'Buat Draf Surat Bipartit', page: 'buat-surat' },
    ],
  },
  {
    id: 'penipuan',
    title: 'Penipuan Online',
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
  {
    id: 'pinjol',
    title: 'Teror Pinjol Ilegal',
    subtitle: 'Langkah perlindungan menghadapi penagihan kasar, intimidasi, atau ancaman penyebaran data pribadi.',
    icon: <CreditCard className="w-5 h-5" />,
    warning: 'Jangan melakukan praktik "gali lubang tutup lubang" (meminjam dari aplikasi baru untuk menutup pinjaman lama) karena hanya memperbesar jeratan bunga ilegal.',
    steps: [
      {
        title: '1. Pastikan legalitas aplikasi di OJK',
        detail: 'Cek apakah penyedia pinjaman terdaftar dan berizin di OJK melalui Kontak OJK 157 atau situs resmi OJK.',
      },
      {
        title: '2. Simpan seluruh bukti intimidasi dan ancaman',
        detail: 'Ambil tangkapan layar chat, rekaman panggilan, nomor penagih, serta bukti transfer yang menunjukkan bunga/denda tidak wajar atau ancaman sebar data.',
      },
      {
        title: '3. Beri tahu kontak terdekat secara singkat',
        detail: 'Jika khawatir data kontak disalahgunakan, sampaikan pesan singkat kepada keluarga/teman agar mengabaikan pesan intimidasi atau penagihan yang mengatasnamakan Anda.',
      },
      {
        title: '4. Laporkan ke Satgas PASTI (OJK) dan Komdigi',
        detail: 'Ajukan laporan pinjol ilegal melalui kanal resmi Satgas PASTI / Kontak OJK 157 dan laporkan konten/nomor pengganggu melalui kanal aduan Komdigi.',
      },
      {
        title: '5. Laporkan ke kepolisian bila ada pemerasan atau pengancaman',
        detail: 'Jika penagih melakukan ancaman fisik, pemerasan, atau penyebaran konten tidak pantas, buat laporan ke Polres/Polda terdekat dengan membawa bukti lengkap.',
      },
    ],
    donts: [
      'Menyerahkan izin akses kontak/galeri pada aplikasi pinjaman baru yang tidak resmi.',
      'Menghapus pesan ancaman sebelum dicadangkan sebagai alat bukti.',
      'Panik dan langsung mentransfer uang ke rekening pribadi penagih di luar sistem resmi.',
    ],
    links: [
      { label: 'Buka Direktori Lembaga Resmi', page: 'direktori-resmi' },
      { label: 'Susun Kronologi Kasus dengan AI', page: 'ai-tools' },
      { label: 'Kontak OJK Resmi', href: 'https://www.ojk.go.id' },
    ],
  },
  {
    id: 'laka-lantas',
    title: 'Kecelakaan Lalu Lintas',
    subtitle: 'Prosedur aman di lokasi kejadian, pengamanan bukti, pelaporan Laka Lantas, dan informasi santunan.',
    icon: <Car className="w-5 h-5" />,
    warning: 'Jangan pernah meninggalkan lokasi kejadian atau melarikan diri setelah terlibat kecelakaan karena dapat memperberat sanksi hukum.',
    steps: [
      {
        title: '1. Utamakan keselamatan dan pertolongan pertama',
        detail: 'Pastikan area aman, nyalakan lampu hazard, dan segera hubungi bantuan medis (112/119) atau bawa korban ke fasilitas kesehatan terdekat bila ada luka.',
      },
      {
        title: '2. Dokumentasikan posisi kendaraan dan lokasi',
        detail: 'Jika kondisi aman, foto posisi kendaraan, plat nomor, kerusakan, rambu jalan, serta catat waktu, alamat, dan kontak saksi di sekitar kejadian.',
      },
      {
        title: '3. Hindari kesepakatan lisan di bawah tekanan',
        detail: 'Jika terjadi luka atau kerugian besar, sebaiknya tunggu petugas kepolisian lalu lintas (Polantas) untuk melakukan olah TKP secara objektif.',
      },
      {
        title: '4. Buat laporan polisi (LP) di unit Laka Lantas',
        detail: 'Laporan resmi kepolisian diperlukan baik untuk proses hukum maupun sebagai salah satu syarat klaim asuransi atau santunan Jasa Raharja.',
      },
      {
        title: '5. Simpan seluruh kuitansi medis dan surat keterangan',
        detail: 'Kumpulkan rekam medis, kuitansi rumah sakit, foto luka, dan berita acara polisi untuk kepentingan pengajuan klaim atau penyelesaian ganti rugi.',
      },
    ],
    donts: [
      'Menyerahkan KTP/STNK asli kepada orang yang tidak dikenal di lokasi kejadian.',
      'Terpancing emosi atau melakukan tindakan kekerasan terhadap pihak lain.',
      'Mengubah posisi kendaraan sebelum didokumentasikan jika terjadi kecelakaan berat.',
    ],
    links: [
      { label: 'Susun Kronologi Kasus dengan AI', page: 'ai-tools' },
      { label: 'Cek Kelayakan Bantuan Hukum Gratis', page: 'bantuan-hukum' },
      { label: 'Jasa Raharja Resmi', href: 'https://www.jasaraharja.co.id' },
    ],
  },
  {
    id: 'data-bocor',
    title: 'Kebocoran Data / Akun Diretas',
    subtitle: 'Langkah darurat saat email, media sosial, atau data pribadi Anda diambil alih atau disalahgunakan.',
    icon: <Lock className="w-5 h-5" />,
    warning: 'Semakin cepat Anda memutus sesi login aktif dan mengganti kata sandi email utama, semakin kecil risiko pengambilalihan akun lain yang terhubung.',
    steps: [
      {
        title: '1. Amankan email utama dan nomor telepon terlebih dahulu',
        detail: 'Ganti kata sandi email utama dengan kombinasi unik, keluarkan (log out) semua perangkat yang tidak dikenal, dan aktifkan verifikasi dua langkah (2FA).',
      },
      {
        title: '2. Periksa akses m-banking dan e-wallet',
        detail: 'Hubungi bank segera jika ada transaksi tidak dikenal, notifikasi OTP mencurigakan, atau indikasi SIM swap (sinyal seluler mendadak hilang).',
      },
      {
        title: '3. Kumpulkan bukti pengambilalihan atau kebocoran',
        detail: 'Simpan tangkapan layar notifikasi login asing, email peringatan perubahan sandi, tautan phishing, serta bukti penyalahgunaan akun.',
      },
      {
        title: '4. Laporkan ke platform resmi',
        detail: 'Gunakan fitur pemulihan akun resmi di platform terkait (Google, WhatsApp, Instagram, e-commerce) agar akun segera dibekukan atau dikembalikan.',
      },
      {
        title: '5. Ajukan laporan jika terjadi kerugian atau penyalahgunaan',
        detail: 'Laporkan tindak pidana akses ilegal atau penyalahgunaan data ke kepolisian serta kanal pengaduan siber dan pelindungan data resmi.',
      },
    ],
    donts: [
      'Mengklik tautan "verifikasi pemulihan akun" dari pesan atau email yang pengirimnya mencurigakan.',
      'Menggunakan kata sandi yang sama di banyak layanan sekaligus.',
      'Membayar tebusan kepada peretas tanpa jaminan hukum.',
    ],
    links: [
      { label: 'Buka Direktori Lembaga Resmi', page: 'direktori-resmi' },
      { label: 'Susun Kronologi Kasus dengan AI', page: 'ai-tools' },
      { label: 'Portal Komdigi RI', href: 'https://www.komdigi.go.id' },
    ],
  },
  {
    id: 'kdrt',
    title: 'Kekerasan Dalam Rumah Tangga (KDRT)',
    subtitle: 'Prioritas keselamatan, layanan pendampingan darurat, visum medis, dan akses perlindungan hukum.',
    icon: <HeartHandshake className="w-5 h-5" />,
    warning: 'Keselamatan fisik Anda dan anak adalah prioritas utama. Jika sedang berada dalam bahaya segera, menjauhlah ke tempat aman dan hubungi 112 atau orang terpercaya.',
    steps: [
      {
        title: '1. Segera cari tempat aman dan hubungi layanan darurat',
        detail: 'Hubungi kepolisian terdekat (110/112), keluarga tepercaya, atau layanan pengaduan resmi SAPA 129 KemenPPPA (telepon 129 / WhatsApp 08111-129-129).',
      },
      {
        title: '2. Lakukan pemeriksaan medis dan visum et repertum',
        detail: 'Segera datangi rumah sakit atau puskesmas untuk mendapatkan perawatan dan dokumentasi medis resmi atas luka fisik maupun dampak psikis.',
      },
      {
        title: '3. Simpan bukti secara aman',
        detail: 'Dokumentasikan luka, kerusakan barang, pesan ancaman, dan catatan tanggal kejadian di tempat yang aman atau titipkan salinannya kepada orang tepercaya.',
      },
      {
        title: '4. Hubungi pendamping atau lembaga bantuan hukum',
        detail: 'Anda dapat meminta pendampingan psikologis dan hukum dari UPTD PPA daerah, Komnas Perempuan, atau LBH/OBH terakreditasi.',
      },
      {
        title: '5. Ajukan laporan dan perlindungan bila diperlukan',
        detail: 'Laporan dapat diajukan ke Unit Pelayanan Perempuan dan Anak (PPA) di Polres/Polda. Korban juga berhak meminta perlindungan hukum sesuai UU PKDRT.',
      },
    ],
    donts: [
      'Menyimpan bukti hanya di perangkat yang mudah diakses dan dihapus oleh pelaku.',
      'Menunda pemeriksaan medis saat terdapat luka atau trauma serius.',
      'Merasa harus menghadapi situasi kekerasan seorang diri tanpa dukungan pihak tepercaya.',
    ],
    links: [
      { label: 'Cek Kelayakan Bantuan Hukum Gratis', page: 'bantuan-hukum' },
      { label: 'Buka Direktori Lembaga Resmi', page: 'direktori-resmi' },
      { label: 'Layanan KemenPPPA (SAPA 129)', href: 'https://www.kemenpppa.go.id' },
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
            Panduan langkah demi langkah untuk 6 situasi darurat hukum yang paling sering terjadi di Indonesia agar Anda tidak salah langkah saat mengambil keputusan awal.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CRISIS_GUIDES.map((guide) => {
            const active = guide.id === activeId;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveId(guide.id)}
                className={`inline-flex items-center gap-2.5 px-4 py-3.5 rounded-xl font-semibold text-sm border text-left transition-all ${
                  active
                    ? 'bg-[#071936] text-white border-[#071936] shadow-sm'
                    : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
                }`}
              >
                <span className={`shrink-0 ${active ? 'text-[#C9A15A]' : 'text-slate-500'}`}>
                  {guide.icon}
                </span>
                <span className="leading-snug">{guide.title}</span>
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
