import { Specialization } from '../types';

export interface GlossaryTerm {
  term: string;
  category: Specialization;
  definition: string;
  example?: string;
  /** Rujukan umum peraturan/doktrin hukum Indonesia (opsional). */
  legalBasis?: string;
}

/**
 * Pustaka Istilah Hukum — istilah dasar hingga menengah yang sering muncul
 * dalam hukum Indonesia dan kehidupan sehari-hari.
 * Konten edukatif, bukan nasihat hukum.
 */
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // A
  {
    term: 'Advokat',
    category: Specialization.GENERAL,
    definition: 'Orang yang berprofesi memberi jasa hukum, baik di dalam maupun di luar pengadilan, yang memenuhi persyaratan berdasarkan Undang-Undang Advokat.',
    example: 'Sebelum menunjuk kuasa hukum, periksa berita acara sumpah dan keanggotaan organisasi advokatnya.',
    legalBasis: 'UU No. 18 Tahun 2003 tentang Advokat',
  },
  {
    term: 'Akta Autentik',
    category: Specialization.CIVIL,
    definition: 'Akta yang dibuat dalam bentuk yang ditentukan undang-undang oleh atau di hadapan pejabat umum yang berwenang (seperti notaris atau PPAT) di tempat akta dibuat.',
    example: 'Akta jual beli tanah oleh PPAT dan akta pendirian PT oleh notaris merupakan contoh akta autentik.',
    legalBasis: 'KUHPerdata (Buku IV tentang Pembuktian)',
  },
  {
    term: 'Alat Bukti',
    category: Specialization.CRIMINAL,
    definition: 'Segala sesuatu yang sah menurut hukum acara untuk membuktikan ada atau tidaknya suatu tindak pidana atau fakta di hadapan pengadilan.',
    example: 'Dalam hukum acara pidana, alat bukti meliputi keterangan saksi, keterangan ahli, surat, petunjuk, dan keterangan terdakwa.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Amicus Curiae',
    category: Specialization.GENERAL,
    definition: 'Secara harfiah berarti "sahabat pengadilan", yaitu pihak ketiga yang tidak berperkara namun menyampaikan pandangan atau kajian hukum secara tertulis untuk membantu hakim.',
    legalBasis: 'Doktrin Hukum & Praktik Peradilan Indonesia',
  },
  {
    term: 'Arbitrase',
    category: Specialization.CORPORATE,
    definition: 'Cara penyelesaian suatu sengketa perdata di luar peradilan umum yang didasarkan pada perjanjian arbitrase tertulis antara para pihak.',
    example: 'Banyak kontrak komersial memilih BANI sebagai forum arbitrase agar sengketa lebih tertutup dan cepat.',
    legalBasis: 'UU No. 30 Tahun 1999 tentang Arbitrase dan APS',
  },
  {
    term: 'Asas Legalitas',
    category: Specialization.CRIMINAL,
    definition: 'Prinsip dasar hukum pidana bahwa tidak ada suatu perbuatan yang dapat dipidana kecuali berdasarkan kekuatan ketentuan pidana dalam peraturan perundang-undangan yang telah ada sebelumnya.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Asas Pakta Sunt Servanda',
    category: Specialization.CIVIL,
    definition: 'Prinsip bahwa setiap perjanjian yang dibuat secara sah berlaku sebagai undang-undang bagi pihak-pihak yang membuatnya dan wajib ditaati.',
    legalBasis: 'KUHPerdata (Hukum Perjanjian)',
  },

  // B
  {
    term: 'Balik Nama',
    category: Specialization.PROPERTY,
    definition: 'Proses peralihan hak atas tanah atau bangunan dari pemilik lama ke pemilik baru dengan mendaftarkannya ke kantor pertanahan (BPN).',
    legalBasis: 'PP Pendaftaran Tanah',
  },
  {
    term: 'Banding',
    category: Specialization.GENERAL,
    definition: 'Upaya hukum biasa yang diajukan oleh pihak yang tidak puas terhadap putusan pengadilan tingkat pertama agar perkara diperiksa ulang di Pengadilan Tinggi.',
  },
  {
    term: 'Bantuan Hukum (Pro Bono)',
    category: Specialization.GENERAL,
    definition: 'Jasa hukum yang diberikan secara cuma-cuma kepada masyarakat tidak mampu melalui organisasi bantuan hukum terakreditasi atau advokat.',
    legalBasis: 'UU No. 16 Tahun 2011 tentang Bantuan Hukum',
  },
  {
    term: 'BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan)',
    category: Specialization.TAX,
    definition: 'Pajak daerah yang dikenakan atas perolehan hak atas tanah dan/atau bangunan akibat jual beli, hibah, waris, atau peralihan hak lainnya.',
    legalBasis: 'UU Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah',
  },
  {
    term: 'Bipartit',
    category: Specialization.LABOR,
    definition: 'Perundingan langsung antara pekerja/serikat pekerja dan pengusaha untuk menyelesaikan perselisihan hubungan industrial secara musyawarah sebelum masuk ke mediasi atau pengadilan.',
    legalBasis: 'UU No. 2 Tahun 2004 tentang PPHI',
  },

  // C
  {
    term: 'Cessie',
    category: Specialization.CIVIL,
    definition: 'Pengalihan piutang atas nama dan barang tak bertubuh lainnya dari kreditur lama ke kreditur baru melalui akta autentik atau akta di bawah tangan.',
    legalBasis: 'KUHPerdata',
  },
  {
    term: 'Class Action (Gugatan Perwakilan Kelompok)',
    category: Specialization.CIVIL,
    definition: 'Tata cara pengajuan gugatan oleh satu orang atau lebih yang mewakili sekelompok besar masyarakat yang memiliki kesamaan fakta dan dasar hukum.',
    legalBasis: 'Perma tentang Acara Gugatan Perwakilan Kelompok',
  },
  {
    term: 'CV (Commanditaire Vennootschap / Persekutuan Komanditer)',
    category: Specialization.CORPORATE,
    definition: 'Badan usaha tidak berbadan hukum yang didirikan oleh sekutu aktif (pengelola dengan tanggung jawab tak terbatas) dan sekutu pasif (pemodal terbatas).',
    legalBasis: 'KUHD (Kitab Undang-Undang Hukum Dagang)',
  },

  // D
  {
    term: 'Dakwaan',
    category: Specialization.CRIMINAL,
    definition: 'Surat resmi yang disusun jaksa penuntut umum yang merumuskan tindak pidana yang diduga dilakukan terdakwa beserta pasal yang dilanggar.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Daluwarsa (Kadaluwarsa Hukum)',
    category: Specialization.GENERAL,
    definition: 'Lampau atau lewatnya jangka waktu tertentu yang ditentukan undang-undang sehingga menghapus hak menuntut, hak menggugat, atau menjalankan pidana.',
    legalBasis: 'KUHP & KUHPerdata',
  },
  {
    term: 'Delik Aduan',
    category: Specialization.CRIMINAL,
    definition: 'Tindak pidana yang hanya dapat diproses dan dituntut oleh aparat penegak hukum apabila ada pengaduan resmi dari pihak korban atau yang berhak mengadu.',
    example: 'Beberapa kasus pencemaran nama baik atau perzinaan termasuk kategori delik aduan.',
    legalBasis: 'KUHP',
  },
  {
    term: 'Desain Industri',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Kreasi tentang bentuk, konfigurasi, atau komposisi garis atau warna yang memberikan kesan estetis dan dapat dipakai untuk menghasilkan suatu produk atau kerajinan.',
    legalBasis: 'UU No. 31 Tahun 2000 tentang Desain Industri',
  },
  {
    term: 'Due Diligence',
    category: Specialization.CORPORATE,
    definition: 'Pemeriksaan menyeluruh atas aspek hukum, keuangan, dan operasional suatu perusahaan sebelum melakukan transaksi bisnis, akuisisi, atau investasi.',
  },

  // E
  {
    term: 'Eksekusi',
    category: Specialization.CIVIL,
    definition: 'Pelaksanaan putusan pengadilan yang telah berkekuatan hukum tetap secara paksa oleh pengadilan apabila pihak yang kalah tidak melaksanakannya secara sukarela.',
  },
  {
    term: 'Eksepsi',
    category: Specialization.GENERAL,
    definition: 'Tangkisan atau keberatan formal dari tergugat/terdakwa terhadap syarat formil gugatan atau surat dakwaan sebelum masuk ke pokok perkara.',
  },

  // F
  {
    term: 'Fidusia',
    category: Specialization.CIVIL,
    definition: 'Pengalihan hak kepemilikan suatu benda atas dasar kepercayaan dengan ketentuan benda tersebut tetap berada dalam penguasaan pemilik semula sebagai jaminan utang.',
    example: 'Kredit kendaraan bermotor umumnya diikat dengan jaminan fidusia yang didaftarkan di Kemenkum.',
    legalBasis: 'UU No. 42 Tahun 1999 tentang Jaminan Fidusia',
  },
  {
    term: 'Force Majeure (Keadaan Kahar)',
    category: Specialization.CIVIL,
    definition: 'Keadaan luar biasa di luar kendali para pihak (seperti bencana alam atau perang) yang menghalangi pelaksanaan kewajiban dalam kontrak.',
    example: 'Klausul force majeure mengatur pembebasan atau penundaan tanggung jawab bila terjadi bencana besar.',
    legalBasis: 'KUHPerdata & Doktrin Hukum Kontrak',
  },

  // G
  {
    term: 'Gugatan Perdata',
    category: Specialization.CIVIL,
    definition: 'Permohonan kepada pengadilan untuk menyelesaikan sengketa antara dua pihak atau lebih yang menyangkut hak dan kewajiban keperdataan.',
  },
  {
    term: 'Gugatan Sederhana (Small Claim Court)',
    category: Specialization.CIVIL,
    definition: 'Tata cara pemeriksaan persidangan cepat dengan hakim tunggal untuk sengketa wanprestasi atau perbuatan melawan hukum dengan nilai gugatan materiil terbatas.',
    legalBasis: 'Perma tentang Tata Cara Penyelesaian Gugatan Sederhana',
  },

  // H
  {
    term: 'Hak Asuh Anak',
    category: Specialization.FAMILY,
    definition: 'Hak dan kewajiban orang tua untuk mengasuh, mendidik, dan membesarkan anak setelah perceraian, dengan mengutamakan kepentingan terbaik anak.',
    legalBasis: 'UU Perkawinan & UU Perlindungan Anak',
  },
  {
    term: 'Hak Cipta',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Hak eksklusif bagi pencipta atas karya cipta di bidang ilmu pengetahuan, seni, dan sastra yang timbul otomatis setelah karya diwujudkan dalam bentuk nyata.',
    legalBasis: 'UU No. 28 Tahun 2014 tentang Hak Cipta',
  },
  {
    term: 'Hak Guna Usaha (HGU)',
    category: Specialization.PROPERTY,
    definition: 'Hak untuk mengusahakan tanah yang dikuasai langsung oleh negara untuk usaha pertanian, perikanan, atau peternakan dalam jangka waktu tertentu.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Hak Pakai',
    category: Specialization.PROPERTY,
    definition: 'Hak untuk menggunakan dan/atau memungut hasil dari tanah yang dikuasai langsung oleh negara atau tanah milik orang lain berdasarkan perjanjian.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Hak Tanggungan',
    category: Specialization.PROPERTY,
    definition: 'Hak jaminan yang dibebankan pada hak atas tanah (seperti SHM atau HGB) untuk pelunasan utang tertentu yang memberikan kedudukan diutamakan bagi kreditur.',
    legalBasis: 'UU No. 4 Tahun 1996 tentang Hak Tanggungan',
  },
  {
    term: 'Harta Bawaan',
    category: Specialization.FAMILY,
    definition: 'Harta yang telah dimiliki masing-masing suami atau istri sebelum perkawinan, atau yang diperoleh dari hadiah/warisan selama perkawinan.',
    legalBasis: 'UU No. 1 Tahun 1974 tentang Perkawinan',
  },
  {
    term: 'Harta Gono-Gini',
    category: Specialization.FAMILY,
    definition: 'Harta yang diperoleh selama perkawinan berlangsung dan pada prinsipnya menjadi milik bersama yang dibagi secara adil bila terjadi perceraian.',
    legalBasis: 'UU Perkawinan & Kompilasi Hukum Islam',
  },
  {
    term: 'Hibah',
    category: Specialization.FAMILY,
    definition: 'Pemberian suatu barang atau harta secara sukarela dan tidak dapat ditarik kembali oleh seseorang kepada orang lain semasa pemberi masih hidup.',
    legalBasis: 'KUHPerdata & KHI',
  },

  // I
  {
    term: 'Inkracht (Kekuatan Hukum Tetap)',
    category: Specialization.CRIMINAL,
    definition: 'Status putusan pengadilan yang sudah tidak dapat lagi diajukan banding, kasasi, atau upaya hukum biasa lainnya sehingga wajib dilaksanakan.',
  },
  {
    term: 'Isbat Nikah',
    category: Specialization.FAMILY,
    definition: 'Permohonan pengesahan perkawinan yang dilangsungkan secara agama namun belum tercatat di negara, diajukan ke Pengadilan Agama.',
    legalBasis: 'Kompilasi Hukum Islam',
  },

  // J
  {
    term: 'Jual Beli Tanah',
    category: Specialization.PROPERTY,
    definition: 'Perbuatan hukum peralihan hak atas tanah dari penjual kepada pembeli secara tunai dan terang di hadapan Pejabat Pembuat Akta Tanah (PPAT).',
    legalBasis: 'UUPA & PP Pendaftaran Tanah',
  },
  {
    term: 'Jurisprudensi (Yurisprudensi)',
    category: Specialization.GENERAL,
    definition: 'Putusan hakim terdahulu yang telah berkekuatan hukum tetap dan diikuti secara konsisten oleh hakim-hakim berikutnya dalam memutus perkara serupa.',
  },

  // K
  {
    term: 'Kasasi',
    category: Specialization.GENERAL,
    definition: 'Upaya hukum biasa ke Mahkamah Agung untuk menguji apakah pengadilan tingkat bawah salah menerapkan hukum atau melampaui kewenangan.',
    legalBasis: 'UU Mahkamah Agung',
  },
  {
    term: 'KDRT (Kekerasan Dalam Rumah Tangga)',
    category: Specialization.FAMILY,
    definition: 'Setiap perbuatan terhadap seseorang terutama perempuan/anggota keluarga yang menimbulkan kesengsaraan fisik, seksual, psikologis, atau penelantaran rumah tangga.',
    legalBasis: 'UU No. 23 Tahun 2004 tentang PKDRT',
  },
  {
    term: 'Kepailitan',
    category: Specialization.CORPORATE,
    definition: 'Sita umum atas semua kekayaan debitur pailit yang pengurusannya dilakukan oleh kurator di bawah pengawasan hakim pengawas ketika debitur gagal membayar utang yang jatuh tempo.',
    legalBasis: 'UU No. 37 Tahun 2004 tentang Kepailitan dan PKPU',
  },
  {
    term: 'Kompensasi PKWT',
    category: Specialization.LABOR,
    definition: 'Uang kompensasi yang wajib diberikan pengusaha kepada pekerja kontrak (PKWT) saat masa perjanjian kerja berakhir sesuai ketentuan masa kerja.',
    legalBasis: 'UU Cipta Kerja & PP No. 35 Tahun 2021',
  },
  {
    term: 'Kurator',
    category: Specialization.CORPORATE,
    definition: 'Balai Harta Peninggalan atau orang perseorangan terdaftar yang ditunjuk pengadilan untuk mengurus dan membereskan harta debitur dalam perkara kepailitan.',
  },

  // L
  {
    term: 'Lisensi HKI',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Izin tertulis yang diberikan pemegang hak kekayaan intelektual (hak cipta, merek, paten, desain) kepada pihak lain untuk memanfaatkan hak tersebut dalam jangka waktu tertentu.',
  },
  {
    term: 'Litigasi',
    category: Specialization.GENERAL,
    definition: 'Proses penyelesaian sengketa hukum melalui jalur pengadilan resmi mulai dari pendaftaran gugatan/perkara hingga putusan berkekuatan hukum tetap.',
  },

  // M
  {
    term: 'Mediasi',
    category: Specialization.CIVIL,
    definition: 'Cara penyelesaian sengketa secara damai melalui proses perundingan dengan bantuan pihak ketiga netral (mediator) untuk mencapai kesepakatan bersama.',
    legalBasis: 'Perma No. 1 Tahun 2016 tentang Prosedur Mediasi',
  },
  {
    term: 'Merek (Trademark)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Tanda yang ditampilkan secara grafis berupa gambar, logo, nama, kata, huruf, angka, atau susunan warna untuk membedakan barang/jasa dalam perdagangan.',
    legalBasis: 'UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis',
  },
  {
    term: 'MoU (Memorandum of Understanding)',
    category: Specialization.CORPORATE,
    definition: 'Nota kesepahaman awal yang mencatat niat kerja sama para pihak sebelum dituangkan dalam perjanjian bisnis definitif.',
  },

  // N
  {
    term: 'NDA (Non-Disclosure Agreement)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Perjanjian kerahasiaan yang melarang pihak penerima informasi membocorkan atau menyalahgunakan informasi bisnis/rahasia dagang tanpa izin.',
    legalBasis: 'UU Rahasia Dagang & KUHPerdata',
  },
  {
    term: 'NIB (Nomor Induk Berusaha)',
    category: Specialization.CORPORATE,
    definition: 'Nomor identitas pelaku usaha yang diterbitkan melalui sistem OSS (Online Single Submission) sebagai dasar legalitas berusaha di Indonesia.',
    legalBasis: 'PP Perizinan Berusaha Berbasis Risiko',
  },
  {
    term: 'Notaris',
    category: Specialization.CIVIL,
    definition: 'Pejabat umum yang berwenang membuat akta autentik dan memiliki kewenangan lain sebagaimana diatur dalam Undang-Undang Jabatan Notaris.',
    legalBasis: 'UU Jabatan Notaris',
  },
  {
    term: 'NPWP (Nomor Pokok Wajib Pajak)',
    category: Specialization.TAX,
    definition: 'Nomor identitas wajib pajak sebagai sarana administrasi perpajakan dalam melaksanakan hak dan kewajiban pajak di Indonesia.',
    legalBasis: 'UU Ketentuan Umum dan Tata Cara Perpajakan (KUP)',
  },

  // O
  {
    term: 'Omnibus Law (UU Cipta Kerja)',
    category: Specialization.GENERAL,
    definition: 'Metode penyusunan peraturan yang menyatukan dan mengubah banyak undang-undang sekaligus dalam satu undang-undang payung, seperti UU Cipta Kerja.',
  },
  {
    term: 'OSS (Online Single Submission)',
    category: Specialization.CORPORATE,
    definition: 'Sistem perizinan berusaha terintegrasi secara elektronik yang dikelola pemerintah untuk menerbitkan NIB dan izin usaha berbasis risiko.',
  },

  // P
  {
    term: 'Pajak Penghasilan (PPh)',
    category: Specialization.TAX,
    definition: 'Pajak yang dikenakan terhadap penghasilan yang diterima atau diperoleh wajib pajak orang pribadi maupun badan dalam tahun pajak tertentu.',
    legalBasis: 'UU PPh & UU Harmonisasi Peraturan Perpajakan',
  },
  {
    term: 'Pajak Pertambahan Nilai (PPN)',
    category: Specialization.TAX,
    definition: 'Pajak tidak langsung yang dikenakan atas konsumsi Barang Kena Pajak dan/atau Jasa Kena Pajak di dalam daerah pabean Indonesia.',
    legalBasis: 'UU PPN & UU HPP',
  },
  {
    term: 'Paten',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Hak eksklusif yang diberikan negara kepada inventor atas hasil invensinya di bidang teknologi untuk jangka waktu tertentu.',
    legalBasis: 'UU No. 13 Tahun 2016 tentang Paten',
  },
  {
    term: 'PBG (Persetujuan Bangunan Gedung)',
    category: Specialization.PROPERTY,
    definition: 'Perizinan dari pemerintah kepada pemilik bangunan gedung untuk membangun baru, mengubah, memperluas, atau merawat bangunan sesuai standar teknis (menggantikan IMB).',
    legalBasis: 'PP No. 16 Tahun 2021',
  },
  {
    term: 'Pemutusan Hubungan Kerja (PHK)',
    category: Specialization.LABOR,
    definition: 'Pengakhiran hubungan kerja antara pengusaha dan pekerja karena suatu hal tertentu yang menimbulkan hak dan kewajiban bagi kedua pihak.',
    legalBasis: 'UU Ketenagakerjaan & UU Cipta Kerja',
  },
  {
    term: 'Peninjauan Kembali (PK)',
    category: Specialization.GENERAL,
    definition: 'Upaya hukum luar biasa ke Mahkamah Agung terhadap putusan pengadilan yang sudah berkekuatan hukum tetap dengan alasan khusus seperti adanya bukti baru (novum).',
  },
  {
    term: 'Perbuatan Melawan Hukum (PMH)',
    category: Specialization.CIVIL,
    definition: 'Perbuatan melanggar hukum atau kepatutan yang menimbulkan kerugian bagi pihak lain dan mewajibkan pelaku mengganti kerugian tersebut.',
    example: 'Kerusakan properti akibat kelalaian konstruksi tetangga tanpa adanya kontrak sebelumnya dapat digugat sebagai PMH.',
    legalBasis: 'KUHPerdata (Pasal 1365)',
  },
  {
    term: 'Perjanjian Kerja Bersama (PKB)',
    category: Specialization.LABOR,
    definition: 'Perjanjian hasil perundingan antara serikat pekerja dan pengusaha yang memuat syarat-syarat kerja, hak, dan kewajiban kedua pihak.',
    legalBasis: 'UU Ketenagakerjaan',
  },
  {
    term: 'Perjanjian Pra-Nikah (Prenuptial Agreement)',
    category: Specialization.FAMILY,
    definition: 'Perjanjian tertulis yang dibuat calon suami dan calon istri sebelum perkawinan untuk mengatur pemisahan atau pengelolaan harta serta hak lainnya.',
    legalBasis: 'UU Perkawinan & Putusan MK',
  },
  {
    term: 'Perseroan Terbatas (PT)',
    category: Specialization.CORPORATE,
    definition: 'Badan hukum yang merupakan persekutuan modal, didirikan berdasarkan perjanjian, dengan tanggung jawab pemegang saham terbatas pada nilai saham yang dimiliki.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang Perseroan Terbatas',
  },
  {
    term: 'Pesangon',
    category: Specialization.LABOR,
    definition: 'Sejumlah uang yang wajib dibayarkan pengusaha kepada pekerja yang mengalami PHK sesuai masa kerja dan alasan pemutusan hubungan kerja.',
    legalBasis: 'UU Cipta Kerja & PP No. 35 Tahun 2021',
  },
  {
    term: 'PKWT (Perjanjian Kerja Waktu Tertentu)',
    category: Specialization.LABOR,
    definition: 'Perjanjian kerja antara pekerja dan pengusaha untuk pekerjaan yang bersifat sementara atau dalam jangka waktu tertentu (pekerja kontrak).',
  },
  {
    term: 'PKWTT (Perjanjian Kerja Waktu Tidak Tertentu)',
    category: Specialization.LABOR,
    definition: 'Perjanjian kerja untuk hubungan kerja bersifat tetap (karyawan tetap) yang tidak dibatasi jangka waktu berakhirnya.',
  },
  {
    term: 'PKPU (Penundaan Kewajiban Pembayaran Utang)',
    category: Specialization.CORPORATE,
    definition: 'Mekanisme hukum bagi debitur atau kreditur untuk mengajukan rencana perdamaian restrukturisasi utang di bawah pengawasan pengadilan niaga agar terhindar dari kepailitan.',
    legalBasis: 'UU No. 37 Tahun 2004',
  },
  {
    term: 'PPAT (Pejabat Pembuat Akta Tanah)',
    category: Specialization.PROPERTY,
    definition: 'Pejabat umum yang berwenang membuat akta autentik mengenai perbuatan hukum tertentu terkait hak atas tanah atau Hak Milik atas Satuan Rumah Susun.',
  },
  {
    term: 'Praduga Tak Bersalah',
    category: Specialization.CRIMINAL,
    definition: 'Prinsip bahwa setiap orang yang disangka, ditangkap, atau didakwa wajib dianggap tidak bersalah sampai ada putusan pengadilan yang menyatakan kesalahannya dan telah berkekuatan hukum tetap.',
    legalBasis: 'UU Kekuasaan Kehakiman & KUHAP',
  },
  {
    term: 'Praperadilan',
    category: Specialization.CRIMINAL,
    definition: 'Wewenang Pengadilan Negeri untuk memeriksa dan memutus sah atau tidaknya penangkapan, penahanan, penghentian penyidikan/penuntutan, serta penetapan tersangka.',
    legalBasis: 'KUHAP & Putusan MK',
  },

  // R
  {
    term: 'Rahasia Dagang',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Informasi yang tidak diketahui umum di bidang teknologi atau bisnis yang memiliki nilai ekonomi dan dijaga kerahasiaannya oleh pemiliknya.',
    legalBasis: 'UU No. 30 Tahun 2000 tentang Rahasia Dagang',
  },
  {
    term: 'Restorative Justice (Keadilan Restoratif)',
    category: Specialization.CRIMINAL,
    definition: 'Pendekatan penyelesaian perkara pidana tertentu dengan melibatkan pelaku, korban, dan masyarakat untuk memulihkan keadaan semula, bukan semata penghukuman.',
  },

  // S
  {
    term: 'Saksi Ahli',
    category: Specialization.GENERAL,
    definition: 'Seseorang yang memiliki keahlian khusus di bidang tertentu dan memberikan keterangan di persidangan untuk membantu hakim memahami perkara teknis.',
  },
  {
    term: 'Sertifikat Hak Guna Bangunan (SHGB)',
    category: Specialization.PROPERTY,
    definition: 'Hak untuk mendirikan dan memiliki bangunan di atas tanah yang bukan milik sendiri dalam jangka waktu tertentu dan dapat diperpanjang.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Sertifikat Hak Milik (SHM)',
    category: Specialization.PROPERTY,
    definition: 'Sertifikat tanah dengan hak turun-temurun, terkuat, dan terpenuh yang dapat dimiliki oleh warga negara Indonesia atas tanah.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Sita Jaminan (Conservatoir Beslag)',
    category: Specialization.CIVIL,
    definition: 'Penyitaan sementara barang milik tergugat atas perintah hakim selama proses perkara berlangsung agar barang tidak dialihkan sebelum putusan dilaksanakan.',
  },
  {
    term: 'Somasi',
    category: Specialization.CIVIL,
    definition: 'Surat teguran resmi tertulis dari kreditur atau kuasa hukum yang meminta pihak lain memenuhi kewajiban atau menghentikan tindakan tertentu dalam tenggat waktu yang ditetapkan.',
    example: 'Sebelum mengajukan gugatan wanprestasi, somasi lazim dikirimkan untuk menunjukkan itikad baik.',
    legalBasis: 'KUHPerdata',
  },
  {
    term: 'SPT (Surat Pemberitahuan)',
    category: Specialization.TAX,
    definition: 'Surat yang digunakan wajib pajak untuk melaporkan penghitungan dan/atau pembayaran pajak, objek pajak, serta harta dan kewajiban lainnya.',
    legalBasis: 'UU KUP',
  },
  {
    term: 'Subrogasi',
    category: Specialization.CIVIL,
    definition: 'Penggantian hak-hak kreditur oleh pihak ketiga yang telah melunasi utang debitur kepada kreditur tersebut.',
  },
  {
    term: 'Surat Kuasa Khusus',
    category: Specialization.GENERAL,
    definition: 'Pemberian wewenang tertulis dari pemberi kuasa kepada advokat/kuasa hukum untuk mewakili dalam satu perkara atau tindakan hukum tertentu.',
  },

  // T
  {
    term: 'Terdakwa',
    category: Specialization.CRIMINAL,
    definition: 'Seseorang yang dituntut, diperiksa, dan diadili di sidang pengadilan dalam perkara pidana.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Tersangka',
    category: Specialization.CRIMINAL,
    definition: 'Seseorang yang karena perbuatannya atau keadaannya, berdasarkan bukti permulaan, patut diduga sebagai pelaku tindak pidana.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Tripartit',
    category: Specialization.LABOR,
    definition: 'Forum penyelesaian perselisihan hubungan industrial melalui mediasi, konsiliasi, atau arbitrase yang melibatkan unsur pemerintah (Disnaker), pengusaha, dan pekerja.',
    legalBasis: 'UU No. 2 Tahun 2004 tentang PPHI',
  },

  // U
  {
    term: 'Uang Penghargaan Masa Kerja (UPMK)',
    category: Specialization.LABOR,
    definition: 'Komponen hak pekerja saat PHK yang diberikan berdasarkan lamanya masa kerja sebagai bentuk penghargaan selain uang pesangon.',
    legalBasis: 'PP No. 35 Tahun 2021',
  },
  {
    term: 'UMK / UMP (Upah Minimum)',
    category: Specialization.LABOR,
    definition: 'Upah bulanan terendah di tingkat kabupaten/kota (UMK) atau provinsi (UMP) yang ditetapkan pemerintah sebagai jaring pengaman penghasilan pekerja.',
  },

  // V
  {
    term: 'Vonis',
    category: Specialization.GENERAL,
    definition: 'Putusan akhir yang dijatuhkan oleh majelis hakim di pengadilan untuk menyelesaikan suatu perkara pidana maupun perdata.',
  },

  // W
  {
    term: 'Wajib Pajak (WP)',
    category: Specialization.TAX,
    definition: 'Orang pribadi atau badan yang menurut peraturan perpajakan mempunyai hak dan kewajiban membayar, memotong, atau memungut pajak.',
    legalBasis: 'UU KUP',
  },
  {
    term: 'Wanprestasi',
    category: Specialization.CIVIL,
    definition: 'Keadaan ketika salah satu pihak dalam perjanjian tidak memenuhi kewajibannya, terlambat memenuhi, atau memenuhi tidak sesuai dengan yang disepakati.',
    example: 'Pembeli tidak membayar cicilan sesuai kontrak, atau vendor gagal menyerahkan barang tepat waktu.',
    legalBasis: 'KUHPerdata (Pasal 1243)',
  },
  {
    term: 'Waris',
    category: Specialization.FAMILY,
    definition: 'Peralihan harta peninggalan beserta hak dan kewajiban pewaris yang telah meninggal dunia kepada ahli warisnya sesuai hukum perdata, Islam, atau adat yang berlaku.',
  },
  {
    term: 'Wasiat',
    category: Specialization.FAMILY,
    definition: 'Pernyataan kehendak seseorang mengenai apa yang dikehendakinya terhadap harta peninggalannya setelah ia meninggal dunia.',
  },
  {
    term: 'Whistleblower',
    category: Specialization.CRIMINAL,
    definition: 'Saksi pelapor yang mengungkap tindak pidana terorganisir atau korupsi di dalam suatu instansi/perusahaan kepada penegak hukum dan berhak memperoleh perlindungan hukum.',
    legalBasis: 'UU Perlindungan Saksi dan Korban',
  },

  // Z
  {
    term: 'Zonasi Tata Ruang',
    category: Specialization.PROPERTY,
    definition: 'Pembagian wilayah berdasarkan fungsi pemanfaatan lahan (perumahan, komersial, industri, hijau) dalam RDTR/RTRW yang menentukan izin mendirikan bangunan dan usaha.',
    legalBasis: 'UU Penataan Ruang',
  },
];

export default GLOSSARY_TERMS;
