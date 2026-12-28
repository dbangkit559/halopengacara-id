import { Specialization } from '../types';

export interface LegalQuizQuestion {
  id: string;
  category: Specialization;
  statement: string;
  isFact: boolean;
  explanation: string;
  legalBasis: string;
  sourceUrl: string;
  tip: string;
}

/**
 * Bank soal Kuis Literasi Hukum: Mitos vs Fakta Hukum Indonesia.
 * Disusun berdasarkan peraturan perundang-undangan Indonesia untuk tujuan edukasi,
 * bukan nasihat hukum.
 */
export const LEGAL_QUIZ_QUESTIONS: LegalQuizQuestion[] = [
  {
    id: 'q-utang-penjara',
    category: Specialization.CIVIL,
    statement: 'Orang yang gagal membayar utang pinjaman atau kewajiban kontrak otomatis bisa langsung dipenjara.',
    isFact: false,
    explanation:
      'Gagal bayar utang pada prinsipnya adalah sengketa perdata (wanprestasi), bukan tindak pidana. Seseorang tidak dapat dipidana hanya karena ketidakmampuan memenuhi kewajiban perjanjian utang, kecuali sejak awal terbukti ada rangkaian kebohongan atau tipu muslihat (penipuan).',
    legalBasis: 'Pasal 19 ayat (2) UU No. 39 Tahun 1999 tentang HAM & KUHPerdata (Pasal 1243)',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Jika mengalami sengketa utang piutang, tempuh jalur penagihan tertulis (somasi), mediasi, atau gugatan perdata/gugatan sederhana.',
  },
  {
    id: 'q-bukti-wa',
    category: Specialization.GENERAL,
    statement: 'Tangkapan layar (screenshot) percakapan WhatsApp atau email dapat diajukan sebagai alat bukti sah di pengadilan Indonesia.',
    isFact: true,
    explanation:
      'Informasi Elektronik dan/atau Dokumen Elektronik serta hasil cetaknya merupakan alat bukti hukum yang sah menurut UU ITE, sepanjang keutuhan, keaslian, dan aksesibilitasnya dapat dipertanggungjawabkan (tidak direkayasa).',
    legalBasis: 'Pasal 5 ayat (1) dan (2) UU ITE (UU No. 11 Tahun 2008 beserta perubahannya)',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Simpan pesan asli di perangkat (jangan dihapus) dan ekspor riwayat chat bila diperlukan pemeriksaan forensik digital.',
  },
  {
    id: 'q-resign-pesangon',
    category: Specialization.LABOR,
    statement: 'Pekerja yang menandatangani surat pengunduran diri (resign) atas kemauan sendiri tetap berhak menerima uang pesangon PHK penuh.',
    isFact: false,
    explanation:
      'Pekerja yang mengundurkan diri atas kemauan sendiri berhak atas Uang Penggantian Hak dan Uang Pisah yang besarannya diatur dalam perjanjian kerja, peraturan perusahaan, atau PKB, bukan uang pesangon PHK dari perusahaan.',
    legalBasis: 'Pasal 50 PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja, dan PHK',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Jangan menandatangani surat pengunduran diri jika sebenarnya Anda diberhentikan sepihak oleh perusahaan.',
  },
  {
    id: 'q-cerai-meterai',
    category: Specialization.FAMILY,
    statement: 'Surat pernyataan cerai yang ditandatangani bermeterai oleh suami dan istri di luar pengadilan sudah sah memutus perkawinan secara hukum.',
    isFact: false,
    explanation:
      'Di Indonesia, perceraian hanya dapat dilakukan di depan sidang pengadilan (Pengadilan Agama atau Pengadilan Negeri) setelah pengadilan berusaha dan tidak berhasil mendamaikan kedua belah pihak. Surat cerai di bawah tangan tidak memutus ikatan perkawinan di mata negara.',
    legalBasis: 'Pasal 39 ayat (1) UU No. 1 Tahun 1974 tentang Perkawinan',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Pastikan status perkawinan dan perceraian tercatat resmi melalui putusan pengadilan dan akta cerai.',
  },
  {
    id: 'q-klausula-baku-toko',
    category: Specialization.CIVIL,
    statement: 'Tulisan "Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan" otomatis membebaskan penjual dari tanggung jawab bila barang cacat.',
    isFact: false,
    explanation:
      'UU Perlindungan Konsumen melarang pelaku usaha mencantumkan klausula baku yang menyatakan pengalihan tanggung jawab atau penolakan pengembalian barang/uang secara sepihak yang merugikan konsumen. Klausula baku semacam itu batal demi hukum.',
    legalBasis: 'Pasal 18 ayat (1) dan (3) UU No. 8 Tahun 1999 tentang Perlindungan Konsumen',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Simpan bukti pembelian dan foto/video saat membuka kemasan (unboxing) bila barang rusak sejak awal.',
  },
  {
    id: 'q-hak-cipta-otomatis',
    category: Specialization.INTELLECTUAL_PROPERTY,
    statement: 'Karya tulis, foto, lagu, atau program komputer baru mendapatkan perlindungan Hak Cipta setelah didaftarkan ke DJKI.',
    isFact: false,
    explanation:
      'Hak Cipta bersifat deklaratif, artinya perlindungan timbul secara otomatis sejak suatu ciptaan diwujudkan dalam bentuk nyata. Namun, pencatatan ciptaan di DJKI tetap sangat dianjurkan sebagai surat bukti awal apabila terjadi sengketa.',
    legalBasis: 'Pasal 1 angka 1 & Pasal 40 UU No. 28 Tahun 2014 tentang Hak Cipta',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Berbeda dengan Hak Cipta, perlindungan Merek Dagang baru timbul setelah didaftarkan (first to file) sesuai UU Merek.',
  },
  {
    id: 'q-beli-tanah-kuitansi',
    category: Specialization.PROPERTY,
    statement: 'Membeli tanah cukup dengan kuitansi bermeterai dan memegang fotokopi sertifikat sudah membuat hak milik berpindah sah secara hukum.',
    isFact: false,
    explanation:
      'Peralihan hak atas tanah melalui jual beli wajib dibuktikan dengan Akta Jual Beli (AJB) yang dibuat di hadapan Pejabat Pembuat Akta Tanah (PPAT) setelah pengecekan sertifikat di Kantor Pertanahan (BPN), lalu didaftarkan balik nama.',
    legalBasis: 'Pasal 37 PP No. 24 Tahun 1997 tentang Pendaftaran Tanah & UUPA',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Selalu cek keaslian sertifikat ke BPN melalui PPAT sebelum menyerahkan uang pelunasan.',
  },
  {
    id: 'q-ne-bis-in-idem',
    category: Specialization.CRIMINAL,
    statement: 'Seseorang tidak boleh dituntut atau diadili untuk kedua kalinya atas perbuatan yang sama yang sudah diputus berkekuatan hukum tetap.',
    isFact: true,
    explanation:
      'Ini adalah asas Ne Bis In Idem yang melindungi kepastian hukum warga negara agar tidak diadili berulang kali atas perkara yang sama setelah putusan sebelumnya berkekuatan hukum tetap (inkracht).',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023 tentang KUHP Nasional',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Putusan yang sudah berkekuatan hukum tetap hanya dapat diuji kembali melalui upaya hukum luar biasa (Peninjauan Kembali) dengan syarat ketat.',
  },
  {
    id: 'q-satu-saksi',
    category: Specialization.CRIMINAL,
    statement: 'Dalam persidangan pidana, keterangan satu orang saksi saja sudah cukup untuk membuktikan terdakwa bersalah.',
    isFact: false,
    explanation:
      'KUHAP menganut asas "Unus testis nullus testis" (satu saksi bukanlah saksi). Keterangan seorang saksi saja tidak cukup untuk membuktikan bahwa terdakwa bersalah terhadap perbuatan yang didakwakan kepadanya, kecuali disertai suatu alat bukti sah lainnya.',
    legalBasis: 'Pasal 185 ayat (2) dan (3) UU No. 8 Tahun 1981 (KUHAP)',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Pembuktian pidana minimal memerlukan dua alat bukti yang sah dan keyakinan hakim.',
  },
  {
    id: 'q-upah-minimum',
    category: Specialization.LABOR,
    statement: 'Pengusaha boleh membayar upah di bawah Upah Minimum (UMP/UMK) selama pekerja menandatangani surat persetujuan.',
    isFact: false,
    explanation:
      'Pengusaha dilarang membayar upah lebih rendah dari upah minimum yang berlaku; kesepakatan yang lebih rendah dari ketentuan normatif undang-undang dapat batal demi hukum. Pengecualian khusus hanya berlaku bagi usaha mikro dan kecil dengan ketentuan tersendiri dalam PP Pengupahan.',
    legalBasis: 'UU Ketenagakerjaan (beserta perubahannya di UU Cipta Kerja) & PP Pengupahan',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Periksa besaran UMP/UMK resmi tahun berjalan yang ditetapkan gubernur di daerah Anda.',
  },
  {
    id: 'q-bantuan-hukum-gratis',
    category: Specialization.GENERAL,
    statement: 'Warga negara yang tidak mampu berhak memperoleh layanan bantuan hukum secara cuma-cuma (gratis) dalam perkara hukum.',
    isFact: true,
    explanation:
      'Negara menjamin hak konstitusional warga tidak mampu untuk mendapat akses keadilan melalui Organisasi Bantuan Hukum (OBH) terakreditasi oleh Kementerian Hukum serta Pos Bantuan Hukum (Posbakum) di pengadilan.',
    legalBasis: 'UU No. 16 Tahun 2011 tentang Bantuan Hukum',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Siapkan Surat Keterangan Tidak Mampu (SKTM) atau dokumen kepesertaan bantuan sosial saat mengajukan ke OBH/Posbakum.',
  },
  {
    id: 'q-bjr-direksi',
    category: Specialization.CORPORATE,
    statement: 'Jika keputusan bisnis PT yang diambil secara wajar dan beritikad baik ternyata merugi, direksi otomatis wajib mengganti dengan harta pribadi.',
    isFact: false,
    explanation:
      'UU Perseroan Terbatas mengakui doktrin Business Judgment Rule: direksi tidak dapat dipertanggungjawabkan secara pribadi atas kerugian perseroan apabila membuktikan kerugian bukan karena kesalahan/kelalaian, dilakukan dengan itikad baik dan kehati-hatian, tanpa benturan kepentingan, serta telah mengambil tindakan pencegahan.',
    legalBasis: 'Pasal 97 ayat (5) UU No. 40 Tahun 2007 tentang Perseroan Terbatas',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Dokumentasikan risalah rapat, kajian kelayakan, dan catatan keputusan bisnis direksi dengan rapi.',
  },
  {
    id: 'q-warisan-harta-bersama',
    category: Specialization.FAMILY,
    statement: 'Harta warisan atau hadiah pribadi yang diterima salah satu pasangan selama pernikahan otomatis menjadi harta bersama (gono-gini).',
    isFact: false,
    explanation:
      'Berdasarkan UU Perkawinan, harta benda yang diperoleh masing-masing sebagai hadiah atau warisan tetap menjadi harta bawaan dan berada di bawah penguasaan masing-masing, sepanjang para pihak tidak menentukan lain dalam perjanjian perkawinan.',
    legalBasis: 'Pasal 35 ayat (2) UU No. 1 Tahun 1974 tentang Perkawinan',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Pisahkan bukti asal-usul aset warisan atau hibah agar tidak tercampur dengan aset hasil pembelian bersama selama menikah.',
  },
  {
    id: 'q-ite-delik-aduan',
    category: Specialization.CRIMINAL,
    statement: 'Penyerangan kehormatan atau nama baik melalui media sosial menurut UU ITE terbaru merupakan delik aduan, bukan delik biasa.',
    isFact: true,
    explanation:
      'Pencemaran nama baik melalui sistem elektronik merupakan delik aduan absolut: hanya dapat diproses oleh aparat penegak hukum apabila ada pengaduan resmi dari korban yang bersangkutan langsung.',
    legalBasis: 'Pasal 27A jo. Pasal 45 UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Berbeda dari kritikan atau penyampaian pendapat untuk kepentingan umum yang dilindungi pengecualian undang-undang.',
  },
  {
    id: 'q-praduga-tak-bersalah',
    category: Specialization.CRIMINAL,
    statement: 'Seseorang yang sudah ditetapkan sebagai tersangka otomatis dianggap bersalah di mata hukum sebelum adanya putusan pengadilan.',
    isFact: false,
    explanation:
      'Indonesia menjunjung tinggi asas Praduga Tak Bersalah (Presumption of Innocence): setiap orang yang disangka, ditangkap, ditahan, dituntut, atau dihadapkan di depan pengadilan wajib dianggap tidak bersalah sebelum ada putusan pengadilan yang menyatakan kesalahannya dan telah memperoleh kekuatan hukum tetap.',
    legalBasis: 'Pasal 8 ayat (1) UU No. 48 Tahun 2009 tentang Kekuasaan Kehakiman & KUHAP',
    sourceUrl: 'https://peraturan.go.id',
    tip: 'Tersangka tetap memiliki hak atas pendampingan penasihat hukum dan perlakuan yang adil selama proses pemeriksaan.',
  },
];

export default LEGAL_QUIZ_QUESTIONS;
