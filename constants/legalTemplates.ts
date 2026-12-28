import { Specialization } from '../types';

export interface ClauseExplanation {
  section: string;
  purpose: string;
  watchOut: string;
}

export interface LegalTemplate {
  id: string;
  title: string;
  category: Specialization;
  whenToUse: string;
  legalBasis: string;
  clauseBreakdown: ClauseExplanation[];
  draftText: string;
}

/**
 * Bank contoh surat dan bedah klausul hukum edukatif Indonesia.
 * Bersifat edukatif untuk pembelajaran dan referensi awal, bukan nasihat hukum.
 */
export const LEGAL_TEMPLATES: LegalTemplate[] = [
  {
    id: 'surat-somasi',
    title: 'Surat Somasi (Teguran Hukum Resmi)',
    category: Specialization.CIVIL,
    whenToUse:
      'Digunakan ketika pihak lain terlambat atau tidak memenuhi kewajiban perjanjian (wanprestasi), sebelum Anda melangkah ke mediasi resmi atau gugatan perdata di pengadilan.',
    legalBasis: 'KUHPerdata (Pasal 1238 tentang keadaan lalai / ingkar janji)',
    clauseBreakdown: [
      {
        section: 'Identitas Pengirim & Penerima',
        purpose: 'Memastikan teguran ditujukan langsung kepada subjek hukum yang tepat (perorangan atau direktur badan usaha).',
        watchOut: 'Kesalahan nama atau alamat membuat pihak lawan dapat menyangkal pernah menerima teguran.',
      },
      {
        section: 'Uraian Perjanjian & Fakta Wanprestasi',
        purpose: 'Menyebutkan tanggal perjanjian, bentuk kewajiban yang seharusnya dipenuhi, serta rincian keterlambatan.',
        watchOut: 'Tulis fakta objektif dan angka pasti; hindari kata-kata emosional atau tuduhan pidana tanpa bukti.',
      },
      {
        section: 'Tenggat Waktu Pemenuhan',
        purpose: 'Memberi batas waktu wajar (umumnya 7 sampai 14 hari kalender) untuk memenuhi kewajiban atau berunding.',
        watchOut: 'Tanpa tenggat waktu yang jelas, sulit membuktikan secara formal kapan pihak lawan dinyatakan lalai.',
      },
      {
        section: 'Konsekuensi Hukum Bila Diabaikan',
        purpose: 'Menyatakan kesiapan menempuh jalur hukum perdata apabila tenggat waktu terlewati tanpa penyelesaian.',
        watchOut: 'Jangan mengancam menyebarkan aib atau melakukan tindakan di luar hukum.',
      },
    ],
    draftText: `[Kota], [Tanggal Bulan Tahun]

Nomor   : [Nomor Surat / Opsional]
Perihal : Somasi I (Teguran Hukum) atas Kewajiban [Sebutkan Perjanjian / Utang]

Kepada Yth.
[Nama Lengkap Penerima / Nama Perusahaan]
[Alamat Lengkap Penerima]

Dengan hormat,

Yang bertanda tangan di bawah ini:
Nama   : [Nama Lengkap Pengirim]
Alamat : [Alamat Pengirim]
Kontak : [Nomor Telepon / Email]

Berdasarkan [Nama Perjanjian / Invoice / Bukti Kesepakatan] tertanggal [Tanggal Perjanjian] antara saya dan Saudara mengenai [uraian singkat objek perjanjian], Saudara memiliki kewajiban untuk [uraian kewajiban, misalnya melakukan pembayaran sebesar Rp... paling lambat tanggal...].

Namun hingga surat ini dibuat, kewajiban tersebut belum dipenuhi meskipun telah melewati batas waktu yang disepakati pada [Tanggal Jatuh Tempo] serta telah diingatkan secara baik-baik.

Melalui surat somasi ini, saya menegur dan meminta Saudara agar segera:
1. Memenuhi kewajiban [sebutkan nominal pembayaran / penyerahan barang/jasa] secara penuh; atau
2. Menghubungi saya untuk menyelesaikan kewajiban tersebut selambat-lambatnya [7 / 14] hari kalender sejak tanggal diterimanya surat ini (paling lambat tanggal [Tanggal Batas Akhir]).

Apabila sampai batas waktu tersebut Saudara tidak menunjukkan itikad baik untuk menyelesaikan kewajiban dimaksud, maka dengan sangat menyesal saya akan mempertimbangkan untuk menempuh upaya hukum sesuai peraturan perundang-undangan yang berlaku di Indonesia, termasuk mengajukan gugatan ke pengadilan yang berwenang.

Demikian surat teguran ini disampaikan agar menjadi perhatian dan ditindaklanjuti sebagaimana mestinya.

Hormat saya,

[Tanda Tangan]
[Nama Lengkap Pengirim]`,
  },
  {
    id: 'surat-bipartit-phk',
    title: 'Surat Permohonan Perundingan Bipartit (Perselisihan PHK)',
    category: Specialization.LABOR,
    whenToUse:
      'Langkah wajib pertama bagi pekerja yang diberhentikan sepihak atau berselisih mengenai hak pesangon/upah sebelum mencatatkan perselisihan ke Disnaker.',
    legalBasis: 'UU No. 2 Tahun 2004 tentang PPHI (Pasal 3) & PP No. 35 Tahun 2021',
    clauseBreakdown: [
      {
        section: 'Dasar Hubungan Kerja',
        purpose: 'Menunjukkan posisi pekerja (jabatan, masa kerja, jenis PKWT/PKWTT) sebagai dasar perhitungan hak.',
        watchOut: 'Pastikan tanggal mulai bekerja sesuai dengan perjanjian kerja atau bukti BPJS Ketenagakerjaan.',
      },
      {
        section: 'Pokok Perselisihan & Tuntutan Hak',
        purpose: 'Merinci hal yang diperselisihkan, misalnya penolakan PHK atau kekurangan pesangon/UPMK/kompensasi PKWT.',
        watchOut: 'Sertakan ajakan musyawarah yang konstruktif agar terlihat itikad baik saat nanti diajukan ke Disnaker.',
      },
      {
        section: 'Usulan Jadwal & Bukti Tanda Terima',
        purpose: 'Menjadi bukti otentik bahwa Anda telah menginisiasi Bipartit dalam hitungan 30 hari kerja.',
        watchOut: 'Selalu minta tanda terima (nama, tanggal, cap/paraf) saat menyerahkan surat atau kirim via email resmi HRD.',
      },
    ],
    draftText: `[Kota], [Tanggal Bulan Tahun]

Perihal : Permohonan Perundingan Bipartit Penyelesaian Perselisihan Hubungan Industrial

Kepada Yth.
Pimpinan / HRD [Nama Perusahaan]
[Alamat Perusahaan]

Dengan hormat,

Saya yang bertanda tangan di bawah ini:
Nama         : [Nama Lengkap Pekerja]
NIK / ID     : [Nomor Induk Karyawan]
Jabatan      : [Jabatan Terakhir]
Masa Kerja   : [Tanggal Mulai Kerja] s.d. [Tanggal Akhir / Sekarang]
Alamat       : [Alamat Lengkap]

Sehubungan dengan adanya [pemberitahuan Pemutusan Hubungan Kerja tertanggal ... / perbedaan perhitungan hak pesangon atau upah], bersama ini saya mengajukan permohonan Perundingan Bipartit sesuai ketentuan Undang-Undang Nomor 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial.

Adapun pokok hal yang ingin dirundingkan secara musyawarah adalah:
1. Kejelasan status dan alasan pemutusan hubungan kerja; serta
2. Pemenuhan hak-hak normatif pekerja berdasarkan peraturan perundang-undangan ketenagakerjaan yang berlaku (meliputi [uang pesangon / UPMK / uang penggantian hak / kompensasi PKWT / sisa upah]).

Besar harapan saya perundingan Bipartit ini dapat dilaksanakan pada:
Hari / Tanggal : [Usulan Tanggal, misal 3 hari kerja ke depan]
Waktu          : [Usulan Jam]
Tempat         : [Kantor Perusahaan / Disepakati Bersama]

Mohon konfirmasi kesediaan jadwal dari pihak Manajemen. Atas perhatian dan kerja samanya, saya ucapkan terima kasih.

Hormat saya,

[Tanda Tangan]
[Nama Lengkap Pekerja]`,
  },
  {
    id: 'perjanjian-sewa-sederhana',
    title: 'Perjanjian Sewa Menyewa Properti Sederhana',
    category: Specialization.PROPERTY,
    whenToUse:
      'Dipakai saat menyewakan atau menyewa rumah, ruko, atau apartemen agar hak pemeliharaan, deposit, dan pengakhiran sewa tercatat jelas.',
    legalBasis: 'KUHPerdata (Pasal 1548 sampai 1600 tentang Sewa Menyewa)',
    clauseBreakdown: [
      {
        section: 'Objek Sewa & Jangka Waktu',
        purpose: 'Menjelaskan alamat lengkap, luas/bagian yang disewa, serta tanggal mulai dan berakhirnya masa sewa.',
        watchOut: 'Pastikan pihak yang menyewakan benar-benar pemilik sah atau pemegang kuasa tertulis dari pemilik.',
      },
      {
        section: 'Harga Sewa, Deposit, dan Biaya Utilitas',
        purpose: 'Memisahkan uang sewa dari uang jaminan (security deposit) serta tagihan listrik, air, internet, dan IPL.',
        watchOut: 'Tulis syarat jelas kapan dan bagaimana uang deposit dikembalikan setelah masa sewa berakhir.',
      },
      {
        section: 'Pemeliharaan & Larangan Alih Sewa',
        purpose: 'Membedakan perbaikan ringan (tanggung jawab penyewa) dengan kerusakan struktur utama (tanggung jawab pemilik), serta melarang sub-sewa tanpa izin.',
        watchOut: 'Lampirkan berita acara serah terima dan foto kondisi awal bangunan sebelum kunci diserahkan.',
      },
    ],
    draftText: `PERJANJIAN SEWA MENYEWA

Pada hari ini, [Hari], tanggal [Tanggal], kami yang bertanda tangan di bawah ini:

1. Nama   : [Nama Pemilik / Pihak Pertama]
   NIK    : [Nomor KTP]
   Alamat : [Alamat Pemilik]
   Selanjutnya disebut PIHAK PERTAMA (Pemilik).

2. Nama   : [Nama Penyewa / Pihak Kedua]
   NIK    : [Nomor KTP]
   Alamat : [Alamat Penyewa]
   Selanjutnya disebut PIHAK KEDUA (Penyewa).

Kedua belah pihak sepakat mengikatkan diri dalam Perjanjian Sewa Menyewa dengan ketentuan sebagai berikut:

Pasal 1: Objek dan Jangka Waktu Sewa
PIHAK PERTAMA menyewakan kepada PIHAK KEDUA sebuah [rumah tinggal / ruko / unit apartemen] yang beralamat di [Alamat Lengkap Objek Sewa], untuk jangka waktu [1 tahun / ... bulan] terhitung sejak tanggal [Tanggal Mulai] sampai dengan [Tanggal Berakhir].

Pasal 2: Harga Sewa dan Uang Jaminan (Deposit)
1. Harga sewa disepakati sebesar Rp [Nominal] ([terbilang]) untuk seluruh jangka waktu tersebut, dibayarkan pada saat penandatanganan perjanjian melalui transfer ke rekening [Bank / No. Rekening / Atas Nama].
2. PIHAK KEDUA menyerahkan uang jaminan (deposit) sebesar Rp [Nominal] yang akan dikembalikan penuh oleh PIHAK PERTAMA selambat-lambatnya [7] hari setelah masa sewa berakhir, setelah dikurangi tunggakan utilitas atau biaya perbaikan kerusakan akibat kelalaian PIHAK KEDUA (bukan pemakaian wajar).

Pasal 3: Penggunaan, Utilitas, dan Pemeliharaan
1. Objek sewa hanya digunakan untuk [tempat tinggal / usaha legal ...] dan tidak boleh disewakan kembali (sub-sewa) kepada pihak lain tanpa persetujuan tertulis PIHAK PERTAMA.
2. Biaya listrik, air, internet, kebersihan, dan iuran lingkungan selama masa sewa menjadi tanggung jawab PIHAK KEDUA.
3. Kerusakan ringan akibat pemakaian sehari-hari ditanggung PIHAK KEDUA, sedangkan kerusakan struktur utama bangunan (atap bocor berat, dinding retak struktur, saluran utama) menjadi tanggung jawab PIHAK PERTAMA.

Pasal 4: Pengakhiran dan Penyelesaian Sengketa
1. Pada saat masa sewa berakhir, PIHAK KEDUA wajib mengosongkan dan menyerahkan kembali kunci objek sewa dalam keadaan baik sebagaimana tercantum dalam Berita Acara Serah Terima Awal.
2. Apabila timbul perselisihan, kedua pihak sepakat menyelesaikannya terlebih dahulu secara musyawarah untuk mufakat. Jika tidak tercapai, diselesaikan melalui Pengadilan Negeri [Kota].

Demikian perjanjian ini dibuat dalam rangkap 2 (dua) bermeterai cukup dan memiliki kekuatan hukum yang sama.

PIHAK PERTAMA                          PIHAK KEDUA

[Meterai Rp10.000 + Tanda Tangan]      [Tanda Tangan]
([Nama Lengkap])                       ([Nama Lengkap])`,
  },
  {
    id: 'surat-kuasa-khusus',
    title: 'Surat Kuasa Khusus (Mewakili Urusan Hukum Tertentu)',
    category: Specialization.GENERAL,
    whenToUse:
      'Digunakan ketika Anda memberi kewenangan tertulis kepada advokat atau pihak tertentu untuk bertindak mewakili Anda dalam satu urusan/perkara spesifik.',
    legalBasis: 'KUHPerdata (Pasal 1792 sampai 1796) & SEMA tentang Surat Kuasa Khusus',
    clauseBreakdown: [
      {
        section: 'Identitas Pemberi & Penerima Kuasa',
        purpose: 'Menegaskan siapa yang memberi kuasa dan siapa yang diberi wewenang bertindak.',
        watchOut: 'Untuk beracara di pengadilan, penerima kuasa pada prinsipnya harus advokat berlisensi (kecuali kuasa insidentil keluarga dengan izin ketua pengadilan).',
      },
      {
        section: 'Ruang Lingkup "Khusus"',
        purpose: 'Menyebutkan secara spesifik perkara, pihak lawan, dan objek sengketa agar tidak disalahgunakan untuk urusan lain.',
        watchOut: 'Hindari surat kuasa yang terlalu umum ("mengurus segala hal") karena pengadilan akan menolak surat kuasa yang tidak spesifik.',
      },
      {
        section: 'Hak Substitusi',
        purpose: 'Menentukan apakah penerima kuasa boleh melimpahkan kuasanya kepada rekan lain bila berhalangan.',
        watchOut: 'Cantumkan hak substitusi hanya jika Anda menyetujuinya.',
      },
    ],
    draftText: `SURAT KUASA KHUSUS

Yang bertanda tangan di bawah ini:
Nama      : [Nama Lengkap Pemberi Kuasa]
NIK       : [Nomor KTP]
Pekerjaan : [Pekerjaan]
Alamat    : [Alamat Lengkap]
Selanjutnya disebut sebagai PEMBERI KUASA.

Dengan ini memberi kuasa khusus kepada:
Nama      : [Nama Penerima Kuasa / Advokat]
Jabatan   : [Advokat pada Kantor Hukum ... / Penerima Kuasa]
Alamat    : [Alamat Kantor / Domisili]
Selanjutnya disebut sebagai PENERIMA KUASA.

-------------------------------- KHUSUS --------------------------------

Untuk dan atas nama PEMBERI KUASA bertindak mewakili kepentingan hukum PEMBERI KUASA dalam hal:
[Sebutkan secara spesifik: misalnya mengajukan gugatan / mendampingi pemeriksaan / melakukan perundingan Bipartit terkait perkara ... melawan ... di Pengadilan Negeri / instansi ...].

Untuk keperluan tersebut, PENERIMA KUASA diberi wewenang untuk menghadap pejabat/instansi atau pengadilan yang berwenang, membuat dan menandatangani surat-surat permohonan/gugatan/jawaban, mengajukan serta memeriksa bukti dan saksi, menerima atau menolak perdamaian setelah mendapat persetujuan tertulis PEMBERI KUASA, serta melakukan tindakan hukum lain yang sah dan diperlukan sepanjang berkaitan langsung dengan urusan di atas.

Surat kuasa ini diberikan [dengan / tanpa] hak substitusi.

[Kota], [Tanggal Bulan Tahun]

PENERIMA KUASA                         PEMBERI KUASA

[Tanda Tangan]                         [Meterai Rp10.000 + Tanda Tangan]
([Nama Lengkap])                       ([Nama Lengkap])`,
  },
  {
    id: 'nda-sederhana',
    title: 'Perjanjian Kerahasiaan (NDA / Non-Disclosure Agreement)',
    category: Specialization.INTELLECTUAL_PROPERTY,
    whenToUse:
      'Penting ditandatangani sebelum memaparkan rencana bisnis, data pelanggan, kode sumber, formula produk, atau kerja sama kepada calon mitra, vendor, atau investor.',
    legalBasis: 'UU No. 30 Tahun 2000 tentang Rahasia Dagang & KUHPerdata (Pasal 1338)',
    clauseBreakdown: [
      {
        section: 'Definisi Informasi Rahasia',
        purpose: 'Menjelaskan data apa saja yang dilindungi (dokumen teknis, daftar klien, laporan keuangan, desain, kode sumber).',
        watchOut: 'Sertakan pengecualian standar untuk informasi yang memang sudah menjadi domain publik.',
      },
      {
        section: 'Kewajiban Menjaga Kerahasiaan & Batas Penggunaan',
        purpose: 'Membatasi pihak penerima agar hanya memakai data untuk evaluasi kerja sama, tidak membocorkan atau meniru untuk bisnis sendiri.',
        watchOut: 'Tanpa batas tujuan penggunaan, mitra bisa mengklaim data hanya digunakan untuk "riset pasar internal".',
      },
      {
        section: 'Jangka Waktu Perlindungan & Pengembalian Data',
        purpose: 'Menetapkan bahwa kewajiban menjaga rahasia tetap berlaku (misal 2 sampai 5 tahun) meski pembicaraan kerja sama batal.',
        watchOut: 'Cantumkan kewajiban menghapus atau mengembalikan seluruh salinan dokumen bila kerja sama tidak berlanjut.',
      },
    ],
    draftText: `PERJANJIAN KERAHASIAAN (NON-DISCLOSURE AGREEMENT)

Perjanjian ini dibuat pada tanggal [Tanggal], oleh dan antara:
1. [Nama Pihak Pertama / Perusahaan], beralamat di [Alamat], selanjutnya disebut PIHAK PENGUNGKAP; dan
2. [Nama Pihak Kedua / Perusahaan], beralamat di [Alamat], selanjutnya disebut PIHAK PENERIMA.

Pasal 1: Definisi Informasi Rahasia
"Informasi Rahasia" mencakup seluruh data, dokumen, strategi bisnis, data keuangan, daftar pelanggan/pemasok, desain, kode sumber, formula, maupun informasi non-publik lainnya yang disampaikan PIHAK PENGUNGKAP kepada PIHAK PENERIMA baik secara tertulis, lisan, maupun elektronik sehubungan dengan [tujuan penjajakan kerja sama / proyek].

Pasal 2: Kewajiban Kerahasiaan
PIHAK PENERIMA wajib:
1. Menjaga kerahasiaan Informasi Rahasia dengan tingkat kehati-hatian yang wajar dan tidak membocorkannya kepada pihak ketiga tanpa persetujuan tertulis PIHAK PENGUNGKAP;
2. Menggunakan Informasi Rahasia semata-mata untuk tujuan evaluasi atau pelaksanaan kerja sama yang disepakati, dan tidak memanfaatkannya untuk kepentingan pribadi maupun persaingan usaha.

Pasal 3: Pengecualian
Kewajiban kerahasiaan tidak berlaku terhadap informasi yang: (a) telah menjadi milik publik bukan karena pelanggaran PIHAK PENERIMA; (b) sudah dimiliki secara sah sebelum pengungkapan; atau (c) wajib dibuka berdasarkan perintah pengadilan atau peraturan perundang-undangan.

Pasal 4: Jangka Waktu dan Pengembalian Data
1. Kewajiban kerahasiaan dalam perjanjian ini tetap berlaku selama [3] tahun sejak tanggal penandatanganan meskipun penjajakan kerja sama tidak berlanjut.
2. Atas permintaan tertulis PIHAK PENGUNGKAP, PIHAK PENERIMA wajib mengembalikan atau memusnahkan seluruh salinan Informasi Rahasia beserta turunannya.

Demikian perjanjian ini dibuat dan ditandatangani dalam keadaan sadar oleh kedua belah pihak.

PIHAK PENGUNGKAP                       PIHAK PENERIMA

[Tanda Tangan]                         [Tanda Tangan]
([Nama & Jabatan])                     ([Nama & Jabatan])`,
  },
];

export default LEGAL_TEMPLATES;
