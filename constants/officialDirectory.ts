export type DirectoryCategory =
  | 'Bantuan Hukum & Pengaduan'
  | 'Keuangan & Konsumen'
  | 'Ketenagakerjaan'
  | 'Pertanahan, HKI & Bisnis'
  | 'Portal Peraturan & Putusan';

export interface OfficialDirectoryEntry {
  id: string;
  name: string;
  category: DirectoryCategory;
  description: string;
  whenToUse: string;
  url: string;
  urlLabel: string;
}

export const DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  'Bantuan Hukum & Pengaduan',
  'Keuangan & Konsumen',
  'Ketenagakerjaan',
  'Pertanahan, HKI & Bisnis',
  'Portal Peraturan & Putusan',
];

export const OFFICIAL_DIRECTORY_ENTRIES: OfficialDirectoryEntry[] = [
  {
    id: 'bphn',
    name: 'BPHN (Badan Pembinaan Hukum Nasional)',
    category: 'Bantuan Hukum & Pengaduan',
    description: 'Portal resmi informasi bantuan hukum dan daftar Organisasi Bantuan Hukum (OBH/LBH) terakreditasi pemerintah.',
    whenToUse: 'Saat membutuhkan bantuan hukum gratis bagi masyarakat tidak mampu sesuai UU Bantuan Hukum.',
    url: 'https://www.bphn.go.id/',
    urlLabel: 'bphn.go.id',
  },
  {
    id: 'ombudsman',
    name: 'Ombudsman Republik Indonesia',
    category: 'Bantuan Hukum & Pengaduan',
    description: 'Lembaga negara pengawas penyelenggaraan pelayanan publik oleh instansi pemerintah.',
    whenToUse: 'Saat mengalami dugaan maladministrasi, penundaan berlarut, atau penyalahgunaan wewenang layanan publik.',
    url: 'https://www.ombudsman.go.id/',
    urlLabel: 'ombudsman.go.id',
  },
  {
    id: 'komnasham',
    name: 'Komnas HAM',
    category: 'Bantuan Hukum & Pengaduan',
    description: 'Lembaga mandiri untuk pengkajian, penelitian, penyuluhan, pemantauan, dan mediasi hak asasi manusia.',
    whenToUse: 'Saat ingin menyampaikan pengaduan dugaan pelanggaran hak asasi manusia.',
    url: 'https://www.komnasham.go.id/',
    urlLabel: 'komnasham.go.id',
  },
  {
    id: 'cekrekening',
    name: 'CekRekening.id (Komdigi)',
    category: 'Keuangan & Konsumen',
    description: 'Layanan resmi pemerintah untuk memeriksa dan melaporkan nomor rekening yang diduga terkait tindak pidana.',
    whenToUse: 'Sebelum bertransaksi online atau setelah menjadi korban penipuan transfer.',
    url: 'https://cekrekening.id/',
    urlLabel: 'cekrekening.id',
  },
  {
    id: 'ojk',
    name: 'Otoritas Jasa Keuangan (OJK)',
    category: 'Keuangan & Konsumen',
    description: 'Regulator dan pengawas sektor perbankan, pasar modal, asuransi, pembiayaan (leasing), dan fintech/pinjol.',
    whenToUse: 'Saat mengalami sengketa layanan keuangan, penagihan tidak etis, atau indikasi investasi/pinjol ilegal.',
    url: 'https://www.ojk.go.id/',
    urlLabel: 'ojk.go.id',
  },
  {
    id: 'ylki',
    name: 'YLKI (Yayasan Lembaga Konsumen Indonesia)',
    category: 'Keuangan & Konsumen',
    description: 'Lembaga swadaya masyarakat yang fokus pada advokasi dan perlindungan hak konsumen di Indonesia.',
    whenToUse: 'Saat menghadapi sengketa produk/jasa yang merugikan konsumen.',
    url: 'https://ylki.or.id/',
    urlLabel: 'ylki.or.id',
  },
  {
    id: 'kemnaker',
    name: 'Kementerian Ketenagakerjaan RI',
    category: 'Ketenagakerjaan',
    description: 'Portal resmi regulasi, layanan hubungan industrial, dan informasi ketenagakerjaan nasional.',
    whenToUse: 'Saat mencari informasi resmi hak pekerja, mediasi perselisihan di Disnaker, atau aturan PHK.',
    url: 'https://kemnaker.go.id/',
    urlLabel: 'kemnaker.go.id',
  },
  {
    id: 'bpjstk',
    name: 'BPJS Ketenagakerjaan',
    category: 'Ketenagakerjaan',
    description: 'Penyelenggara jaminan sosial tenaga kerja: JHT, JKP, JKK, JKM, dan JP.',
    whenToUse: 'Saat mengecek saldo, kepesertaan, atau prosedur klaim JHT/JKP setelah selesai bekerja atau PHK.',
    url: 'https://www.bpjsketenagakerjaan.go.id/',
    urlLabel: 'bpjsketenagakerjaan.go.id',
  },
  {
    id: 'atrbpn',
    name: 'Kementerian ATR/BPN',
    category: 'Pertanahan, HKI & Bisnis',
    description: 'Instansi resmi layanan pertanahan, pendaftaran tanah, sertifikat, dan tata ruang.',
    whenToUse: 'Saat ingin memverifikasi informasi sertifikat tanah, balik nama, atau layanan pertanahan resmi.',
    url: 'https://www.atrbpn.go.id/',
    urlLabel: 'atrbpn.go.id',
  },
  {
    id: 'djki',
    name: 'DJKI (Direktorat Jenderal Kekayaan Intelektual)',
    category: 'Pertanahan, HKI & Bisnis',
    description: 'Portal resmi pendaftaran dan penelusuran merek, hak cipta, paten, serta desain industri.',
    whenToUse: 'Saat ingin mengecek ketersediaan merek dagang atau mendaftarkan/mencatat karya.',
    url: 'https://www.dgip.go.id/',
    urlLabel: 'dgip.go.id',
  },
  {
    id: 'oss',
    name: 'OSS (Online Single Submission)',
    category: 'Pertanahan, HKI & Bisnis',
    description: 'Sistem perizinan berusaha terintegrasi secara elektronik berbasis risiko.',
    whenToUse: 'Saat pelaku usaha (UMKM hingga korporasi) ingin mengurus NIB dan perizinan usaha.',
    url: 'https://oss.go.id/',
    urlLabel: 'oss.go.id',
  },
  {
    id: 'djp',
    name: 'Direktorat Jenderal Pajak (DJP)',
    category: 'Pertanahan, HKI & Bisnis',
    description: 'Portal resmi layanan NPWP/NIK, pelaporan SPT Tahunan, dan informasi perpajakan Indonesia.',
    whenToUse: 'Saat membutuhkan panduan resmi kewajiban pajak orang pribadi, UMKM, atau badan.',
    url: 'https://www.pajak.go.id/',
    urlLabel: 'pajak.go.id',
  },
  {
    id: 'jdih-bpk',
    name: 'JDIH BPK RI',
    category: 'Portal Peraturan & Putusan',
    description: 'Database peraturan perundang-undangan Indonesia (UU, PP, Perpres, Perda) yang lengkap dan terbuka.',
    whenToUse: 'Saat ingin membaca teks autentik peraturan perundang-undangan dan mengecek status keberlakuannya.',
    url: 'https://peraturan.bpk.go.id/',
    urlLabel: 'peraturan.bpk.go.id',
  },
  {
    id: 'mkri',
    name: 'Mahkamah Konstitusi RI (MKRI)',
    category: 'Portal Peraturan & Putusan',
    description: 'Portal resmi naskah UUD 1945, informasi sidang, dan arsip putusan pengujian undang-undang.',
    whenToUse: 'Saat ingin mengecek putusan uji materiil undang-undang terhadap UUD 1945.',
    url: 'https://www.mkri.id/',
    urlLabel: 'mkri.id',
  },
  {
    id: 'ma-putusan',
    name: 'Direktori Putusan Mahkamah Agung RI',
    category: 'Portal Peraturan & Putusan',
    description: 'Arsip terbuka putusan pengadilan dari berbagai tingkat dan lingkungan peradilan di Indonesia.',
    whenToUse: 'Saat melakukan riset yurisprudensi atau mencari putusan pengadilan terkait perkara serupa.',
    url: 'https://putusan3.mahkamahagung.go.id/',
    urlLabel: 'putusan3.mahkamahagung.go.id',
  },
];
