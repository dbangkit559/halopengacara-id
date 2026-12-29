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
  // --- TAMBAHAN POPULER ---
  {
    id: 'kh-pidana-3',
    category: 'Pidana',
    question: 'Apa perbedaan delik biasa dan delik aduan dalam hukum pidana?',
    summary: 'Delik biasa dapat diproses tanpa laporan korban, sedangkan delik aduan hanya diproses jika ada pengaduan dari pihak yang berhak.',
    answer: [
      'Pada delik biasa (misalnya pencurian atau pembunuhan), aparat penegak hukum wajib memproses perkara meskipun korban tidak melapor atau mencabut laporan.',
      'Pada delik aduan (misalnya pencemaran nama baik elektronik atau perzinaan), perkara hanya dapat diproses apabila ada pengaduan dari korban atau pihak yang berhak menurut undang-undang, dan pengaduan dapat dicabut dalam batas waktu yang ditentukan hukum.',
    ],
    basis: [
      'UU No. 1 Tahun 2023 tentang KUHP Nasional',
      'UU No. 11 Tahun 2008 jo. UU No. 1 Tahun 2024 tentang ITE',
    ],
    tags: ['delik aduan', 'delik biasa', 'laporan polisi'],
  },
  {
    id: 'kh-pidana-4',
    category: 'Pidana',
    question: 'Apakah seseorang yang ditetapkan sebagai tersangka bisa menggugat penetapannya?',
    summary: 'Ya, keabsahan penetapan tersangka dapat diuji melalui lembaga praperadilan di Pengadilan Negeri.',
    answer: [
      'Berdasarkan Putusan MK No. 21/PUU-XII/2014, penetapan tersangka, penggeledahan, dan penyitaan termasuk objek praperadilan.',
      'Hakim praperadilan akan menilai apakah penyidik telah memenuhi prosedur dan mengantongi minimal dua alat bukti yang sah sesuai KUHAP.',
    ],
    basis: [
      'Pasal 77 huruf a KUHAP',
      'Putusan Mahkamah Konstitusi No. 21/PUU-XII/2014',
    ],
    tags: ['praperadilan', 'tersangka', 'alat bukti'],
  },
  {
    id: 'kh-perdata-3',
    category: 'Perdata',
    question: 'Apa perbedaan wanprestasi dan perbuatan melawan hukum (PMH)?',
    summary: 'Wanprestasi timbul dari pelanggaran perjanjian/kontrak, sedangkan PMH timbul dari pelanggaran hukum tanpa perlu ada kontrak sebelumnya.',
    answer: [
      'Wanprestasi terjadi apabila ada hubungan kontraktual dan salah satu pihak tidak memenuhi kewajiban yang telah disepakati (Pasal 1243 KUHPerdata).',
      'Perbuatan Melawan Hukum (PMH) diatur dalam Pasal 1365 KUHPerdata dan tidak mensyaratkan adanya perjanjian; cukup ada perbuatan yang melanggar hukum, kesalahan, kerugian, dan hubungan sebab akibat.',
    ],
    basis: [
      'Pasal 1243 KUHPerdata (Wanprestasi)',
      'Pasal 1365 KUHPerdata (Perbuatan Melawan Hukum)',
    ],
    tags: ['wanprestasi', 'PMH', 'gugatan perdata'],
  },
  {
    id: 'kh-perdata-4',
    category: 'Perdata',
    question: 'Apakah perusahaan leasing boleh menarik paksa kendaraan di jalan saat menunggak cicilan?',
    summary: 'Tidak boleh apabila debitur menolak dan tidak menyerahkan secara sukarela; eksekusi harus melalui mekanisme pengadilan.',
    answer: [
      'Berdasarkan Putusan MK No. 18/PUU-XVII/2019, kreditur tidak boleh melakukan eksekusi sepihak atas objek jaminan fidusia bila debitur tidak mengakui wanprestasi dan tidak menyerahkan barang secara sukarela.',
      'Penagih lapangan juga wajib mematuhi etika penagihan, membawa sertifikat jaminan fidusia, surat tugas resmi, dan tidak boleh melakukan kekerasan atau intimidasi.',
    ],
    basis: [
      'UU No. 42 Tahun 1999 tentang Jaminan Fidusia',
      'Putusan Mahkamah Konstitusi No. 18/PUU-XVII/2019',
    ],
    tags: ['fidusia', 'leasing', 'debt collector', 'tarik paksa'],
  },
  {
    id: 'kh-keluarga-3',
    category: 'Hukum Keluarga',
    question: 'Apakah perjanjian pisah harta boleh dibuat setelah menikah?',
    summary: 'Boleh. Sejak Putusan MK No. 69/PUU-XIII/2015, perjanjian perkawinan dapat dibuat sebelum maupun selama ikatan perkawinan.',
    answer: [
      'Perjanjian perkawinan (postnuptial agreement) dapat dibuat selama dalam ikatan perkawinan berdasarkan kesepakatan bersama suami dan istri.',
      'Perjanjian dibuat dalam bentuk akta notaris dan dicatatkan pada instansi berwenang (Dukcapil atau KUA) agar mengikat dan berlaku pula terhadap pihak ketiga.',
    ],
    basis: [
      'Pasal 29 UU No. 1 Tahun 1974 tentang Perkawinan',
      'Putusan Mahkamah Konstitusi No. 69/PUU-XIII/2015',
    ],
    tags: ['perjanjian kawin', 'pisah harta', 'postnuptial'],
  },
  {
    id: 'kh-keluarga-4',
    category: 'Hukum Keluarga',
    question: 'Berapa batas usia minimal menikah yang sah menurut undang-undang di Indonesia?',
    summary: 'Minimal 19 tahun baik bagi laki-laki maupun perempuan.',
    answer: [
      'Melalui UU No. 16 Tahun 2019 yang mengubah UU Perkawinan, batas usia minimal perkawinan disetarakan menjadi 19 (sembilan belas) tahun bagi pria maupun wanita.',
      'Penyimpangan terhadap batas usia tersebut hanya dapat dilakukan melalui permohonan dispensasi kawin ke pengadilan dengan alasan sangat mendesak beserta bukti pendukung.',
    ],
    basis: [
      'Pasal 7 ayat (1) UU No. 1 Tahun 1974 jo. UU No. 16 Tahun 2019',
    ],
    tags: ['usia menikah', 'dispensasi kawin', 'perkawinan'],
  },
  {
    id: 'kh-bisnis-2',
    category: 'Bisnis & Korporasi',
    question: 'Apa perbedaan CV dan PT dari segi tanggung jawab pemilik?',
    summary: 'Pada PT, tanggung jawab pemegang saham terbatas pada modal yang disetor; pada CV, sekutu komplementer bertanggung jawab sampai harta pribadi.',
    answer: [
      'Perseroan Terbatas (PT) adalah badan hukum sehingga terdapat pemisahan tegas antara kekayaan perusahaan dan kekayaan pribadi pemegang saham.',
      'Commanditaire Vennootschap (CV) bukan badan hukum. Sekutu aktif/komplementer yang menjalankan usaha bertanggung jawab penuh termasuk dengan harta pribadi bila terjadi kerugian atau utang perusahaan.',
    ],
    basis: [
      'UU No. 40 Tahun 2007 tentang Perseroan Terbatas',
      'Pasal 19 sampai Pasal 21 KUHD tentang CV',
    ],
    tags: ['CV', 'PT', 'tanggung jawab pribadi', 'bisnis'],
  },
  {
    id: 'kh-naker-3',
    category: 'Ketenagakerjaan',
    question: 'Apakah perusahaan boleh melarang karyawan menikah dengan rekan sekantor?',
    summary: 'Tidak boleh. Putusan MK No. 13/PUU-XV/2017 membatalkan larangan pernikahan antarpekerja dalam satu perusahaan.',
    answer: [
      'Pengusaha dilarang melakukan PHK terhadap pekerja dengan alasan mempunyai pertalian darah dan/atau ikatan perkawinan dengan pekerja lainnya di dalam satu perusahaan.',
      'Ketentuan serupa dalam Perjanjian Kerja, Peraturan Perusahaan, atau PKB yang melarang pernikahan sekantor tidak memiliki kekuatan hukum mengikat.',
    ],
    basis: [
      'Pasal 153 ayat (1) huruf f UU No. 13 Tahun 2003',
      'Putusan Mahkamah Konstitusi No. 13/PUU-XV/2017',
    ],
    tags: ['menikah sekantor', 'PHK', 'hak pekerja'],
  },
  {
    id: 'kh-naker-4',
    category: 'Ketenagakerjaan',
    question: 'Apakah karyawan kontrak (PKWT) berhak atas uang kompensasi saat kontrak berakhir?',
    summary: 'Ya, bagi pekerja PKWT yang telah bekerja paling sedikit 1 bulan secara terus-menerus.',
    answer: [
      'Berdasarkan Pasal 15 PP No. 35 Tahun 2021, pengusaha wajib memberikan uang kompensasi kepada pekerja PKWT yang hubungan kerjanya berakhir karena jangka waktu selesai atau selesainya pekerjaan tertentu.',
      'Besaran uang kompensasi untuk masa kerja 12 bulan berturut-turut adalah 1 bulan upah, dan untuk masa kerja kurang atau lebih dari 12 bulan dihitung secara proporsional: (masa kerja dalam bulan / 12) × 1 bulan upah.',
    ],
    basis: [
      'Pasal 15 dan Pasal 16 PP No. 35 Tahun 2021',
    ],
    tags: ['PKWT', 'uang kompensasi', 'kontrak kerja'],
  },
  {
    id: 'kh-properti-2',
    category: 'Properti',
    question: 'Apa perbedaan Sertifikat Hak Milik (SHM) dan Hak Guna Bangunan (HGB)?',
    summary: 'SHM adalah hak kepemilikan terkuat tanpa batas waktu (khusus WNI); HGB memiliki jangka waktu tertentu dan dapat diperpanjang.',
    answer: [
      'SHM (Sertifikat Hak Milik) merupakan hak turun-temurun, terkuat, dan terpenuh atas tanah yang hanya dapat dimiliki oleh Warga Negara Indonesia (WNI) perorangan.',
      'HGB (Hak Guna Bangunan) adalah hak untuk mendirikan dan mempunyai bangunan di atas tanah yang bukan miliknya sendiri, dengan jangka waktu paling lama 30 tahun dan dapat diperpanjang paling lama 20 tahun serta diperbarui.',
    ],
    basis: [
      'Pasal 20 dan Pasal 35 UU No. 5 Tahun 1960 tentang UUPA',
    ],
    tags: ['SHM', 'HGB', 'sertifikat tanah', 'properti'],
  },
  {
    id: 'kh-hki-2',
    category: 'Hak Kekayaan Intelektual',
    question: 'Berapa lama masa perlindungan hukum sebuah merek dagang terdaftar?',
    summary: '10 tahun sejak tanggal penerimaan permohonan dan dapat diperpanjang untuk jangka waktu yang sama.',
    answer: [
      'Menurut Pasal 35 UU Merek dan Indikasi Geografis, merek terdaftar mendapat perlindungan hukum selama 10 (sepuluh) tahun sejak tanggal penerimaan.',
      'Perlindungan dapat diperpanjang setiap 10 tahun sekali secara terus-menerus selama merek tersebut masih digunakan dan biaya perpanjangan dibayar tepat waktu.',
    ],
    basis: [
      'Pasal 35 UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis',
    ],
    tags: ['merek dagang', 'masa berlaku merek', 'DJKI'],
  },
  {
    id: 'kh-pajak-2',
    category: 'Hukum Pajak',
    question: 'Apakah UMKM orang pribadi dengan omzet di bawah Rp500 juta per tahun wajib bayar PPh Final?',
    summary: 'Tidak. Berdasarkan UU HPP, omzet sampai dengan Rp500 juta dalam satu tahun pajak tidak dikenai PPh Final 0,5%.',
    answer: [
      'UU Harmonisasi Peraturan Perpajakan (UU HPP) memberikan fasilitas bagi Wajib Pajak Orang Pribadi UMKM sehingga peredaran bruto (omzet) sampai dengan Rp500 juta dalam satu tahun pajak tidak dikenai Pajak Penghasilan.',
      'Apabila omzet melebihi Rp500 juta, PPh Final 0,5% hanya dihitung dari bagian omzet yang melebihi Rp500 juta tersebut. Wajib Pajak tetap wajib melaporkan SPT Tahunan.',
    ],
    basis: [
      'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan (UU HPP)',
    ],
    tags: ['UMKM', 'PPh Final', 'omzet 500 juta', 'pajak'],
  },
];
