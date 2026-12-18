import { Specialization } from '../types';

export interface GlossaryTerm {
  term: string;
  category: Specialization;
  definition: string;
  example?: string;
}

/**
 * Pustaka Istilah Hukum — istilah dasar yang sering muncul dalam persoalan
 * sehari-hari. Konten edukatif, bukan nasihat hukum.
 */
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Praduga Tak Bersalah',
    category: Specialization.CRIMINAL,
    definition: 'Prinsip bahwa seseorang dianggap tidak bersalah sampai dibuktikan bersalah dalam putusan pengadilan yang berkekuatan hukum tetap.',
    example: 'Tersangka dalam kasus pidana tetap berhak atas pembelaan dan tidak boleh dianggap bersalah sebelum putusan pengadilan.',
  },
  {
    term: 'Kekuatan Hukum Tetap (Inkracht)',
    category: Specialization.CRIMINAL,
    definition: 'Status putusan pengadilan yang sudah tidak dapat lagi diajukan banding, kasasi, atau upaya hukum biasa lainnya.',
  },
  {
    term: 'Wanprestasi',
    category: Specialization.CIVIL,
    definition: 'Keadaan ketika salah satu pihak dalam perjanjian tidak memenuhi kewajibannya sebagaimana yang telah disepakati.',
    example: 'Pembeli tidak membayar cicilan sesuai perjanjian, atau penjual tidak menyerahkan barang yang sudah dibayar.',
  },
  {
    term: 'Gugatan Perdata',
    category: Specialization.CIVIL,
    definition: 'Permohonan kepada pengadilan untuk menyelesaikan sengketa antara dua pihak atau lebih yang menyangkut hak dan kewajiban keperdataan.',
  },
  {
    term: 'Harta Gono-Gini',
    category: Specialization.FAMILY,
    definition: 'Harta yang diperoleh selama perkawinan, yang pada umumnya dibagi secara adil saat terjadi perceraian, kecuali ada perjanjian perkawinan lain.',
  },
  {
    term: 'Hak Asuh Anak',
    category: Specialization.FAMILY,
    definition: 'Hak dan kewajiban orang tua untuk mengasuh, mendidik, dan membesarkan anak setelah perceraian, dengan mengutamakan kepentingan terbaik anak.',
  },
  {
    term: 'Perjanjian Pra-Nikah (Prenuptial Agreement)',
    category: Specialization.FAMILY,
    definition: 'Perjanjian yang dibuat oleh calon suami dan calon istri sebelum perkawinan untuk mengatur pemisahan atau penggabungan harta.',
  },
  {
    term: 'Perseroan Terbatas (PT)',
    category: Specialization.CORPORATE,
    definition: 'Badan hukum yang didirikan berdasarkan perjanjian, melakukan kegiatan usaha dengan modal dasar yang seluruhnya terbagi dalam saham.',
  },
  {
    term: 'NIB (Nomor Induk Berusaha)',
    category: Specialization.CORPORATE,
    definition: 'Nomor identitas pelaku usaha yang diterbitkan melalui sistem OSS (Online Single Submission) sebagai dasar legalitas berusaha.',
  },
  {
    term: 'Due Diligence',
    category: Specialization.CORPORATE,
    definition: 'Pemeriksaan menyeluruh atas aspek hukum, keuangan, dan operasional suatu perusahaan sebelum melakukan transaksi bisnis atau investasi.',
  },
  {
    term: 'PHK (Pemutusan Hubungan Kerja)',
    category: Specialization.LABOR,
    definition: 'Pengakhiran hubungan kerja antara pengusaha dan pekerja karena suatu hal tertentu, yang menimbulkan hak dan kewajiban bagi kedua pihak.',
  },
  {
    term: 'Pesangon',
    category: Specialization.LABOR,
    definition: 'Sejumlah uang yang wajib dibayarkan pengusaha kepada pekerja yang mengalami PHK atau pensiun sesuai ketentuan peraturan perundang-undangan.',
  },
  {
    term: 'Perjanjian Kerja Bersama (PKB)',
    category: Specialization.LABOR,
    definition: 'Perjanjian yang merupakan hasil perundingan antara serikat pekerja dan pengusaha yang mengatur hak dan kewajiban kedua pihak.',
  },
  {
    term: 'Sertifikat Hak Milik (SHM)',
    category: Specialization.PROPERTY,
    definition: 'Sertifikat tanah dengan hak milik, yaitu hak turun-temurun, terkuat, dan terpenuh yang dapat dimiliki atas tanah.',
  },
  {
    term: 'Sertifikat Hak Guna Bangunan (SHGB)',
    category: Specialization.PROPERTY,
    definition: 'Hak untuk mendirikan dan memiliki bangunan di atas tanah yang bukan milik sendiri, dengan jangka waktu tertentu.',
  },
  {
    term: 'Balik Nama',
    category: Specialization.PROPERTY,
    definition: 'Proses peralihan hak atas tanah atau bangunan dari pemilik lama ke pemilik baru dengan mendaftarkannya ke kantor pertanahan.',
  },
  {
    term: 'Merek (Trademark)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Tanda yang dapat ditampilkan secara grafis berupa gambar, nama, kata, huruf, angka, atau kombinasi untuk membedakan barang atau jasa.',
  },
  {
    term: 'Hak Cipta',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Hak eksklusif bagi pencipta atas karya cipta di bidang ilmu pengetahuan, seni, dan sastra yang lahir atau terwujud dalam bentuk nyata.',
  },
  {
    term: 'Pajak Penghasilan (PPh)',
    category: Specialization.TAX,
    definition: 'Pajak yang dikenakan terhadap penghasilan yang diterima atau diperoleh wajib pajak dalam tahun pajak tertentu.',
  },
  {
    term: 'SPT (Surat Pemberitahuan)',
    category: Specialization.TAX,
    definition: 'Formulir yang digunakan wajib pajak untuk melaporkan penghitungan dan pembayaran pajak serta harta dan kewajiban lainnya.',
  },
];

export default GLOSSARY_TERMS;
