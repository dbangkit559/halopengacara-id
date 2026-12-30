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

  // Tambahan Istilah Hukum Komprehensif (A–Z)
  {
    term: 'Abolisi',
    category: Specialization.CRIMINAL,
    definition: 'Hak prerogatif Presiden dengan memperhatikan pertimbangan DPR untuk menghentikan proses penuntutan pidana yang sedang berjalan terhadap seseorang.',
    legalBasis: 'UUD 1945 (Pasal 14)',
  },
  {
    term: 'Adopsi (Pengangkatan Anak)',
    category: Specialization.FAMILY,
    definition: 'Perbuatan hukum untuk mengalihkan seorang anak dari lingkungan kekuasaan orang tua atau wali sahnya ke dalam lingkungan keluarga orang tua angkat melalui penetapan pengadilan.',
    legalBasis: 'UU Perlindungan Anak & PP Pengangkatan Anak',
  },
  {
    term: 'Akta Jual Beli (AJB)',
    category: Specialization.PROPERTY,
    definition: 'Akta autentik yang dibuat oleh Pejabat Pembuat Akta Tanah (PPAT) sebagai bukti sah peralihan hak atas tanah dan bangunan antara penjual dan pembeli.',
    legalBasis: 'PP Pendaftaran Tanah',
  },
  {
    term: 'Amnesti',
    category: Specialization.CRIMINAL,
    definition: 'Pengampunan atau penghapusan akibat hukum pidana yang diberikan Presiden dengan memperhatikan pertimbangan DPR kepada sekelompok orang atas tindak pidana tertentu.',
    legalBasis: 'UUD 1945 (Pasal 14)',
  },
  {
    term: 'Asas Retroaktif',
    category: Specialization.CRIMINAL,
    definition: 'Pemberlakuan surut suatu undang-undang terhadap perbuatan yang terjadi sebelum undang-undang itu disahkan; dalam hukum pidana umumnya dilarang kecuali untuk ketentuan yang lebih menguntungkan terdakwa.',
    legalBasis: 'KUHP & UUD 1945',
  },
  {
    term: 'Badan Hukum',
    category: Specialization.CORPORATE,
    definition: 'Subjek hukum non-manusia (seperti PT, Yayasan, atau Koperasi) yang memiliki kekayaan terpisah dari pendirinya serta dapat memiliki hak, kewajiban, dan digugat di pengadilan.',
  },
  {
    term: 'Bea Meterai',
    category: Specialization.TAX,
    definition: 'Pajak atas dokumen tertentu (seperti surat perjanjian, akta notaris, atau kuitansi di atas nominal tertentu) yang digunakan sebagai alat bukti atau menerangkan suatu kejadian perdata.',
    legalBasis: 'UU No. 10 Tahun 2020 tentang Bea Meterai',
  },
  {
    term: 'Berita Acara Pemeriksaan (BAP)',
    category: Specialization.CRIMINAL,
    definition: 'Catatan tertulis resmi yang dibuat penyidik atau penuntut umum mengenai hasil pemeriksaan saksi, ahli, atau tersangka selama proses penyidikan.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Cek Kosong',
    category: Specialization.CORPORATE,
    definition: 'Cek yang ditarik oleh nasabah tetapi dananya tidak mencukupi atau rekeningnya telah ditutup saat dicairkan di bank, yang dapat menimbulkan sanksi perbankan maupun pidana penipuan bila ada unsur kesengajaan.',
  },
  {
    term: 'Dana Pensiun',
    category: Specialization.LABOR,
    definition: 'Badan hukum yang mengelola dan menjalankan program yang menjanjikan manfaat pensiun bagi pekerja setelah memasuki usia purnabakti.',
    legalBasis: 'UU P2SK',
  },
  {
    term: 'Delik Biasa',
    category: Specialization.CRIMINAL,
    definition: 'Tindak pidana yang dapat langsung diproses oleh aparat penegak hukum tanpa memerlukan pengaduan dari korban, dan prosesnya tidak berhenti meski korban mencabut laporan.',
    example: 'Tindak pidana pencurian, penganiayaan berat, atau pembunuhan termasuk delik biasa.',
  },
  {
    term: 'Dispensasi Kawin',
    category: Specialization.FAMILY,
    definition: 'Izin khusus yang diberikan oleh pengadilan bagi calon mempelai yang belum mencapai batas usia minimal perkawinan berdasarkan alasan sangat mendesak dan bukti pendukung.',
    legalBasis: 'UU No. 16 Tahun 2019 (Perubahan UU Perkawinan)',
  },
  {
    term: 'Diversi',
    category: Specialization.CRIMINAL,
    definition: 'Pengalihan penyelesaian perkara anak yang berkonflik dengan hukum dari proses peradilan pidana ke proses di luar peradilan pidana melalui pendekatan keadilan restoratif.',
    legalBasis: 'UU No. 11 Tahun 2012 tentang Sistem Peradilan Pidana Anak',
  },
  {
    term: 'Domisili Hukum',
    category: Specialization.CIVIL,
    definition: 'Tempat kedudukan hukum yang dipilih para pihak dalam perjanjian untuk keperluan surat-menyurat resmi atau menentukan pengadilan mana yang berwenang bila terjadi sengketa.',
  },
  {
    term: 'Duplik',
    category: Specialization.CIVIL,
    definition: 'Jawaban tertulis dari pihak tergugat sebagai tanggapan atas replik yang diajukan penggugat dalam tahap jawab-jinawab di persidangan perdata.',
  },
  {
    term: 'e-Court (Peradilan Elektronik)',
    category: Specialization.GENERAL,
    definition: 'Layanan sistem peradilan berbasis elektronik di Mahkamah Agung untuk pendaftaran perkara (e-Filing), pembayaran panjar (e-Payment), pemanggilan (e-Summons), hingga persidangan elektronik (e-Litigation).',
    legalBasis: 'Perma tentang Administrasi Perkara di Pengadilan Secara Elektronik',
  },
  {
    term: 'Ekstradisi',
    category: Specialization.CRIMINAL,
    definition: 'Penyerahan secara resmi oleh suatu negara kepada negara lain atas seseorang yang disangka atau dipidana karena melakukan tindak pidana di wilayah negara peminta.',
    legalBasis: 'UU No. 1 Tahun 1979 tentang Ekstradisi',
  },
  {
    term: 'Faktur Pajak',
    category: Specialization.TAX,
    definition: 'Bukti pungutan pajak yang dibuat oleh Pengusaha Kena Pajak (PKP) saat menyerahkan Barang Kena Pajak atau Jasa Kena Pajak.',
    legalBasis: 'UU PPN',
  },
  {
    term: 'Franchise (Waralaba)',
    category: Specialization.CORPORATE,
    definition: 'Hak khusus yang dimiliki orang perseorangan atau badan usaha terhadap sistem bisnis dengan ciri khas usaha dalam rangka memasarkan barang dan/atau jasa yang telah terbukti berhasil.',
    legalBasis: 'PP Penyelenggaraan Waralaba',
  },
  {
    term: 'Gadai',
    category: Specialization.CIVIL,
    definition: 'Hak yang diperoleh kreditur atas suatu barang bergerak yang diserahkan debitur sebagai jaminan pelunasan utang.',
    legalBasis: 'KUHPerdata (Pasal 1150)',
  },
  {
    term: 'Ganti Rugi Immateriil',
    category: Specialization.CIVIL,
    definition: 'Penggantian kerugian yang tidak dapat dinilai secara langsung dengan uang, seperti pencemaran nama baik, penderitaan psikis, atau kehilangan kenyamanan hidup.',
  },
  {
    term: 'Grasi',
    category: Specialization.CRIMINAL,
    definition: 'Pengampunan berupa perubahan, peringanan, pengurangan, atau penghapusan pelaksanaan pidana kepada terpidana yang diberikan oleh Presiden setelah mendengar pertimbangan Mahkamah Agung.',
    legalBasis: 'UU No. 22 Tahun 2002 tentang Grasi',
  },
  {
    term: 'Hak Jawab',
    category: Specialization.GENERAL,
    definition: 'Hak seseorang atau sekelompok orang untuk memberikan tanggapan atau sanggahan terhadap pemberitaan berupa fakta yang merugikan nama baiknya di media pers.',
    legalBasis: 'UU No. 40 Tahun 1999 tentang Pers',
  },
  {
    term: 'Hak Menguji Materiil (Judicial Review)',
    category: Specialization.GENERAL,
    definition: 'Kewenangan Mahkamah Konstitusi menguji undang-undang terhadap UUD 1945, serta kewenangan Mahkamah Agung menguji peraturan di bawah undang-undang terhadap undang-undang.',
    legalBasis: 'UUD 1945',
  },
  {
    term: 'Hak Retensi',
    category: Specialization.CIVIL,
    definition: 'Hak kreditur atau pihak tertentu untuk menahan barang milik debitur sampai kewajiban pembayaran terkait barang tersebut dilunasi.',
  },
  {
    term: 'Hak Sewa Atas Tanah',
    category: Specialization.PROPERTY,
    definition: 'Hak seseorang atau badan hukum untuk mempergunakan tanah milik orang lain untuk keperluan bangunan dengan membayar sejumlah uang sewa kepada pemiliknya.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Hipotek',
    category: Specialization.CORPORATE,
    definition: 'Hak kebendaan atas kapal laut terdaftar (di atas 20 GT) atau pesawat udara sebagai jaminan pelunasan utang tertentu.',
    legalBasis: 'KUHPerdata & UU Pelayaran',
  },
  {
    term: 'Imunitas Advokat',
    category: Specialization.GENERAL,
    definition: 'Perlindungan hukum bagi advokat sehingga tidak dapat dituntut baik secara perdata maupun pidana dalam menjalankan tugas profesinya dengan itikad baik untuk pembelaan klien.',
    legalBasis: 'UU No. 18 Tahun 2003 (Pasal 16) & Putusan MK',
  },
  {
    term: 'Indikasi Geografis',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Tanda yang menunjukkan daerah asal suatu barang/produk yang karena faktor lingkungan geografis (alam atau manusia) memberikan reputasi, kualitas, dan karakteristik tertentu.',
    example: 'Kopi Arabika Gayo dan Tenun Ikat Sikka merupakan contoh produk berindikasi geografis.',
    legalBasis: 'UU No. 20 Tahun 2016',
  },
  {
    term: 'Jaksa Penuntut Umum (JPU)',
    category: Specialization.CRIMINAL,
    definition: 'Pejabat fungsional yang diberi wewenang oleh undang-undang untuk bertindak sebagai penuntut umum dan pelaksana putusan pengadilan yang telah memperoleh kekuatan hukum tetap.',
    legalBasis: 'UU Kejaksaan RI',
  },
  {
    term: 'Jaminan Sosial Ketenagakerjaan (BPJS)',
    category: Specialization.LABOR,
    definition: 'Program perlindungan wajib bagi pekerja yang meliputi Jaminan Kecelakaan Kerja (JKK), Jaminan Kematian (JKM), Jaminan Hari Tua (JHT), Jaminan Pensiun (JP), dan Jaminan Kehilangan Pekerjaan (JKP).',
    legalBasis: 'UU SJSN & UU BPJS',
  },
  {
    term: 'Klausula Baku',
    category: Specialization.CIVIL,
    definition: 'Setiap aturan atau ketentuan dan syarat-syarat yang telah dipersiapkan dan ditetapkan terlebih dahulu secara sepihak oleh pelaku usaha dalam suatu dokumen atau perjanjian yang mengikat konsumen.',
    legalBasis: 'UU No. 8 Tahun 1999 tentang Perlindungan Konsumen',
  },
  {
    term: 'Komparisi',
    category: Specialization.CIVIL,
    definition: 'Bagian awal dalam akta notaris atau perjanjian yang memuat identitas lengkap para pihak serta kapasitas hukum mereka dalam bertindak.',
  },
  {
    term: 'Konsiliasi',
    category: Specialization.LABOR,
    definition: 'Penyelesaian perselisihan kepentingan, perselisihan PHK, atau perselisihan antarserikat pekerja melalui musyawarah yang ditengahi seorang atau lebih konsiliator netral.',
    legalBasis: 'UU No. 2 Tahun 2004 tentang PPHI',
  },
  {
    term: 'Kontrak Elektronik',
    category: Specialization.CORPORATE,
    definition: 'Perjanjian para pihak yang dibuat melalui sistem elektronik dan memiliki kekuatan hukum yang sama dengan perjanjian tertulis sepanjang memenuhi syarat sah perjanjian.',
    legalBasis: 'UU ITE & PP PSTE',
  },
  {
    term: 'Kuasa Insidentil',
    category: Specialization.GENERAL,
    definition: 'Izin khusus dari ketua pengadilan kepada seseorang yang bukan advokat (umumnya anggota keluarga sedarah/semenda) untuk mendampingi atau mewakili pihak berperkara secara insidentil dan tidak menerima bayaran.',
  },
  {
    term: 'Likuidasi',
    category: Specialization.CORPORATE,
    definition: 'Proses pemberesan harta kekayaan perseroan yang dibubarkan, termasuk penagihan piutang, pelunasan utang kepada kreditur, dan pembagian sisa kekayaan kepada pemegang saham.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT',
  },
  {
    term: 'Merger (Penggabungan Usaha)',
    category: Specialization.CORPORATE,
    definition: 'Perbuatan hukum yang dilakukan oleh satu perseroan atau lebih untuk menggabungkan diri dengan perseroan lain yang telah ada sehingga aktiva dan pasiva beralih karena hukum.',
    legalBasis: 'UU Perseroan Terbatas',
  },
  {
    term: 'Nafkah Iddah & Mut\'ah',
    category: Specialization.FAMILY,
    definition: 'Kewajiban finansial bekas suami kepada bekas istri pascaperceraian talak di Pengadilan Agama, meliputi biaya hidup selama masa tunggu (iddah) dan pemberian penghibur (mut\'ah).',
    legalBasis: 'Kompilasi Hukum Islam',
  },
  {
    term: 'Ne Bis In Idem',
    category: Specialization.CRIMINAL,
    definition: 'Asas hukum bahwa seseorang tidak dapat dituntut atau diadili untuk kedua kalinya atas satu perkara/perbuatan yang sama yang telah diputus dan berkekuatan hukum tetap.',
    legalBasis: 'KUHP & Yurisprudensi MA',
  },
  {
    term: 'Novasi (Pembaruan Utang)',
    category: Specialization.CIVIL,
    definition: 'Penghapusan perikatan lama yang sekaligus digantikan dengan perikatan baru antara kreditur dan debitur, atau pergantian pihak dalam perjanjian utang.',
    legalBasis: 'KUHPerdata (Pasal 1413)',
  },
  {
    term: 'Objek Pajak',
    category: Specialization.TAX,
    definition: 'Segala sesuatu yang menurut undang-undang perpajakan dapat dikenakan pajak, seperti penghasilan, pertambahan nilai barang/jasa, serta bumi dan bangunan.',
  },
  {
    term: 'Pengampuan (Curatele)',
    category: Specialization.FAMILY,
    definition: 'Penetapan pengadilan yang menempatkan orang dewasa yang tidak cakap hukum (misalnya karena gangguan jiwa atau pemborosan berat) di bawah pengawasan seorang pengampu.',
    legalBasis: 'KUHPerdata',
  },
  {
    term: 'Penggelapan',
    category: Specialization.CRIMINAL,
    definition: 'Tindak pidana berupa memiliki secara melawan hukum suatu barang yang sebagian atau seluruhnya milik orang lain, yang berada dalam penguasaan pelaku bukan karena kejahatan.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Penipuan',
    category: Specialization.CRIMINAL,
    definition: 'Tindak pidana menggunakan nama palsu, tipu muslihat, atau rangkaian kebohongan untuk menggerakkan orang lain menyerahkan barang atau membuat utang demi keuntungan diri sendiri secara melawan hukum.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Penyelidikan vs Penyidikan',
    category: Specialization.CRIMINAL,
    definition: 'Penyelidikan adalah serangkaian tindakan untuk mencari dan menemukan apakah suatu peristiwa merupakan tindak pidana; penyidikan adalah tahap lanjutan untuk mengumpulkan bukti dan menemukan tersangkanya.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Peradilan Tata Usaha Negara (PTUN)',
    category: Specialization.GENERAL,
    definition: 'Lingkungan peradilan yang berwenang memeriksa, memutus, dan menyelesaikan sengketa tata usaha negara antara warga/badan hukum perdata melawan pejabat pemerintah atas keputusan tata usaha negara (KTUN).',
    legalBasis: 'UU Peradilan Tata Usaha Negara',
  },
  {
    term: 'Perwalian',
    category: Specialization.FAMILY,
    definition: 'Pengawasan terhadap anak yang masih di bawah umur yang tidak berada di bawah kekuasaan orang tua serta pengurusan harta benda anak tersebut.',
    legalBasis: 'UU Perkawinan & UU Perlindungan Anak',
  },
  {
    term: 'PTSL (Pendaftaran Tanah Sistematis Lengkap)',
    category: Specialization.PROPERTY,
    definition: 'Program nasional pendaftaran tanah secara serentak untuk pertama kali oleh Kementerian ATR/BPN guna memberikan kepastian hukum dan sertifikat hak atas tanah kepada masyarakat.',
  },
  {
    term: 'Putusan Sela',
    category: Specialization.GENERAL,
    definition: 'Putusan yang dijatuhkan hakim sebelum memeriksa pokok perkara (misalnya putusan atas eksepsi kewenangan mengadili) untuk memperlancar jalannya persidangan.',
  },
  {
    term: 'Putusan Verstek',
    category: Specialization.CIVIL,
    definition: 'Putusan yang dijatuhkan hakim dalam perkara perdata tanpa hadirnya pihak tergugat, meskipun tergugat telah dipanggil secara sah dan patut.',
  },
  {
    term: 'Quasi Kontrak (Zaakwaarneming)',
    category: Specialization.CIVIL,
    definition: 'Perikatan yang timbul karena undang-undang akibat perbuatan sukarela seseorang yang mengurus kepentingan orang lain tanpa mendapat perintah terlebih dahulu.',
    legalBasis: 'KUHPerdata (Pasal 1354)',
  },
  {
    term: 'Rehabilitasi Hukum',
    category: Specialization.CRIMINAL,
    definition: 'Hak seseorang untuk memperoleh pemulihan nama baik, kedudukan, dan martabatnya karena ditangkap, ditahan, dituntut, atau diadili tanpa alasan yang berdasarkan undang-undang.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Replik',
    category: Specialization.CIVIL,
    definition: 'Tanggapan tertulis dari pihak penggugat terhadap jawaban yang diajukan oleh pihak tergugat di persidangan perdata.',
  },
  {
    term: 'Requisitoir (Surat Tuntutan)',
    category: Specialization.CRIMINAL,
    definition: 'Pembacaan tuntutan pidana oleh Jaksa Penuntut Umum setelah pemeriksaan alat bukti di persidangan selesai, yang memuat uraian fakta, pembuktian pasal, dan jenis/lama pidana yang dituntut.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Roya',
    category: Specialization.PROPERTY,
    definition: 'Penghapusan atau pencoretan catatan pembebanan Hak Tanggungan pada buku tanah dan sertifikat hak atas tanah di BPN setelah utang kepada bank/kreditur dilunasi.',
    legalBasis: 'UU Hak Tanggungan',
  },
  {
    term: 'Sertifikat Tanah Elektronik (Sertipikat-el)',
    category: Specialization.PROPERTY,
    definition: 'Sertifikat hak atas tanah yang diterbitkan melalui sistem elektronik dalam bentuk dokumen elektronik resmi oleh Kementerian ATR/BPN.',
    legalBasis: 'Permen ATR/BPN tentang Penyelenggaraan Sistem Elektronik Pendaftaran Tanah',
  },
  {
    term: 'Skorsing (Pembebasan Tugas Sementara)',
    category: Specialization.LABOR,
    definition: 'Tindakan pengusaha mengistirahatkan sementara pekerja yang sedang dalam proses pemutusan hubungan kerja, dengan tetap wajib membayar upah beserta hak lainnya yang biasa diterima pekerja.',
    legalBasis: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
  },
  {
    term: 'Surat Peringatan (SP 1, 2, 3)',
    category: Specialization.LABOR,
    definition: 'Teguran tertulis resmi dari pengusaha kepada pekerja atas pelanggaran disiplin atau perjanjian kerja yang berlaku berjenjang sebelum dapat dilakukan PHK karena pelanggaran.',
    legalBasis: 'UU No. 27 Tahun 2026 & PP No. 35 Tahun 2021',
  },
  {
    term: 'Tanah Ulayat',
    category: Specialization.PROPERTY,
    definition: 'Bidang tanah yang di atasnya terdapat hak ulayat dari suatu masyarakat hukum adat tertentu yang diakui sepanjang menurut kenyataannya masih ada.',
    legalBasis: 'UU No. 5 Tahun 1960 (UUPA)',
  },
  {
    term: 'Tindak Pidana Pencucian Uang (TPPU)',
    category: Specialization.CRIMINAL,
    definition: 'Perbuatan menyembunyikan atau menyamarkan asal-usul harta kekayaan yang berasal dari hasil tindak pidana agar seolah-olah menjadi harta kekayaan yang sah.',
    legalBasis: 'UU No. 8 Tahun 2010 tentang TPPU',
  },
  {
    term: 'Upah Lembur',
    category: Specialization.LABOR,
    definition: 'Kompensasi tambahan yang wajib dibayarkan pengusaha kepada pekerja yang bekerja melebihi waktu kerja normal atau bekerja pada hari istirahat mingguan/hari libur resmi.',
    legalBasis: 'PP No. 35 Tahun 2021',
  },
  {
    term: 'Visum et Repertum',
    category: Specialization.CRIMINAL,
    definition: 'Keterangan tertulis yang dibuat oleh dokter atas permintaan tertulis penyidik mengenai hasil pemeriksaan medis terhadap manusia (hidup atau mati) sebagai alat bukti surat di pengadilan.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Warkah Tanah',
    category: Specialization.PROPERTY,
    definition: 'Dokumen-dokumen alat pembuktian data fisik dan data yuridis yang telah dipergunakan sebagai dasar pendaftaran suatu bidang tanah di kantor pertanahan.',
    legalBasis: 'PP Pendaftaran Tanah',
  },
  {
    term: 'Hak Kekayaan Intelektual Komunal (KIK)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Kekayaan intelektual yang kepemilikannya bersifat komunal dan bernilai ekonomi dengan menjunjung tinggi nilai moral, sosial, dan budaya bangsa (seperti ekspresi budaya tradisional dan pengetahuan tradisional).',
    legalBasis: 'PP No. 56 Tahun 2022 tentang Kekayaan Intelektual Komunal',
  },
  {
    term: 'Yayasan',
    category: Specialization.CORPORATE,
    definition: 'Badan hukum yang terdiri atas kekayaan yang dipisahkan dan diperuntukkan untuk mencapai tujuan tertentu di bidang sosial, keagamaan, dan kemanusiaan yang tidak mempunyai anggota.',
    legalBasis: 'UU Yayasan',
  },

  // Tambahan dari Sumber JDIHN/BPHN, Hukumonline, KUHAP, KUHPerdata, HTN & Sektor Khusus
  {
    term: 'Aanmaning',
    category: Specialization.CIVIL,
    definition: 'Teguran atau peringatan resmi dari ketua pengadilan kepada pihak yang kalah dalam perkara perdata agar segera melaksanakan putusan pengadilan secara sukarela dalam batas waktu tertentu.',
    legalBasis: 'HIR / RBg (Hukum Acara Perdata)',
  },
  {
    term: 'Actori Incumbit Probatio',
    category: Specialization.CIVIL,
    definition: 'Asas pembuktian perdata bahwa siapa yang mendalilkan atau menggugat sesuatu hak, maka dialah yang wajib membuktikan kebenaran dalilnya.',
    legalBasis: 'KUHPerdata (Pasal 1865) & HIR (Pasal 163)',
  },
  {
    term: 'Akta di Bawah Tangan',
    category: Specialization.CIVIL,
    definition: 'Surat atau perjanjian yang dibuat dan ditandatangani sendiri oleh para pihak tanpa perantaraan pejabat umum (notaris/PPAT), yang memiliki kekuatan pembuktian apabila tanda tangannya diakui.',
    legalBasis: 'KUHPerdata',
  },
  {
    term: 'Akuisisi (Pengambilalihan)',
    category: Specialization.CORPORATE,
    definition: 'Perbuatan hukum yang dilakukan oleh badan hukum atau orang perseorangan untuk mengambil alih saham perseroan yang mengakibatkan beralihnya pengendalian atas perseroan tersebut.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT',
  },
  {
    term: 'Alih Daya (Outsourcing)',
    category: Specialization.LABOR,
    definition: 'Penyerahan sebagian pelaksanaan pekerjaan oleh suatu perusahaan kepada perusahaan penyedia jasa pekerja/alih daya melalui perjanjian pemborongan atau penyediaan jasa pekerja.',
    legalBasis: 'UU Cipta Kerja & PP No. 35 Tahun 2021',
  },
  {
    term: 'Anggaran Dasar (AD)',
    category: Specialization.CORPORATE,
    definition: 'Aturan dasar tertulis suatu perseroan terbatas, yayasan, atau koperasi yang memuat nama, tempat kedudukan, maksud dan tujuan, modal, serta tata cara pengelolaan organ.',
    legalBasis: 'UU Perseroan Terbatas',
  },
  {
    term: 'Asas Kebebasan Berkontrak',
    category: Specialization.CIVIL,
    definition: 'Prinsip hukum perjanjian bahwa setiap orang bebas menentukan isi, bentuk, dan dengan siapa ia membuat perjanjian sepanjang memenuhi syarat sah perjanjian dan tidak melanggar hukum atau kesusilaan.',
    legalBasis: 'KUHPerdata (Pasal 1338)',
  },
  {
    term: 'Asas-Asas Umum Pemerintahan yang Baik (AUPB)',
    category: Specialization.GENERAL,
    definition: 'Prinsip yang digunakan sebagai acuan penggunaan wewenang bagi pejabat pemerintahan dalam mengeluarkan keputusan atau tindakan, meliputi kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, dan keterbukaan.',
    legalBasis: 'UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan',
  },
  {
    term: 'Audi et Alteram Partem',
    category: Specialization.GENERAL,
    definition: 'Asas peradilan yang adil bahwa hakim wajib mendengarkan keterangan, dalil, dan bukti dari kedua belah pihak secara seimbang sebelum memutus perkara.',
    legalBasis: 'UU Kekuasaan Kehakiman',
  },
  {
    term: 'Batal Demi Hukum vs Dapat Dibatalkan',
    category: Specialization.CIVIL,
    definition: 'Batal demi hukum berarti perjanjian dianggap tidak pernah ada sejak awal karena melanggar syarat objektif (sebab halal/hal tertentu); dapat dibatalkan berarti perjanjian sah sampai ada pihak yang memintakan pembatalan ke pengadilan karena cacat syarat subjektif (sepakat/cakap).',
    legalBasis: 'KUHPerdata (Pasal 1320)',
  },
  {
    term: 'Cerai Talak vs Cerai Gugat',
    category: Specialization.FAMILY,
    definition: 'Dalam peradilan agama, cerai talak adalah permohonan perceraian yang diajukan oleh pihak suami, sedangkan cerai gugat adalah gugatan perceraian yang diajukan oleh pihak istri.',
    legalBasis: 'UU Peradilan Agama & Kompilasi Hukum Islam',
  },
  {
    term: 'Corpus Delicti',
    category: Specialization.CRIMINAL,
    definition: 'Objek fisik, jejak, atau barang bukti material yang membuktikan bahwa suatu tindak pidana benar-benar telah terjadi.',
  },
  {
    term: 'Dader',
    category: Specialization.CRIMINAL,
    definition: 'Pelaku utama yang secara langsung melakukan sendiri perbuatan yang memenuhi seluruh unsur tindak pidana.',
    legalBasis: 'KUHP',
  },
  {
    term: 'Deelneming (Penyertaan)',
    category: Specialization.CRIMINAL,
    definition: 'Keterlibatan lebih dari satu orang dalam terjadinya suatu tindak pidana, baik sebagai pelaku, yang menyuruh melakukan, yang turut serta, penganjur, maupun pembantu.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Delegasi Wewenang',
    category: Specialization.GENERAL,
    definition: 'Pelimpahan kewenangan dari badan atau pejabat pemerintahan yang lebih tinggi kepada badan atau pejabat pemerintahan yang lebih rendah dengan tanggung jawab dan tanggung gugat beralih sepenuhnya kepada penerima delegasi.',
    legalBasis: 'UU Administrasi Pemerintahan',
  },
  {
    term: 'Dewan Komisaris',
    category: Specialization.CORPORATE,
    definition: 'Organ Perseroan Terbatas yang bertugas melakukan pengawasan secara umum dan/atau khusus sesuai anggaran dasar serta memberi nasihat kepada Direksi.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT',
  },
  {
    term: 'Direksi',
    category: Specialization.CORPORATE,
    definition: 'Organ Perseroan Terbatas yang berwenang dan bertanggung jawab penuh atas pengurusan perseroan untuk kepentingan perseroan serta mewakili perseroan di dalam maupun di luar pengadilan.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT',
  },
  {
    term: 'Diskresi',
    category: Specialization.GENERAL,
    definition: 'Keputusan dan/atau tindakan yang ditetapkan dan dilakukan oleh pejabat pemerintahan untuk mengatasi persoalan konkret yang dihadapi dalam penyelenggaraan pemerintahan ketika peraturan perundang-undangan belum mengatur atau tidak lengkap.',
    legalBasis: 'UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan',
  },
  {
    term: 'Doen Plegen (Menyuruh Melakukan)',
    category: Specialization.CRIMINAL,
    definition: 'Bentuk penyertaan tindak pidana di mana seseorang menggunakan orang lain sebagai "alat" (yang tidak dapat dipertanggungjawabkan secara pidana) untuk melakukan kejahatan.',
    legalBasis: 'KUHP',
  },
  {
    term: 'Dokumen Elektronik',
    category: Specialization.GENERAL,
    definition: 'Setiap informasi elektronik yang dibuat, diteruskan, dikirimkan, diterima, atau disimpan dalam bentuk analog, digital, elektromagnetik, optikal, atau sejenisnya dan diakui sebagai alat bukti hukum yang sah.',
    legalBasis: 'UU ITE',
  },
  {
    term: 'Fiduciary Duty',
    category: Specialization.CORPORATE,
    definition: 'Kewajiban hukum direksi dan komisaris untuk menjalankan tugas dengan itikad baik, penuh kehati-hatian, loyalitas, dan semata-mata demi kepentingan terbaik perseroan.',
    legalBasis: 'UU Perseroan Terbatas (Pasal 97 & 114)',
  },
  {
    term: 'Girik / Letter C',
    category: Specialization.PROPERTY,
    definition: 'Bukti penguasaan tanah atau catatan pembayaran pajak bumi pada masa lampau yang bukan merupakan sertifikat hak atas tanah, tetapi dapat menjadi petunjuk awal dalam proses pendaftaran tanah.',
    legalBasis: 'UUPA & PP Pendaftaran Tanah',
  },
  {
    term: 'Good Corporate Governance (GCG)',
    category: Specialization.CORPORATE,
    definition: 'Prinsip tata kelola perusahaan yang baik berdasarkan transparansi, akuntabilitas, tanggung jawab, independensi, dan kewajaran.',
  },
  {
    term: 'Hak Angket & Hak Interpelasi',
    category: Specialization.GENERAL,
    definition: 'Hak DPR untuk meminta keterangan kepada pemerintah mengenai kebijakan penting dan strategis (interpelasi), serta hak melakukan penyelidikan terhadap pelaksanaan undang-undang/kebijakan pemerintah yang diduga bertentangan dengan peraturan (angket).',
    legalBasis: 'UUD 1945 & UU MD3',
  },
  {
    term: 'Hak Ekonomi & Hak Moral (Hak Cipta)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    definition: 'Hak ekonomi adalah hak eksklusif pencipta untuk memperoleh manfaat ekonomi atas ciptaan; hak moral adalah hak yang melekat abadi pada pencipta untuk dicantumkan namanya dan melarang perubahan yang merusak kehormatan ciptaan.',
    legalBasis: 'UU No. 28 Tahun 2014 tentang Hak Cipta',
  },
  {
    term: 'Impeachment (Pemakzulan)',
    category: Specialization.GENERAL,
    definition: 'Proses konstitusional pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatannya oleh MPR atas usul DPR setelah melalui putusan Mahkamah Konstitusi.',
    legalBasis: 'UUD 1945 (Pasal 7A & 7B)',
  },
  {
    term: 'In Dubio Pro Reo',
    category: Specialization.CRIMINAL,
    definition: 'Asas hukum pidana bahwa apabila hakim mengalami keragu-raguan yang beralasan mengenai bersalah atau tidaknya terdakwa, maka harus diputuskan hal yang paling menguntungkan bagi terdakwa.',
  },
  {
    term: 'Intervensi (Dalam Perkara Perdata)',
    category: Specialization.CIVIL,
    definition: 'Masuknya pihak ketiga ke dalam suatu perkara perdata yang sedang berlangsung atas inisiatif sendiri atau ditarik salah satu pihak untuk membela kepentingannya (voeging, tussenkomst, atau vrijwaring).',
    legalBasis: 'Hukum Acara Perdata',
  },
  {
    term: 'Joint Venture (Usaha Patungan)',
    category: Specialization.CORPORATE,
    definition: 'Kerja sama usaha antara dua pihak atau lebih (termasuk penanam modal asing dan domestik) yang membentuk badan usaha baru atau perjanjian patungan dengan berbagi modal, risiko, dan keuntungan.',
  },
  {
    term: 'Judex Factie',
    category: Specialization.GENERAL,
    definition: 'Sebutan bagi pengadilan tingkat pertama (Pengadilan Negeri/Agama/TUN) dan tingkat banding (Pengadilan Tinggi) yang berwenang memeriksa fakta dan pembuktian suatu perkara.',
  },
  {
    term: 'Judex Juris',
    category: Specialization.GENERAL,
    definition: 'Sebutan bagi Mahkamah Agung pada tingkat kasasi yang berwenang memeriksa ketepatan penerapan hukum oleh pengadilan di bawahnya, bukan mengulang pemeriksaan fakta.',
  },
  {
    term: 'Keputusan Tata Usaha Negara (KTUN)',
    category: Specialization.GENERAL,
    definition: 'Penetapan tertulis yang dikeluarkan oleh badan atau pejabat tata usaha negara yang berisi tindakan hukum tata usaha negara bersifat konkret, individual, dan final yang menimbulkan akibat hukum bagi seseorang atau badan hukum perdata.',
    legalBasis: 'UU Peradilan Tata Usaha Negara',
  },
  {
    term: 'Koreksi Fiskal',
    category: Specialization.TAX,
    definition: 'Penyesuaian atas laporan keuangan komersial perusahaan menjadi laporan keuangan fiskal sesuai ketentuan undang-undang pajak untuk menghitung besarnya penghasilan kena pajak.',
    legalBasis: 'UU Pajak Penghasilan',
  },
  {
    term: 'KPR (Kredit Pemilikan Rumah)',
    category: Specialization.PROPERTY,
    definition: 'Fasilitas pembiayaan dari bank atau lembaga keuangan untuk pembelian rumah/properti yang umumnya dijaminkan dengan Hak Tanggungan atas sertifikat properti tersebut.',
  },
  {
    term: 'KUHAP (Kitab Undang-Undang Hukum Acara Pidana)',
    category: Specialization.CRIMINAL,
    definition: 'Undang-undang yang mengatur tata cara pelaksanaan hukum pidana formil di Indonesia, mulai dari penyelidikan, penyidikan, penuntutan, pemeriksaan di pengadilan, hingga pelaksanaan putusan.',
    legalBasis: 'UU No. 8 Tahun 1981 (dan pembaruannya)',
  },
  {
    term: 'KUHP (Kitab Undang-Undang Hukum Pidana)',
    category: Specialization.CRIMINAL,
    definition: 'Kitab undang-undang induk hukum pidana materiil Indonesia yang merumuskan perbuatan-perbuatan yang dilarang beserta ancaman sanksi pidananya.',
    legalBasis: 'UU No. 1 Tahun 2023 (KUHP Nasional)',
  },
  {
    term: 'KUHPerdata (Burgerlijk Wetboek)',
    category: Specialization.CIVIL,
    definition: 'Kitab undang-undang pokok hukum perdata di Indonesia yang mengatur tentang orang, kebendaan, perikatan/perjanjian, pembuktian, dan daluwarsa.',
  },
  {
    term: 'Lex Posterior Derogat Legi Priori',
    category: Specialization.GENERAL,
    definition: 'Asas hukum bahwa peraturan perundang-undangan yang lebih baru mengesampingkan peraturan yang lebih lama apabila keduanya memiliki kedudukan yang sederajat.',
  },
  {
    term: 'Lex Specialis Derogat Legi Generali',
    category: Specialization.GENERAL,
    definition: 'Asas penafsiran hukum bahwa peraturan yang bersifat khusus mengesampingkan peraturan yang bersifat umum.',
  },
  {
    term: 'Lex Superior Derogat Legi Inferiori',
    category: Specialization.GENERAL,
    definition: 'Asas tata urutan peraturan bahwa peraturan yang kedudukannya lebih tinggi mengesampingkan peraturan yang lebih rendah apabila bertentangan.',
    legalBasis: 'UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan',
  },
  {
    term: 'Lock Out (Penutupan Perusahaan)',
    category: Specialization.LABOR,
    definition: 'Tindakan pengusaha menolak pekerja/buruh seluruhnya atau sebagian untuk menjalankan pekerjaan sebagai akibat gagalnya perundingan perselisihan hubungan industrial, yang wajib memenuhi syarat undang-undang.',
    legalBasis: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
  },
  {
    term: 'Mogok Kerja',
    category: Specialization.LABOR,
    definition: 'Tindakan pekerja/buruh yang direncanakan dan dilaksanakan secara bersama-sama atau oleh serikat pekerja untuk menghentikan atau memperlambat pekerjaan akibat gagalnya perundingan, yang sah bila diberitahukan sesuai prosedur.',
    legalBasis: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
  },
  {
    term: 'Noodweer (Pembelaan Terpaksa)',
    category: Specialization.CRIMINAL,
    definition: 'Alasan pembenar dalam hukum pidana bagi seseorang yang melakukan perbuatan melawan hukum karena terpaksa membela diri, kehormatan, atau harta benda dari serangan mendadak yang melawan hukum secara proporsional.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Nullum Delictum Nulla Poena Sine Praevia Lege Poenali',
    category: Specialization.CRIMINAL,
    definition: 'Adagium Latin yang menegaskan asas legalitas: tiada suatu perbuatan dapat dipidana kecuali atas kekuatan aturan pidana dalam peraturan perundang-undangan yang telah ada sebelum perbuatan dilakukan.',
    legalBasis: 'KUHP',
  },
  {
    term: 'Onvoldoende Gemotiveerd',
    category: Specialization.GENERAL,
    definition: 'Istilah putusan pengadilan yang pertimbangan hukumnya dinilai tidak cukup atau tidak lengkap, yang sering menjadi alasan Mahkamah Agung membatalkan putusan pengadilan di bawahnya.',
  },
  {
    term: 'Otoritas Jasa Keuangan (OJK)',
    category: Specialization.CORPORATE,
    definition: 'Lembaga independen yang menyelenggarakan sistem pengaturan dan pengawasan terintegrasi terhadap keseluruhan kegiatan di sektor jasa keuangan (perbankan, pasar modal, asuransi, pembiayaan, dan fintech).',
    legalBasis: 'UU OJK & UU P2SK',
  },
  {
    term: 'Pajak Bumi dan Bangunan (PBB)',
    category: Specialization.TAX,
    definition: 'Pajak kebendaan atas kepemilikan, penguasaan, atau pemanfaatan bumi dan/atau bangunan, yang tarif dan nilainya ditentukan berdasarkan NJOP.',
  },
  {
    term: 'Pemaafan Hakim (Rechterlijk Pardon)',
    category: Specialization.CRIMINAL,
    definition: 'Kewenangan hakim dalam KUHP baru untuk memaafkan pelaku tindak pidana yang terbukti bersalah tanpa menjatuhkan pidana atau tindakan dengan mempertimbangkan ringannya perbuatan, keadaan pribadi pelaku, atau rasa keadilan.',
    legalBasis: 'UU No. 1 Tahun 2023 (Pasal 54 ayat 2)',
  },
  {
    term: 'Penggugat & Tergugat',
    category: Specialization.CIVIL,
    definition: 'Penggugat adalah pihak yang mengajukan gugatan ke pengadilan karena merasa hak keperdataannya dilanggar; Tergugat adalah pihak yang ditarik ke pengadilan karena dianggap melanggar hak tersebut.',
  },
  {
    term: 'Pengusaha Kena Pajak (PKP)',
    category: Specialization.TAX,
    definition: 'Pengusaha yang melakukan penyerahan Barang Kena Pajak dan/atau Jasa Kena Pajak yang wajib memungut, menyetor, dan melaporkan PPN sesuai ketentuan perundang-undangan.',
    legalBasis: 'UU PPN',
  },
  {
    term: 'Peraturan Daerah (Perda)',
    category: Specialization.GENERAL,
    definition: 'Peraturan perundang-undangan yang dibentuk oleh DPRD dengan persetujuan bersama kepala daerah (gubernur atau bupati/wali kota) untuk menyelenggarakan otonomi daerah.',
  },
  {
    term: 'Peraturan Pemerintah (PP)',
    category: Specialization.GENERAL,
    definition: 'Peraturan perundang-undangan yang ditetapkan oleh Presiden untuk menjalankan undang-undang sebagaimana mestinya.',
    legalBasis: 'UUD 1945 (Pasal 5 ayat 2)',
  },
  {
    term: 'Peraturan Pemerintah Pengganti Undang-Undang (Perpu)',
    category: Specialization.GENERAL,
    definition: 'Peraturan setingkat undang-undang yang ditetapkan oleh Presiden dalam hal ihwal kegentingan yang memaksa, yang harus mendapat persetujuan DPR pada masa sidang berikutnya.',
    legalBasis: 'UUD 1945 (Pasal 22)',
  },
  {
    term: 'Perlindungan Data Pribadi (PDP)',
    category: Specialization.GENERAL,
    definition: 'Keseluruhan upaya untuk melindungi data pribadi dalam rangkaian pemrosesan guna menjamin hak konstitusional subjek data pribadi dari penyalahgunaan atau kebocoran.',
    legalBasis: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi',
  },
  {
    term: 'Petitum & Posita',
    category: Specialization.CIVIL,
    definition: 'Posita (fundamentum petendi) adalah uraian duduk perkara dan dasar hukum dalam surat gugatan; Petitum adalah bagian akhir gugatan yang berisi tuntutan spesifik yang dimohonkan agar diputus oleh hakim.',
  },
  {
    term: 'Pidana Kerja Sosial',
    category: Specialization.CRIMINAL,
    definition: 'Jenis pidana pokok baru dalam KUHP Nasional sebagai alternatif pidana penjara singkat bagi pelaku tindak pidana tertentu dengan mewajibkan kerja sosial yang bermanfaat bagi masyarakat tanpa upah.',
    legalBasis: 'UU No. 1 Tahun 2023',
  },
  {
    term: 'Pledoi (Nota Pembelaan)',
    category: Specialization.CRIMINAL,
    definition: 'Naskah pembelaan yang diajukan oleh terdakwa dan/atau penasihat hukumnya di persidangan pidana setelah Jaksa Penuntut Umum membacakan surat tuntutan (requisitoir).',
    legalBasis: 'KUHAP',
  },
  {
    term: 'PPJB (Perjanjian Pengikatan Jual Beli)',
    category: Specialization.PROPERTY,
    definition: 'Perjanjian awal antara penjual/pengembang dan pembeli properti sebelum penandatanganan Akta Jual Beli (AJB) di hadapan PPAT, misalnya karena sertifikat masih dalam proses pemecahan atau pelunasan bertahap.',
  },
  {
    term: 'Prodeo (Berperkara Secara Cuma-Cuma)',
    category: Specialization.GENERAL,
    definition: 'Pembebasan biaya perkara di pengadilan bagi warga masyarakat tidak mampu yang dibuktikan dengan surat keterangan tidak mampu dan disetujui ketua pengadilan.',
    legalBasis: 'Perma tentang Pedoman Pelaksanaan Pelayanan Hukum Bagi Masyarakat Tidak Mampu',
  },
  {
    term: 'Putusan Bebas (Vrijspraak) vs Lepas (Onslag)',
    category: Specialization.CRIMINAL,
    definition: 'Putusan bebas (vrijspraak) dijatuhkan apabila perbuatan terdakwa tidak terbukti secara sah dan meyakinkan di persidangan; putusan lepas (onslag) dijatuhkan bila perbuatan terbukti, tetapi perbuatan tersebut bukan merupakan tindak pidana.',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Rapat Umum Pemegang Saham (RUPS)',
    category: Specialization.CORPORATE,
    definition: 'Organ Perseroan Terbatas yang memegang kekuasaan tertinggi dan mempunyai segala wewenang yang tidak diberikan kepada Direksi atau Dewan Komisaris.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT',
  },
  {
    term: 'Rekonvensi (Gugat Balik)',
    category: Specialization.CIVIL,
    definition: 'Gugatan balik yang diajukan oleh tergugat terhadap penggugat dalam perkara perdata yang sama yang sedang diperiksa di pengadilan.',
  },
  {
    term: 'Res Judicata Pro Veritate Habetur',
    category: Specialization.GENERAL,
    definition: 'Asas hukum bahwa setiap putusan hakim yang telah dijatuhkan harus dianggap benar hingga ada putusan pengadilan yang lebih tinggi yang membatalkannya.',
  },
  {
    term: 'Residivis (Pengulangan Tindak Pidana)',
    category: Specialization.CRIMINAL,
    definition: 'Seseorang yang mengulangi melakukan tindak pidana setelah sebelumnya pernah dijatuhi pidana yang telah berkekuatan hukum tetap, yang dapat memperberat ancaman pidana.',
    legalBasis: 'KUHP',
  },
  {
    term: 'Saksi Mahkota (Kroongetuige)',
    category: Specialization.CRIMINAL,
    definition: 'Tersangka atau terdakwa dalam suatu tindak pidana yang dilakukan secara bersama-sama yang dijadikan saksi untuk membuktikan kesalahan terdakwa lain dalam perkara yang dipisah (splitsing).',
  },
  {
    term: 'Sertifikat Laik Fungsi (SLF)',
    category: Specialization.PROPERTY,
    definition: 'Sertifikat yang diterbitkan oleh pemerintah daerah untuk menyatakan kelaikan fungsi suatu bangunan gedung sebelum dapat dimanfaatkan sesuai izin PBG.',
    legalBasis: 'PP No. 16 Tahun 2021',
  },
  {
    term: 'Surat Ketetapan Pajak (SKP)',
    category: Specialization.TAX,
    definition: 'Surat ketetapan yang diterbitkan Direktorat Jenderal Pajak berupa SKPKB (Kurang Bayar), SKPKBT, SKPN (Nihil), atau SKPLB (Lebih Bayar) berdasarkan hasil pemeriksaan pajak.',
    legalBasis: 'UU KUP',
  },
  {
    term: 'Tanda Tangan Elektronik Tersertifikasi',
    category: Specialization.CORPORATE,
    definition: 'Tanda tangan elektronik yang dibuat menggunakan jasa Penyelenggara Sertifikasi Elektronik (PSrE) yang diakui Kemenkomdigi dan memiliki kekuatan pembuktian kuat dalam kontrak digital.',
    legalBasis: 'UU ITE & PP PSTE',
  },
  {
    term: 'Terpidana',
    category: Specialization.CRIMINAL,
    definition: 'Seseorang yang dipidana berdasarkan putusan pengadilan yang telah memperoleh kekuatan hukum tetap (inkracht).',
    legalBasis: 'KUHAP',
  },
  {
    term: 'Tindak Pidana Korupsi (Tipikor)',
    category: Specialization.CRIMINAL,
    definition: 'Perbuatan melawan hukum memperkaya diri sendiri/orang lain/korporasi yang merugikan keuangan negara atau perekonomian negara, termasuk suap, gratifikasi, dan pemerasan dalam jabatan.',
    legalBasis: 'UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001',
  },
  {
    term: 'Tindak Pidana Kekerasan Seksual (TPKS)',
    category: Specialization.CRIMINAL,
    definition: 'Segala perbuatan yang memenuhi unsur pelecehan seksual nonfisik maupun fisik, pemaksaan kontrasepsi/perkawinan, penyiksaan seksual, eksploitasi seksual, dan kekerasan seksual berbasis elektronik.',
    legalBasis: 'UU No. 12 Tahun 2022 tentang TPKS',
  },
  {
    term: 'Uang Penggantian Hak (UPH)',
    category: Specialization.LABOR,
    definition: 'Hak pekerja yang mengalami PHK meliputi cuti tahunan yang belum diambil dan belum gugur, biaya pulang ke tempat asal pekerja, serta hal lain yang ditetapkan dalam perjanjian kerja atau PKB.',
    legalBasis: 'PP No. 35 Tahun 2021',
  },
  {
    term: 'Ultra Vires',
    category: Specialization.CORPORATE,
    definition: 'Tindakan direksi atau organ perseroan yang melampaui batas kewenangan atau maksud dan tujuan perseroan sebagaimana tercantum dalam anggaran dasar.',
    legalBasis: 'Doktrin Hukum Perusahaan & UU PT',
  },
  {
    term: 'Unus Testis Nullus Testis',
    category: Specialization.CRIMINAL,
    definition: 'Asas pembuktian bahwa keterangan satu orang saksi saja tanpa didukung alat bukti lain tidak cukup untuk membuktikan kesalahan terdakwa.',
    legalBasis: 'KUHAP (Pasal 185 ayat 2)',
  },
  {
    term: 'Verzet (Perlawanan)',
    category: Specialization.CIVIL,
    definition: 'Upaya hukum perlawanan yang diajukan oleh pihak tergugat terhadap putusan verstek (putusan tanpa hadirnya tergugat) atau perlawanan pihak ketiga (derden verzet) terhadap sita/eksekusi.',
    legalBasis: 'Hukum Acara Perdata',
  },

  // Istilah Latin, Belanda & Doktrin Hukum Penting (Populer di Pengadilan & Kuliah Hukum)
  {
    term: 'A Quo & Ad Quem',
    category: Specialization.GENERAL,
    definition: 'Istilah untuk membedakan pengadilan asal yang putusannya dimintakan banding/kasasi (judex a quo) dengan pengadilan tingkat lebih tinggi yang memeriksa upaya hukum tersebut (judex ad quem).',
    legalBasis: 'Hukum Acara Indonesia',
  },
  {
    term: 'Actus Reus',
    category: Specialization.CRIMINAL,
    definition: 'Unsur perbuatan fisik atau tindakan nyata yang melanggar hukum pidana (berpasangan dengan mens rea sebagai niat jahat).',
    legalBasis: 'Doktrin Hukum Pidana',
  },
  {
    term: 'Ad Hoc',
    category: Specialization.GENERAL,
    definition: 'Dibentuk atau ditunjuk secara khusus untuk menangani satu tujuan, perkara, atau jangka waktu tertentu saja (misalnya Hakim Ad Hoc Tipikor atau Pengadilan HAM Ad Hoc).',
  },
  {
    term: 'Bona Fide (Itikad Baik)',
    category: Specialization.CIVIL,
    definition: 'Sikap jujur, tulus, dan tanpa niat menipu atau merugikan pihak lain dalam membuat maupun melaksanakan perjanjian atau transaksi hukum.',
    legalBasis: 'KUHPerdata (Pasal 1338 ayat 3)',
  },
  {
    term: 'Business Judgment Rule (BJR)',
    category: Specialization.CORPORATE,
    definition: 'Doktrin hukum perusahaan bahwa direksi tidak dapat dipertanggungjawabkan secara pribadi atas kerugian bisnis perusahaan sepanjang keputusan diambil dengan itikad baik, kehati-hatian, tanpa benturan kepentingan, dan wajar.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT (Pasal 97 ayat 5)',
  },
  {
    term: 'Caveat Emptor',
    category: Specialization.CIVIL,
    definition: 'Prinsip dalam jual beli bahwa pembeli bertanggung jawab memeriksa kondisi dan legalitas barang/objek sebelum membeli.',
  },
  {
    term: 'Cogitationis Poenam Nemo Patitur',
    category: Specialization.CRIMINAL,
    definition: 'Asas hukum pidana bahwa tidak seorang pun dapat dipidana hanya karena pikiran, niat batin, atau kehendaknya semata sebelum diwujudkan dalam perbuatan nyata.',
    legalBasis: 'Doktrin Hukum Pidana',
  },
  {
    term: 'Concursus (Perbarengan Tindak Pidana)',
    category: Specialization.CRIMINAL,
    definition: 'Keadaan ketika seseorang melakukan lebih dari satu tindak pidana sekaligus sebelum salah satunya dijatuhi putusan berkekuatan hukum tetap (concursus idealis, realis, atau perbuatan berlanjut).',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Conditio Sine Qua Non',
    category: Specialization.CRIMINAL,
    definition: 'Teori sebab-akibat (kausalitas) bahwa suatu kondisi dianggap sebagai sebab dari akibat apabila tanpa kondisi tersebut akibat itu tidak akan terjadi.',
    legalBasis: 'Doktrin Hukum Pidana & Perdata',
  },
  {
    term: 'Contempt of Court',
    category: Specialization.GENERAL,
    definition: 'Perbuatan merendahkan kehormatan, kewibawaan, atau martabat pengadilan serta mengganggu jalannya proses peradilan.',
    legalBasis: 'UU Mahkamah Agung & RUU/Doktrin Peradilan',
  },
  {
    term: 'Culpa (Kealpaan / Kelalaian)',
    category: Specialization.CRIMINAL,
    definition: 'Kesalahan berupa kurang hati-hati, lalai, atau teledor sehingga menimbulkan akibat yang dilarang undang-undang meskipun tidak ada niat sengaja.',
    legalBasis: 'KUHP & KUHPerdata',
  },
  {
    term: 'De Jure & De Facto',
    category: Specialization.GENERAL,
    definition: 'De jure berarti sah secara hukum tertulis/formal; de facto berarti keadaan yang benar-benar terjadi dalam kenyataan di lapangan meski belum tentu tercatat secara resmi.',
  },
  {
    term: 'Dolus (Kesengajaan)',
    category: Specialization.CRIMINAL,
    definition: 'Sikap batin pelaku yang menghendaki dan mengetahui perbuatan serta akibat tindak pidana yang dilakukannya (dolus directus, dolus eventualis).',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Dwangsom (Uang Paksa)',
    category: Specialization.CIVIL,
    definition: 'Sejumlah uang yang ditetapkan hakim dalam putusan perdata untuk dibayar tergugat setiap hari/kali ia lalai memenuhi hukuman pokok non-uang.',
    legalBasis: 'Rv (Reglement op de Rechtsvordering) & Yurisprudensi',
  },
  {
    term: 'Erga Omnes',
    category: Specialization.GENERAL,
    definition: 'Berlaku dan mengikat terhadap semua orang/umum (misalnya putusan Mahkamah Konstitusi yang menguji undang-undang bersifat final dan erga omnes).',
    legalBasis: 'UU Mahkamah Konstitusi',
  },
  {
    term: 'Error in Persona',
    category: Specialization.CIVIL,
    definition: 'Kekeliruan mengenai subjek/pihak yang ditarik sebagai tergugat dalam gugatan perdata (kurang pihak atau salah sasaran), atau kekeliruan identitas orang dalam perkara pidana.',
    legalBasis: 'Hukum Acara Perdata & Pidana',
  },
  {
    term: 'Ex Gratia',
    category: Specialization.GENERAL,
    definition: 'Pemberian atau pembayaran sukarela atas dasar belas kasih atau kebijakan (bukan karena kewajiban hukum), misalnya kompensasi tertentu tanpa mengakui kesalahan hukum.',
  },
  {
    term: 'Ex Officio',
    category: Specialization.GENERAL,
    definition: 'Kewenangan atau tindakan yang dilakukan seseorang atau hakim semata-mata karena jabatannya tanpa harus ada permohonan dari pihak lain.',
  },
  {
    term: 'Ex Post Facto',
    category: Specialization.CRIMINAL,
    definition: 'Peraturan yang dibuat belakangan untuk memidana atau memperberat hukuman atas perbuatan yang sudah terjadi sebelum peraturan tersebut berlaku.',
  },
  {
    term: 'Exceptio Non Adimpleti Contractus',
    category: Specialization.CIVIL,
    definition: 'Tangkisan dalam perjanjian timbal balik bahwa suatu pihak berhak menunda pemenuhan prestasinya karena pihak lawan belum memenuhi prestasinya terlebih dahulu.',
    legalBasis: 'Doktrin Hukum Perjanjian & KUHPerdata',
  },
  {
    term: 'Fiat Justitia Ruat Caelum',
    category: Specialization.GENERAL,
    definition: 'Adagium hukum yang berarti "hendaklah keadilan ditegakkan, walaupun langit akan runtuh", yang menegaskan supremasi keadilan di atas tekanan apa pun.',
  },
  {
    term: 'Habeas Corpus',
    category: Specialization.CRIMINAL,
    definition: 'Prinsip perlindungan hak asasi agar seseorang yang ditahan berhak menuntut pemeriksaan di hadapan hakim untuk menguji sah atau tidaknya penahanannya (di Indonesia diwujudkan melalui Praperadilan).',
    legalBasis: 'KUHAP (Bab Praperadilan)',
  },
  {
    term: 'Ignorantia Juris Non Excusat',
    category: Specialization.GENERAL,
    definition: 'Asas fiksi hukum bahwa ketidaktahuan seseorang terhadap adanya undang-undang tidak dapat dijadikan alasan pemaaf untuk membebaskannya dari tanggung jawab hukum.',
  },
  {
    term: 'Ius Constitutum & Ius Constituendum',
    category: Specialization.GENERAL,
    definition: 'Ius constitutum adalah hukum positif yang sedang berlaku saat ini; ius constituendum adalah hukum yang dicita-citakan atau sedang dirancang untuk berlaku di masa depan.',
  },
  {
    term: 'Lex Certa & Lex Stricta',
    category: Specialization.CRIMINAL,
    definition: 'Prinsip bahwa rumusan delik pidana harus dirumuskan secara jelas dan tegas (lex certa) serta ditafsirkan secara ketat tanpa analogi yang merugikan terdakwa (lex stricta).',
    legalBasis: 'KUHP Nasional (UU No. 1 Tahun 2023)',
  },
  {
    term: 'Lis Pendens (Litispendens)',
    category: Specialization.CIVIL,
    definition: 'Eksepsi atau keadaan ketika perkara yang sama (subjek, objek, dan dasar gugatan sama) sedang diperiksa di pengadilan lain sehingga tidak boleh diperiksa dua kali secara bersamaan.',
    legalBasis: 'Hukum Acara Perdata',
  },
  {
    term: 'Locus Delicti',
    category: Specialization.CRIMINAL,
    definition: 'Tempat terjadinya suatu tindak pidana yang menentukan pengadilan negeri mana yang berwenang mengadili perkara tersebut (kompetensi relatif).',
    legalBasis: 'KUHAP (Pasal 84)',
  },
  {
    term: 'Mala Fide (Itikad Buruk)',
    category: Specialization.CIVIL,
    definition: 'Niat tidak jujur, curang, atau beritikad buruk dalam mengajukan permohonan, pendaftaran merek, atau pelaksanaan perjanjian untuk merugikan pihak lain.',
  },
  {
    term: 'Mens Rea',
    category: Specialization.CRIMINAL,
    definition: 'Unsur niat jahat atau sikap batin yang dapat dicela pada diri pelaku saat melakukan tindak pidana (kesengajaan atau kelalaian sebagai syarat pertanggungjawaban pidana).',
    example: 'Dalam hukum pidana, pelaku tidak hanya dinilai dari perbuatannya (actus reus), tetapi juga mens rea atau niat jahatnya.',
    legalBasis: 'Doktrin Hukum Pidana & Asas Tiada Pidana Tanpa Kesalahan',
  },
  {
    term: 'Mutatis Mutandis',
    category: Specialization.GENERAL,
    definition: 'Frasa hukum yang berarti "dengan perubahan-perubahan yang diperlukan sesuai konteks", digunakan saat menerapkan aturan satu ketentuan ke situasi lain.',
  },
  {
    term: 'Nemo Judex in Causa Sua',
    category: Specialization.GENERAL,
    definition: 'Asas ketidakberpihakan bahwa tidak seorang pun boleh menjadi hakim atas perkaranya sendiri atau perkara yang melibatkan kepentingannya.',
    legalBasis: 'UU Kekuasaan Kehakiman',
  },
  {
    term: 'Obiter Dictum & Ratio Decidendi',
    category: Specialization.GENERAL,
    definition: 'Ratio decidendi adalah pertimbangan hukum inti yang menjadi dasar putusan hakim; obiter dictum adalah pendapat/catatan tambahan hakim yang bukan penentu utama putusan.',
  },
  {
    term: 'Obscuur Libel',
    category: Specialization.CIVIL,
    definition: 'Cacat formil surat gugatan karena isinya kabur, tidak jelas objek sengketanya, atau terdapat pertentangan antara posita dan petitum sehingga gugatan dapat dinyatakan tidak dapat diterima (NO).',
    legalBasis: 'Hukum Acara Perdata & Yurisprudensi MA',
  },
  {
    term: 'Onrechtmatige Overheidsdaad (OOD)',
    category: Specialization.GENERAL,
    definition: 'Perbuatan melawan hukum yang dilakukan oleh badan atau pejabat pemerintahan (penguasa) yang merugikan warga negara.',
    legalBasis: 'Perma No. 2 Tahun 2019 & UU Administrasi Pemerintahan',
  },
  {
    term: 'Parate Executie',
    category: Specialization.CIVIL,
    definition: 'Kewenangan kreditur pemegang hak jaminan (seperti Hak Tanggungan atau Fidusia) untuk menjual langsung objek jaminan melalui lelang umum tanpa melalui proses gugatan ke pengadilan bila debitur wanprestasi.',
    legalBasis: 'UU Hak Tanggungan & UU Jaminan Fidusia',
  },
  {
    term: 'Piercing the Corporate Veil',
    category: Specialization.CORPORATE,
    definition: 'Doktrin penyingkapan tirai perusahaan yang memungkinkan tanggung jawab pribadi pemegang saham, direksi, atau komisaris menembus batas badan hukum PT apabila terjadi itikad buruk atau penyalahgunaan PT.',
    legalBasis: 'UU No. 40 Tahun 2007 tentang PT (Pasal 3 ayat 2)',
  },
  {
    term: 'Prima Facie',
    category: Specialization.GENERAL,
    definition: 'Bukti atau dugaan awal yang tampak cukup kuat pada pandangan pertama untuk memproses suatu perkara, sepanjang belum dibantah oleh bukti lawan.',
  },
  {
    term: 'Quid Pro Quo',
    category: Specialization.GENERAL,
    definition: 'Sesuatu yang diberikan atau dilakukan sebagai imbalan langsung atas sesuatu yang lain (dalam konteks korupsi atau pelecehan kekuasaan sering merujuk pada pertukaran imbalan tidak sah).',
  },
  {
    term: 'Rechtsstaat (Negara Hukum)',
    category: Specialization.GENERAL,
    definition: 'Konsep negara hukum (tradisi Eropa Kontinental/Civil Law seperti Indonesia) di mana kekuasaan negara dibatasi oleh hukum, menjunjung hak asasi, pemisahan kekuasaan, dan peradilan administrasi.',
    legalBasis: 'UUD 1945 (Pasal 1 ayat 3)',
  },
  {
    term: 'Res Ipsa Loquitur',
    category: Specialization.CIVIL,
    definition: 'Doktrin bahwa "fakta berbicara dengan sendirinya", yakni keadaan kerugian tertentu secara logis menunjukkan adanya kelalaian tanpa perlu pembuktian teknis yang rumit.',
  },
  {
    term: 'Restitutio in Integrum',
    category: Specialization.CIVIL,
    definition: 'Prinsip pemulihan atau pengembalian keadaan pihak yang dirugikan ke posisi semula sebelum terjadinya pelanggaran hukum atau pembatalan perjanjian.',
  },
  {
    term: 'Status Quo',
    category: Specialization.GENERAL,
    definition: 'Keadaan atau posisi hukum yang ada saat ini sebelum terjadinya perubahan atau sebelum keluarnya putusan pengadilan yang berkekuatan hukum tetap.',
  },
  {
    term: 'Strafbaar Feit',
    category: Specialization.CRIMINAL,
    definition: 'Istilah bahasa Belanda untuk tindak pidana atau peristiwa pidana, yakni perbuatan manusia yang memenuhi rumusan undang-undang pidana dan bersifat melawan hukum.',
    legalBasis: 'Doktrin Hukum Pidana (Prof. Moeljatno)',
  },
  {
    term: 'Sub Judice',
    category: Specialization.GENERAL,
    definition: 'Status suatu perkara yang sedang dalam proses pemeriksaan pengadilan sehingga komentar publik tidak boleh memengaruhi independensi hakim.',
  },
  {
    term: 'Sui Generis',
    category: Specialization.GENERAL,
    definition: 'Bersifat khas atau unik dalam jenisnya sendiri sehingga tidak dapat disamakan sepenuhnya dengan kategori hukum umum yang sudah ada.',
  },
  {
    term: 'Tempus Delicti',
    category: Specialization.CRIMINAL,
    definition: 'Waktu terjadinya suatu tindak pidana yang penting untuk menentukan berlakunya undang-undang (asas legalitas), daluwarsa penuntutan, serta usia pelaku.',
    legalBasis: 'KUHP & KUHAP',
  },
  {
    term: 'Toerekeningsvatbaarheid (Kemampuan Bertanggung Jawab)',
    category: Specialization.CRIMINAL,
    definition: 'Kemampuan jiwa pelaku tindak pidana untuk memahami nilai perbuatannya dan menentukan kehendaknya secara sadar sebagai syarat penjatuhan pidana.',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
  {
    term: 'Ultra Petita',
    category: Specialization.CIVIL,
    definition: 'Putusan hakim yang mengabulkan melebihi apa yang dituntut (petitum) oleh penggugat dalam surat gugatannya, yang pada asasnya dilarang dalam hukum acara perdata kecuali pengecualian tertentu.',
    legalBasis: 'HIR (Pasal 178 ayat 3) & RBg (Pasal 189 ayat 3)',
  },
  {
    term: 'Voorlopige Hechtenis (Penahanan Sementara)',
    category: Specialization.CRIMINAL,
    definition: 'Penahanan terhadap tersangka atau terdakwa selama proses penyidikan, penuntutan, atau pemeriksaan di pengadilan dengan syarat objektif dan subjektif menurut KUHAP.',
    legalBasis: 'KUHAP (Pasal 20–21)',
  },
  {
    term: 'Wederrechtelijkheid (Sifat Melawan Hukum)',
    category: Specialization.CRIMINAL,
    definition: 'Unsur bahwa suatu perbuatan bertentangan dengan hukum tertulis (melawan hukum formil) atau norma kepatutan/keadilan masyarakat (melawan hukum materiil).',
    legalBasis: 'KUHP & UU No. 1 Tahun 2023',
  },
];

