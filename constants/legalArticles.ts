import { Specialization } from '../types';

export interface CuratedLawArticle {
  id: string;
  pasal: string;
  lawName: string;
  lawShort: string;
  year: number;
  category: Specialization;
  topic: string;
  officialTextSummary: string;
  explanation: string;
  caseExample: string;
  status: 'Berlaku' | 'Diubah / Sebagian Dicabut' | 'Transisi';
  officialUrl: string;
}

/**
 * Kumpulan pasal populer dan fundamental dalam hukum positif Indonesia.
 * Disusun secara akurat sebagai referensi edukatif (bukan nasihat hukum).
 * Untuk naskah otentik lengkap, selalu rujuk Lembaran Negara di peraturan.go.id.
 */
export const CURATED_LAW_ARTICLES: CuratedLawArticle[] = [
  {
    id: 'uud-1945-pasal-1-ayat-3',
    pasal: 'Pasal 1 ayat (3)',
    lawName: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    lawShort: 'UUD 1945',
    year: 1945,
    category: Specialization.GENERAL,
    topic: 'Indonesia sebagai Negara Hukum',
    officialTextSummary: 'Negara Indonesia adalah negara hukum.',
    explanation:
      'Menegaskan bahwa penyelenggaraan kekuasaan negara di Indonesia tunduk pada hukum (rechtsstaat), bukan semata pada kekuasaan, serta menjamin perlindungan hak asasi dan peradilan yang merdeka.',
    caseExample:
      'Warga negara yang merasa dirugikan oleh keputusan pejabat pemerintah dapat menggugat Keputusan Tata Usaha Negara tersebut ke PTUN karena pejabat pun tunduk pada hukum.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'kuhperdata-pasal-1320',
    pasal: 'Pasal 1320',
    lawName: 'Kitab Undang-Undang Hukum Perdata (Burgerlijk Wetboek, Staatsblad 1847 No. 23)',
    lawShort: 'KUHPerdata',
    year: 1847,
    category: Specialization.CIVIL,
    topic: 'Empat Syarat Sahnya Perjanjian',
    officialTextSummary:
      'Supaya terjadi persetujuan yang sah, perlu dipenuhi empat syarat: (1) kesepakatan mereka yang mengikatkan dirinya; (2) kecakapan untuk membuat suatu perikatan; (3) suatu pokok persoalan tertentu; (4) suatu sebab yang tidak terlarang.',
    explanation:
      'Syarat 1 dan 2 disebut syarat subjektif (bila dilanggar, perjanjian dapat dimintakan pembatalan). Syarat 3 dan 4 disebut syarat objektif (bila dilanggar, perjanjian batal demi hukum sejak awal).',
    caseExample:
      'Kontrak kerja sama bisnis yang ditandatangani oleh anak di bawah umur tanpa wali dapat dimintakan pembatalan karena tidak memenuhi syarat kecakapan, sedangkan perjanjian jual beli barang ilegal batal demi hukum.',
    status: 'Berlaku',
    officialUrl: 'https://jdih.mahkamahagung.go.id',
  },
  {
    id: 'kuhperdata-pasal-1338',
    pasal: 'Pasal 1338',
    lawName: 'Kitab Undang-Undang Hukum Perdata (Burgerlijk Wetboek, Staatsblad 1847 No. 23)',
    lawShort: 'KUHPerdata',
    year: 1847,
    category: Specialization.CIVIL,
    topic: 'Asas Kebebasan Berkontrak & Pakta Sunt Servanda',
    officialTextSummary:
      'Semua persetujuan yang dibuat sesuai dengan undang-undang berlaku sebagai undang-undang bagi mereka yang membuatnya. Persetujuan itu tidak dapat ditarik kembali selain dengan kesepakatan kedua belah pihak, atau karena alasan yang ditentukan undang-undang, dan harus dilaksanakan dengan itikad baik.',
    explanation:
      'Sekali suatu kontrak sah ditandatangani, para pihak terikat secara hukum untuk menaatinya dan tidak dapat membatalkannya secara sepihak tanpa alasan sah.',
    caseExample:
      'Seorang vendor tidak dapat menaikkan harga proyek secara sepihak di tengah jalan jika dalam kontrak harga sudah disepakati tetap, kecuali disepakati bersama melalui adendum.',
    status: 'Berlaku',
    officialUrl: 'https://jdih.mahkamahagung.go.id',
  },
  {
    id: 'kuhperdata-pasal-1243',
    pasal: 'Pasal 1243',
    lawName: 'Kitab Undang-Undang Hukum Perdata (Burgerlijk Wetboek, Staatsblad 1847 No. 23)',
    lawShort: 'KUHPerdata',
    year: 1847,
    category: Specialization.CIVIL,
    topic: 'Penggantian Biaya, Rugi, dan Bunga Akibat Wanprestasi',
    officialTextSummary:
      'Penggantian biaya, kerugian dan bunga karena tak dipenuhinya suatu perikatan mulai diwajibkan, bila debitur, walaupun telah dinyatakan lalai, tetap lalai untuk memenuhi perikatan itu, atau jika sesuatu yang harus diberikan atau dilakukannya hanya dapat diberikan atau dilakukannya dalam waktu yang melampaui waktu yang telah ditentukan.',
    explanation:
      'Menjadi dasar gugatan wanprestasi (ingkar janji). Biasanya didahului dengan surat teguran resmi (somasi) untuk membuktikan pihak lawan telah dinyatakan lalai.',
    caseExample:
      'Pemasok bahan bangunan terlambat mengirim barang melewati batas waktu kontrak dan mengabaikan somasi sehingga proyek pembeli terhenti; pembeli dapat menuntut pemenuhan kontrak sekaligus ganti rugi.',
    status: 'Berlaku',
    officialUrl: 'https://jdih.mahkamahagung.go.id',
  },
  {
    id: 'kuhperdata-pasal-1365',
    pasal: 'Pasal 1365',
    lawName: 'Kitab Undang-Undang Hukum Perdata (Burgerlijk Wetboek, Staatsblad 1847 No. 23)',
    lawShort: 'KUHPerdata',
    year: 1847,
    category: Specialization.CIVIL,
    topic: 'Perbuatan Melawan Hukum (PMH)',
    officialTextSummary:
      'Tiap perbuatan yang melanggar hukum dan membawa kerugian kepada orang lain, mewajibkan orang yang menimbulkan kerugian itu karena kesalahannya untuk menggantikan kerugian tersebut.',
    explanation:
      'Berbeda dari wanprestasi yang berasal dari kontrak, PMH terjadi karena pelanggaran hukum, hak orang lain, atau kepatutan yang menimbulkan kerugian nyata akibat kesalahan pelaku.',
    caseExample:
      'Pembangunan gedung di sebelah rumah warga dilakukan tanpa pengaman memadai sehingga dinding rumah tetangga retak; pemilik rumah dapat menggugat ganti rugi atas dasar PMH meski tidak ada kontrak dengan pengembang.',
    status: 'Berlaku',
    officialUrl: 'https://jdih.mahkamahagung.go.id',
  },
  {
    id: 'kuhp-baru-pasal-54',
    pasal: 'Pasal 54 ayat (2)',
    lawName: 'Undang-Undang Nomor 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana',
    lawShort: 'UU No. 1 Tahun 2023 (KUHP Baru)',
    year: 2023,
    category: Specialization.CRIMINAL,
    topic: 'Pemaafan Hakim (Rechterlijk Pardon)',
    officialTextSummary:
      'Ringannya perbuatan, keadaan pribadi pelaku, atau keadaan pada waktu dilakukan tindak pidana serta yang terjadi kemudian dapat dijadikan dasar pertimbangan untuk tidak menjatuhkan pidana atau tidak mengenakan tindakan dengan mempertimbangkan segi keadilan dan kemanusiaan.',
    explanation:
      'Memperkenalkan konsep pemaafan hakim dalam sistem pidana nasional: meski terdakwa terbukti bersalah, hakim berwenang tidak menjatuhkan pidana demi keadilan substantif.',
    caseExample:
      'Seorang lansia kurang mampu mengambil beberapa buah hasil kebun bernilai sangat kecil karena kelaparan dan telah berdamai dengan pemilik; hakim dapat mempertimbangkan pemaafan hakim.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'kuhp-pasal-378',
    pasal: 'Pasal 378 (KUHP Lama) / Pasal 492 (UU 1/2023)',
    lawName: 'Kitab Undang-Undang Hukum Pidana & UU Nomor 1 Tahun 2023',
    lawShort: 'KUHP / UU 1/2023',
    year: 2023,
    category: Specialization.CRIMINAL,
    topic: 'Tindak Pidana Penipuan',
    officialTextSummary:
      'Mengatur perbuatan dengan maksud menguntungkan diri sendiri atau orang lain secara melawan hukum dengan memakai nama palsu, martabat/kedudukan palsu, tipu muslihat, atau rangkaian kebohongan untuk menggerakkan orang lain menyerahkan barang atau membuat utang.',
    explanation:
      'Unsur kunci penipuan adalah adanya rangkaian kebohongan atau tipu muslihat sejak awal untuk menggerakkan korban menyerahkan sesuatu, berbeda dengan utang piutang perdata biasa.',
    caseExample:
      'Seseorang mengaku sebagai distributor resmi elektronik dengan dokumen fiktif agar pembeli mentransfer uang muka lalu menghilang; hal ini memenuhi unsur penipuan.',
    status: 'Transisi',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'kuhp-pasal-372',
    pasal: 'Pasal 372 (KUHP Lama) / Pasal 486 (UU 1/2023)',
    lawName: 'Kitab Undang-Undang Hukum Pidana & UU Nomor 1 Tahun 2023',
    lawShort: 'KUHP / UU 1/2023',
    year: 2023,
    category: Specialization.CRIMINAL,
    topic: 'Tindak Pidana Penggelapan',
    officialTextSummary:
      'Mengatur perbuatan dengan sengaja dan melawan hukum memiliki barang sesuatu yang seluruhnya atau sebagian kepunyaan orang lain, tetapi yang ada dalam kekuasaannya bukan karena kejahatan.',
    explanation:
      'Dalam penggelapan, barang awalnya diserahkan secara sah (misalnya dipinjamkan, disewa, atau dititipkan), lalu pelaku mengalihkan atau menguasainya seolah milik sendiri tanpa izin.',
    caseExample:
      'Penyewa mobil rental menjual atau menggadaikan mobil sewaan tersebut kepada pihak ketiga tanpa seizin pemilik rental.',
    status: 'Transisi',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'kuhap-pasal-77',
    pasal: 'Pasal 77',
    lawName: 'Undang-Undang Nomor 8 Tahun 1981 tentang Hukum Acara Pidana',
    lawShort: 'KUHAP (UU No. 8 Tahun 1981)',
    year: 1981,
    category: Specialization.CRIMINAL,
    topic: 'Kewenangan Praperadilan',
    officialTextSummary:
      'Pengadilan negeri berwenang untuk memeriksa dan memutus tentang: sah atau tidaknya penangkapan, penahanan, penghentian penyidikan atau penghentian penuntutan; serta ganti kerugian dan/atau rehabilitasi bagi seseorang yang perkara pidananya dihentikan. (Diperluas Putusan MK No. 21/PUU-XII/2014 mencakup penetapan tersangka, penggeledahan, dan penyitaan).',
    explanation:
      'Menjadi mekanisme kontrol hukum terhadap tindakan upaya paksa aparat penegak hukum sebelum pokok perkara diperiksa di persidangan.',
    caseExample:
      'Seseorang ditetapkan sebagai tersangka tanpa pernah diperiksa sebagai calon tersangka atau tanpa minimal dua alat bukti permulaan; penasihat hukumnya dapat mengajukan permohonan praperadilan ke Pengadilan Negeri.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-ite-pasal-27a',
    pasal: 'Pasal 27A',
    lawName: 'Undang-Undang Nomor 1 Tahun 2024 tentang Perubahan Kedua atas UU ITE',
    lawShort: 'UU No. 1 Tahun 2024 (UU ITE)',
    year: 2024,
    category: Specialization.CRIMINAL,
    topic: 'Penyerangan Kehormatan / Nama Baik Melalui Sistem Elektronik',
    officialTextSummary:
      'Setiap orang dengan sengaja menyerang kehormatan atau nama baik orang lain dengan cara menuduhkan suatu hal, dengan maksud supaya hal tersebut diketahui umum dalam bentuk Informasi Elektronik dan/atau Dokumen Elektronik yang dilakukan melalui Sistem Elektronik.',
    explanation:
      'Merupakan delik aduan absolut (hanya diproses bila korban langsung mengadu), dengan pengecualian untuk kepentingan umum atau membela diri sebagaimana diatur ketentuan terkait.',
    caseExample:
      'Mengunggah tuduhan tindak kejahatan tanpa bukti terhadap seseorang secara terbuka di media sosial agar dibaca publik dapat berpotensi melanggar Pasal 27A jika diadukan oleh korban.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-pt-pasal-97',
    pasal: 'Pasal 97 ayat (1)–(5)',
    lawName: 'Undang-Undang Nomor 40 Tahun 2007 tentang Perseroan Terbatas',
    lawShort: 'UU No. 40 Tahun 2007 (UU PT)',
    year: 2007,
    category: Specialization.CORPORATE,
    topic: 'Tanggung Jawab Direksi & Business Judgment Rule',
    officialTextSummary:
      'Direksi bertanggung jawab atas pengurusan Perseroan dengan itikad baik dan penuh tanggung jawab. Direksi dapat bertanggung jawab pribadi atas kerugian akibat kesalahan/kelalaiannya, namun tidak dapat dipertanggungjawabkan bila membuktikan kerugian bukan karena kesalahan/kelalaian, dilakukan dengan itikad baik dan kehati-hatian, tidak ada benturan kepentingan, serta telah mengambil tindakan pencegahan.',
    explanation:
      'Pasal ini menyeimbangkan kewajiban kehati-hatian direksi (fiduciary duty) dan perlindungan keputusan bisnis yang wajar (Business Judgment Rule).',
    caseExample:
      'Ekspansi cabang perusahaan yang sudah melalui studi kelayakan wajar dan tanpa benturan kepentingan tetap merugi akibat krisis pasar; direksi dilindungi oleh ayat (5) dari tanggung jawab pribadi.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'pp-35-2021-pasal-40',
    pasal: 'Pasal 40',
    lawName: 'Peraturan Pemerintah Nomor 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja, dan PHK',
    lawShort: 'PP No. 35 Tahun 2021',
    year: 2021,
    category: Specialization.LABOR,
    topic: 'Komponen Hak Pekerja Saat Terjadi PHK',
    officialTextSummary:
      'Dalam hal terjadi Pemutusan Hubungan Kerja, Pengusaha wajib membayar uang pesangon dan/atau uang penghargaan masa kerja, serta uang penggantian hak yang seharusnya diterima, dengan besaran penghitungan bertingkat berdasarkan masa kerja.',
    explanation:
      'Menjadi acuan utama menghitung hak normatif pekerja tetap (PKWTT) saat PHK sesuai alasan PHK yang diatur pada pasal-pasal berikutnya di PP 35/2021.',
    caseExample:
      'Karyawan tetap dengan masa kerja 4 tahun 3 bulan yang terkena PHK berhak atas perhitungan uang pesangon dasar 5 bulan upah (tabel masa kerja 4 sampai kurang dari 5 tahun pada Pasal 40 ayat 2, sebelum penyesuaian faktor alasan PHK pada Pasal 41–58 PP 35/2021), UPMK 2 bulan upah (masa kerja 3 sampai kurang dari 6 tahun), dan uang penggantian hak (seperti sisa cuti tahunan).',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-perkawinan-pasal-35',
    pasal: 'Pasal 35',
    lawName: 'Undang-Undang Nomor 1 Tahun 1974 tentang Perkawinan',
    lawShort: 'UU No. 1 Tahun 1974',
    year: 1974,
    category: Specialization.FAMILY,
    topic: 'Harta Bersama (Gono-Gini) dan Harta Bawaan',
    officialTextSummary:
      'Harta benda yang diperoleh selama perkawinan menjadi harta bersama. Harta bawaan dari masing-masing suami dan isteri serta harta benda yang diperoleh masing-masing sebagai hadiah atau warisan berada di bawah penguasaan masing-masing sepanjang para pihak tidak menentukan lain.',
    explanation:
      'Memisahkan aset yang diperoleh selama pernikahan (harta bersama) dengan aset sebelum nikah atau dari warisan/hadiah pribadi (harta bawaan), kecuali diatur lain lewat perjanjian perkawinan.',
    caseExample:
      'Rumah yang dibeli bersama setelah menikah masuk harta bersama dan dibagi saat bercerai, sedangkan tanah warisan orang tua salah satu pasangan tetap menjadi harta bawaannya.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uupa-pasal-20',
    pasal: 'Pasal 20',
    lawName: 'Undang-Undang Nomor 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria',
    lawShort: 'UU No. 5 Tahun 1960 (UUPA)',
    year: 1960,
    category: Specialization.PROPERTY,
    topic: 'Hak Milik Atas Tanah',
    officialTextSummary:
      'Hak milik adalah hak turun-temurun, terkuat dan terpenuh yang dapat dipunyai orang atas tanah, dengan mengingat fungsi sosial atas tanah. Hak milik dapat beralih dan dialihkan kepada pihak lain.',
    explanation:
      'Menjadikan Sertifikat Hak Milik (SHM) sebagai bukti hak atas tanah paling kuat tanpa batas waktu berakhir, namun tetap tunduk pada fungsi sosial dan ketentuan tata ruang.',
    caseExample:
      'Pemilik SHM dapat mewariskan tanahnya kepada anak-anak atau menjadikannya agunan kredit bank melalui pembebanan Hak Tanggungan.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-hak-cipta-pasal-40',
    pasal: 'Pasal 40',
    lawName: 'Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta',
    lawShort: 'UU No. 28 Tahun 2014',
    year: 2014,
    category: Specialization.INTELLECTUAL_PROPERTY,
    topic: 'Ciptaan yang Dilindungi Hak Cipta',
    officialTextSummary:
      'Mengatur jenis-jenis ciptaan di bidang ilmu pengetahuan, seni, dan sastra yang dilindungi, meliputi buku, program komputer, ceramah, alat peraga, lagu/musik, drama, karya seni rupa, arsitektur, peta, seni batik, fotografi, potret, sinematografi, serta karya hasil pengalihwujudan.',
    explanation:
      'Perlindungan hak cipta timbul otomatis sejak karya diwujudkan dalam bentuk nyata (deklaratif), meski pencatatan di DJKI tetap dianjurkan sebagai bukti awal yang kuat.',
    caseExample:
      'Seorang fotografer atau pengembang perangkat lunak yang mengunggah karyanya secara komersial berhak melarang pihak lain menggandakan atau menjual ulang karya tersebut tanpa lisensi.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-pdp-pasal-67',
    pasal: 'Pasal 67',
    lawName: 'Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi',
    lawShort: 'UU No. 27 Tahun 2022 (UU PDP)',
    year: 2022,
    category: Specialization.GENERAL,
    topic: 'Larangan Pengumpulan & Pengungkapan Data Pribadi Secara Melawan Hukum',
    officialTextSummary:
      'Melarang setiap orang secara melawan hukum memperoleh/mengumpulkan data pribadi bukan miliknya untuk menguntungkan diri sendiri/orang lain yang merugikan subjek data pribadi, mengungkapkan data pribadi bukan miliknya, atau menggunakan data pribadi bukan miliknya.',
    explanation:
      'Memberikan dasar sanksi pidana tegas terhadap praktik jual beli data nasabah, penyebaran KTP/kontak pribadi tanpa izin, dan pemalsuan identitas berbasis data pribadi.',
    caseExample:
      'Oknum menyebarkan foto KTP dan daftar kontak pribadi peminjam ke grup kantor tanpa izin untuk menekan pembayaran utang dapat dijerat pelanggaran UU PDP.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-pkdrt-pasal-5',
    pasal: 'Pasal 5',
    lawName: 'Undang-Undang Nomor 23 Tahun 2004 tentang Penghapusan Kekerasan Dalam Rumah Tangga',
    lawShort: 'UU No. 23 Tahun 2004 (UU PKDRT)',
    year: 2004,
    category: Specialization.FAMILY,
    topic: 'Bentuk-Bentuk Kekerasan Dalam Rumah Tangga',
    officialTextSummary:
      'Setiap orang dilarang melakukan kekerasan dalam rumah tangga terhadap orang dalam lingkup rumah tangganya, dengan cara: kekerasan fisik, kekerasan psikis, kekerasan seksual, atau penelantaran rumah tangga.',
    explanation:
      'Menegaskan bahwa KDRT bukan semata kekerasan fisik, melainkan juga tekanan psikis berat, kekerasan seksual dalam rumah tangga, dan penelantaran nafkah/perawatan.',
    caseExample:
      'Pasangan yang sengaja menghentikan seluruh biaya hidup dan tempat tinggal keluarga padahal berkewajiban dan mampu menafkahi dapat dilaporkan sebagai penelantaran rumah tangga.',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
  {
    id: 'uu-konsumen-pasal-18',
    pasal: 'Pasal 18',
    lawName: 'Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen',
    lawShort: 'UU No. 8 Tahun 1999',
    year: 1999,
    category: Specialization.CIVIL,
    topic: 'Larangan Pencantuman Klausula Baku yang Merugikan Konsumen',
    officialTextSummary:
      'Pelaku usaha dalam menawarkan barang dan/atau jasa yang ditujukan untuk diperdagangkan dilarang membuat atau mencantumkan klausula baku pada dokumen/perjanjian apabila menyatakan pengalihan tanggung jawab pelaku usaha, menyatakan pelaku usaha berhak menolak pengembalian barang/uang yang sudah dibayar, atau memberi kuasa sepihak yang merugikan konsumen.',
    explanation:
      'Klausula baku yang melanggar ketentuan Pasal 18 dinyatakan batal demi hukum, seperti tulisan "barang yang sudah dibeli tidak dapat dikembalikan" bila barang cacat produksi atau "kehilangan bukan tanggung jawab pengelola parkir".',
    caseExample:
      'Konsumen menerima produk elektronik rusak sejak dibuka dari kemasan; toko tidak bisa menolak klaim garansi/penggantian hanya karena mencantumkan nota bertuliskan "barang yang sudah dibeli tidak dapat ditukar".',
    status: 'Berlaku',
    officialUrl: 'https://peraturan.go.id',
  },
];

export default CURATED_LAW_ARTICLES;
