export interface KlinikEntry {
  id: string;
  category:
    | 'Pidana'
    | 'Perdata'
    | 'Hukum Keluarga'
    | 'Bisnis & Korporasi'
    | 'Ketenagakerjaan'
    | 'Properti'
    | 'Hak Kekayaan Intelektual'
    | 'Hukum Pajak';
  question: string;
  summary: string;
  answer: string[];
  basis: string[];
  tags: string[];
}

export const KLINIK_CATEGORIES: KlinikEntry['category'][] = [
  'Pidana',
  'Perdata',
  'Hukum Keluarga',
  'Bisnis & Korporasi',
  'Ketenagakerjaan',
  'Properti',
  'Hak Kekayaan Intelektual',
  'Hukum Pajak',
];

export const KLINIK_ENTRIES: KlinikEntry[] = [
  // --- PIDANA ---
  {
    id: 'kh-pidana-1',
    category: 'Pidana',
    question: 'Apakah orang yang tidak membayar utang bisa dipenjara atau dilaporkan pidana?',
    summary: 'Pada prinsipnya, gagal bayar utang adalah ranah hukum perdata (wanprestasi), bukan pidana.',
    answer: [
      'Menurut Pasal 19 ayat (2) UU HAM (UU No. 39 Tahun 1999), tidak seorang pun atas putusan pengadilan boleh dipidana penjara atau kurungan berdasarkan atas alasan ketidakmampuan untuk memenuhi suatu kewajiban dalam perjanjian utang piutang.',
      'Kreditur dapat menempuh jalur perdata melalui gugatan wanprestasi ke Pengadilan Negeri (atau gugatan sederhana untuk nilai tertentu sesuai Perma 2/2015 jo. Perma 4/2019).',
      'Perkara utang piutang baru dapat masuk ranah pidana apabila sejak awal terdapat unsur tipu muslihat, kebohongan, atau penggelapan yang memenuhi unsur penipuan atau penggelapan.',
    ],
    basis: [
      'Pasal 19 ayat (2) UU No. 39 Tahun 1999 tentang Hak Asasi Manusia',
      'Pasal 1243 KUHPerdata tentang Wanprestasi',
      'Perma No. 2 Tahun 2015 jo. Perma No. 4 Tahun 2019 tentang Gugatan Sederhana',
    ],
    tags: ['utang piutang', 'wanprestasi', 'penipuan', 'pidana'],
  },
  {
    id: 'kh-pidana-2',
    category: 'Pidana',
    question: 'Bagaimana langkah hukum jika menjadi korban penipuan online?',
    summary: 'Kumpulkan bukti digital lengkap, laporkan ke kepolisian, dan ajukan pemblokiran rekening terkait.',
    answer: [
      'Segera simpan seluruh bukti transaksi dan komunikasi: tangkapan layar percakapan, nomor rekening pelaku, bukti transfer, tautan akun/website, dan kronologi singkat kejadian.',
      'Laporkan ke kantor polisi terdekat (Polsek/Polres/Polda) atau melalui layanan resmi kepolisian untuk mendapatkan Surat Tanda Bukti Laporan (STBL).',
      'Gunakan STBL untuk mengajukan permintaan pemblokiran rekening pelaku ke bank terkait serta melaporkan konten/rekening penipuan melalui kanal resmi pemerintah (seperti cekrekening.id atau Indonesia Anti-Scam Centre).',
    ],
    basis: [
      'UU No. 11 Tahun 2008 tentang ITE sebagaimana diubah terakhir dengan UU No. 1 Tahun 2024',
      'KUHAP tentang Tata Cara Pelaporan Tindak Pidana',
    ],
    tags: ['penipuan online', 'bukti digital', 'lapor polisi'],
  },

  // --- PERDATA ---
  {
    id: 'kh-perdata-1',
    category: 'Perdata',
    question: 'Apakah perjanjian lisan tanpa meterai sah secara hukum di Indonesia?',
    summary: 'Ya, perjanjian lisan tetap sah apabila memenuhi syarat sahnya perjanjian dalam Pasal 1320 KUHPerdata.',
    answer: [
      'Dalam hukum perdata Indonesia, perjanjian tidak wajib selalu tertulis atau bermeterai agar sah. Syarat sahnya perjanjian menurut Pasal 1320 KUHPerdata adalah: sepakat, cakap hukum, suatu hal tertentu, dan sebab yang halal.',
      'Meterai bukanlah syarat sah perjanjian, melainkan kewajiban bea (pajak) atas dokumen agar dapat digunakan sebagai alat bukti tertulis di pengadilan sesuai UU Bea Meterai.',
      'Meski sah, perjanjian lisan jauh lebih sulit dibuktikan bila terjadi sengketa. Karena itu, sangat disarankan menuangkan kesepakatan penting dalam bentuk tertulis beserta saksi atau bukti korespondensi.',
    ],
    basis: [
      'Pasal 1320 KUHPerdata tentang Syarat Sah Perjanjian',
      'UU No. 10 Tahun 2020 tentang Bea Meterai',
    ],
    tags: ['perjanjian lisan', 'meterai', 'pasal 1320'],
  },
  {
    id: 'kh-perdata-2',
    category: 'Perdata',
    question: 'Kapan suatu pihak disebut wanprestasi dan apa fungsinya somasi?',
    summary: 'Wanprestasi adalah cidera janji dalam kontrak; somasi berfungsi sebagai teguran resmi sebelum menggugat.',
    answer: [
      'Wanprestasi terjadi ketika salah satu pihak tidak memenuhi kewajibannya sama sekali, memenuhi tetapi terlambat, memenuhi tetapi tidak sesuai perjanjian, atau melakukan sesuatu yang dilarang perjanjian.',
      'Sebelum mengajukan gugatan wanprestasi ke pengadilan, kreditur biasanya mengirimkan somasi (surat teguran resmi) agar debitur diberi kesempatan memenuhi kewajibannya dalam batas waktu tertentu.',
      'Somasi menjadi bukti kuat di pengadilan bahwa pihak yang dirugikan telah beritikad baik menagih pemenuhan prestasi.',
    ],
    basis: [
      'Pasal 1238 KUHPerdata tentang Somasi / Pernyataan Lalai',
      'Pasal 1243 KUHPerdata tentang Ganti Rugi Wanprestasi',
    ],
    tags: ['wanprestasi', 'somasi', 'gugatan perdata'],
  },

  // --- HUKUM KELUARGA ---
  {
    id: 'kh-keluarga-1',
    category: 'Hukum Keluarga',
    question: 'Apakah anak luar kawin memiliki hak perdata terhadap ayah biologisnya?',
    summary: 'Anak luar kawin memiliki hubungan perdata dengan ibunya dan dapat memiliki hubungan perdata dengan ayahnya jika dibuktikan secara ilmu pengetahuan/hukum.',
    answer: [
      'Pasal 43 ayat (1) UU Perkawinan yang telah ditafsirkan melalui Putusan MK No. 46/PUU-VIII/2010 menyatakan bahwa anak yang dilahirkan di luar perkawinan mempunyai hubungan perdata dengan ibunya dan keluarga ibunya, serta dengan laki-laki sebagai ayahnya yang dapat dibuktikan berdasarkan ilmu pengetahuan dan teknologi dan/atau alat bukti lain menurut hukum.',
      'Dengan pembuktian yang sah (misalnya melalui penetapan pengadilan dan tes DNA bila disengketakan), ayah biologis memiliki kewajiban hukum termasuk nafkah dan pemeliharaan anak.',
    ],
    basis: [
      'Pasal 43 ayat (1) UU No. 1 Tahun 1974 tentang Perkawinan',
      'Putusan Mahkamah Konstitusi No. 46/PUU-VIII/2010',
    ],
    tags: ['anak luar kawin', 'hak anak', 'putusan MK'],
  },
  {
    id: 'kh-keluarga-2',
    category: 'Hukum Keluarga',
    question: 'Bagaimana pembagian harta bersama (gono-gini) saat terjadi perceraian?',
    summary: 'Harta yang diperoleh selama perkawinan umumnya dibagi dua (50:50), kecuali diperjanjikan lain.',
    answer: [
      'Harta bersama adalah harta benda yang diperoleh selama masa perkawinan. Sebaliknya, harta bawaan sebelum menikah serta hadiah atau warisan masing-masing pihak tetap menjadi milik pribadi.',
      'Apabila terjadi perceraian, pembagian harta bersama dilakukan berdasarkan kesepakatan bersama atau putusan pengadilan, yang umumnya dibagi sama rata masing-masing setengah bagian.',
      'Pasangan yang membuat perjanjian perkawinan (prenuptial atau postnuptial agreement) dapat mengatur pemisahan harta sesuai kesepakatan tersebut.',
    ],
    basis: [
      'Pasal 35 sampai Pasal 37 UU No. 1 Tahun 1974 tentang Perkawinan',
      'Pasal 97 Kompilasi Hukum Islam (Inpres No. 1 Tahun 1991)',
    ],
    tags: ['harta gono-gini', 'perceraian', 'perjanjian kawin'],
  },

  // --- BISNIS & KORPORASI ---
  {
    id: 'kh-bisnis-1',
    category: 'Bisnis & Korporasi',
    question: 'Apa perbedaan utama antara PT Perorangan dan PT Biasa (Persekutuan Modal)?',
    summary: 'PT Perorangan hanya bisa didirikan 1 orang untuk skala UMK, sedangkan PT Biasa minimal 2 pendiri.',
    answer: [
      'Berdasarkan UU Cipta Kerja, PT Perorangan dapat didirikan oleh 1 (satu) orang warga negara Indonesia dengan kriteria usaha mikro dan kecil (UMK) tanpa wajib akta notaris di awal pendirian.',
      'PT Biasa (persekutuan modal) minimal didirikan oleh 2 orang dengan akta notaris dan anggaran dasar lengkap, serta tidak dibatasi skala usahanya.',
      'Keduanya sama-sama berbadan hukum sehingga memberikan pemisahan tanggung jawab antara harta pribadi dan harta perusahaan.',
    ],
    basis: [
      'UU No. 40 Tahun 2007 tentang Perseroan Terbatas',
      'UU No. 6 Tahun 2023 tentang Penetapan Perppu Cipta Kerja',
      'PP No. 8 Tahun 2021 tentang Modal Dasar Perseroan',
    ],
    tags: ['PT perorangan', 'UMKM', 'badan hukum'],
  },

  // --- KETENAGAKERJAAN ---
  {
    id: 'kh-naker-1',
    category: 'Ketenagakerjaan',
    question: 'Apakah karyawan yang mengundurkan diri (resign) berhak mendapat uang pesangon?',
    summary: 'Tidak berhak atas UP dan UPMK, tetapi tetap berhak atas UPH dan Uang Pisah sesuai PK/PP/PKB.',
    answer: [
      'Berdasarkan Pasal 50 PP No. 35 Tahun 2021, pekerja yang mengundurkan diri atas kemauan sendiri tidak berhak memperoleh Uang Pesangon (UP) maupun Uang Penghargaan Masa Kerja (UPMK).',
      'Namun, pekerja tetap berhak atas Uang Penggantian Hak (UPH) seperti sisa cuti tahunan yang belum diambil dan belum gugur, serta Uang Pisah yang besarannya dan pelaksanaannya diatur dalam Perjanjian Kerja (PK), Peraturan Perusahaan (PP), atau Perjanjian Kerja Bersama (PKB).',
      'Syarat pengunduran diri yang baik meliputi pengajuan tertulis paling lambat 30 hari sebelum tanggal mulai pengunduran diri.',
    ],
    basis: [
      'Pasal 36 huruf i dan Pasal 50 PP No. 35 Tahun 2021',
      'UU No. 6 Tahun 2023 tentang Cipta Kerja',
    ],
    tags: ['resign', 'pesangon', 'uang pisah'],
  },
  {
    id: 'kh-naker-2',
    category: 'Ketenagakerjaan',
    question: 'Berapa lama batas maksimal masa kontrak PKWT menurut aturan terbaru?',
    summary: 'Maksimal 5 tahun termasuk perpanjangannya.',
    answer: [
      'Menurut PP No. 35 Tahun 2021, Perjanjian Kerja Waktu Tertentu (PKWT) berdasarkan jangka waktu dapat dibuat untuk paling lama 5 (lima) tahun termasuk perpanjangannya.',
      'Pada saat PKWT berakhir, pengusaha wajib memberikan uang kompensasi kepada pekerja yang telah bekerja paling sedikit 1 bulan secara terus-menerus.',
    ],
    basis: [
      'Pasal 8 dan Pasal 15 PP No. 35 Tahun 2021',
    ],
    tags: ['PKWT', 'kontrak kerja', 'uang kompensasi'],
  },

  // --- PROPERTI ---
  {
    id: 'kh-properti-1',
    category: 'Properti',
    question: 'Apakah jual beli tanah cukup dilakukan di bawah tangan dengan kuitansi bermeterai?',
    summary: 'Tidak cukup untuk balik nama sertifikat; jual beli tanah wajib dilakukan di hadapan PPAT dengan AJB.',
    answer: [
      'Dalam sistem pendaftaran tanah di Indonesia, peralihan hak atas tanah melalui jual beli wajib dibuktikan dengan Akta Jual Beli (AJB) yang dibuat di hadapan Pejabat Pembuat Akta Tanah (PPAT).',
      'Transaksi di bawah tangan hanya menimbulkan ikatan perdata awal, tetapi belum dapat dijadikan dasar langsung untuk balik nama sertifikat di Kantor Pertanahan (BPN).',
      'Sebelum menandatangani AJB, pastikan sertifikat sudah dicek keasliannya di BPN serta pajak terkait (PPh dan BPHTB) sudah dipenuhi.',
    ],
    basis: [
      'PP No. 24 Tahun 1997 tentang Pendaftaran Tanah',
      'UU No. 5 Tahun 1960 tentang UUPA',
    ],
    tags: ['jual beli tanah', 'AJB', 'PPAT', 'sertifikat'],
  },

  // --- HKI ---
  {
    id: 'kh-hki-1',
    category: 'Hak Kekayaan Intelektual',
    question: 'Apakah hak cipta dan merek dagang memiliki mekanisme perlindungan yang sama?',
    summary: 'Berbeda: Hak Cipta dilindungi otomatis sejak diwujudkan, sedangkan Merek wajib didaftarkan (first to file).',
    answer: [
      'Hak Cipta (karya tulis, musik, foto, software) timbul secara otomatis berdasarkan prinsip deklaratif setelah suatu ciptaan diwujudkan dalam bentuk nyata. Pencatatan di DJKI sifatnya menguatkan pembuktian.',
      'Sebaliknya, Merek dagang/jasa menganut prinsip konstitutif (first to file): hak eksklusif atas merek baru lahir setelah merek tersebut didaftarkan dan disetujui oleh DJKI Kementerian Hukum.',
    ],
    basis: [
      'UU No. 28 Tahun 2014 tentang Hak Cipta',
      'UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis',
    ],
    tags: ['hak cipta', 'merek dagang', 'DJKI'],
  },

  // --- HUKUM PAJAK ---
  {
    id: 'kh-pajak-1',
    category: 'Hukum Pajak',
    question: 'Siapa yang wajib memiliki NPWP dan melaporkan SPT Tahunan?',
    summary: 'Wajib Pajak Orang Pribadi yang telah memenuhi syarat subjektif dan objektif (penghasilan di atas PTKP).',
    answer: [
      'Setiap orang pribadi di Indonesia yang telah memenuhi syarat subjektif dan objektif (termasuk memiliki penghasilan di atas Penghasilan Tidak Kena Pajak / PTKP) wajib mendaftarkan diri untuk memperoleh NPWP dan melaporkan SPT Tahunan.',
      'Batas waktu penyampaian SPT Tahunan Orang Pribadi paling lambat 3 bulan setelah akhir tahun pajak (umumnya 31 Maret), dan SPT Tahunan Badan paling lambat 4 bulan setelah akhir tahun pajak (umumnya 30 April).',
    ],
    basis: [
      'UU Ketentuan Umum dan Tata Cara Perpajakan (UU KUP) sebagaimana diubah dengan UU No. 7 Tahun 2021 (UU HPP)',
    ],
    tags: ['NPWP', 'SPT Tahunan', 'PTKP'],
  },
];