export interface GlossarySource {
  title: string;
  note: string;
  url?: string;
}

export const GLOSSARY_SOURCES: GlossarySource[] = [
  {
    title: 'Glosarium JDIHN, Badan Pembinaan Hukum Nasional (BPHN) Kementerian Hukum RI',
    note: 'Rujukan istilah hukum nasional beserta definisi perundang-undangan Indonesia.',
    url: 'https://jdihn.go.id',
  },
  {
    title: 'Portal Peraturan Perundang-undangan RI (peraturan.go.id)',
    note: 'Teks resmi UUD 1945, UU, Perpu, PP, Perpres, dan Peraturan Menteri (termasuk UU No. 1 Tahun 2023 tentang KUHP Nasional, KUHAP, KUHPerdata, UU PT, UU Cipta Kerja, UU ITE, UU PDP, UUPA, UU KUP, UU HKI).',
    url: 'https://peraturan.go.id',
  },
  {
    title: 'JDIH Mahkamah Agung Republik Indonesia & Direktori Putusan',
    note: 'Yurisprudensi, Peraturan Mahkamah Agung (Perma e-Court, Mediasi, Gugatan Sederhana), serta istilah hukum acara peradilan Indonesia.',
    url: 'https://jdih.mahkamahagung.go.id',
  },
  {
    title: 'Mahkamah Konstitusi Republik Indonesia',
    note: 'Putusan pengujian undang-undang terhadap UUD 1945 dan istilah hukum tata negara.',
    url: 'https://www.mahkamahkonstitusi.go.id',
  },
  {
    title: 'Direktorat Jenderal Kekayaan Intelektual (DJKI), Kementerian ATR/BPN, & Direktorat Jenderal Pajak (DJP)',
    note: 'Istilah resmi di bidang kekayaan intelektual (Merek, Paten, Hak Cipta), pertanahan (SHM, HGB, Sertipikat-el), dan perpajakan (NPWP, PKP, SPT, PPh, PPN).',
  },
  {
    title: 'Literatur & Kamus Hukum Indonesia (Doktrin Pakar & Adagium Latin/Belanda)',
    note: 'Rujukan doktrin hukum pidana, perdata, perusahaan, dan tata negara (antara lain karya Prof. Moeljatno, Prof. R. Subekti, Prof. Sudikno Mertokusumo, Prof. Satjipto Rahardjo, serta Kamus Hukum & Black’s Law Dictionary untuk istilah umum/Latin).',
  },
];

export default GLOSSARY_TERMS;
