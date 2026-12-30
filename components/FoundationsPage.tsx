import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Scale,
  FileSignature,
  Briefcase,
  Gavel,
  CheckCircle2,
  XCircle,
  Sparkles,
  ScrollText,
  Lightbulb,
  Compass,
  Award,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface FoundationsPageProps {
  onBack: () => void;
}

interface LessonSection {
  title: string;
  body: string;
  points: string[];
}

interface SimulationChoice {
  label: string;
  isBest: boolean;
  feedbackTitle: string;
  feedback: string;
}

interface ModuleSimulation {
  title: string;
  scenario: string;
  prompt: string;
  choices: SimulationChoice[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface LearningModule {
  id: string;
  title: string;
  shortDesc: string;
  duration: string;
  icon: React.ReactNode;
  legalBasis: string[];
  objectives: string[];
  summary: string;
  sections: LessonSection[];
  caseStudy: {
    title: string;
    facts: string;
    analysis: string[];
    takeaway: string;
  };
  simulation: ModuleSimulation;
  quiz: QuizQuestion[];
}

const MODULES: LearningModule[] = [
  {
    id: 'perdata',
    title: 'Hukum Perdata Dasar',
    shortDesc: 'Hak privat, wanprestasi vs PMH, pembuktian, dan alur gugatan.',
    duration: '10 menit',
    icon: <Scale className="w-5 h-5" />,
    legalBasis: [
      'Kitab Undang-Undang Hukum Perdata (KUHPerdata / BW)',
      'HIR / RBg (Hukum Acara Perdata)',
      'PerMA tentang Gugatan Sederhana (Small Claim Court) bila nilai gugatan memenuhi syarat',
    ],
    objectives: [
      'Memahami perbedaan hukum perdata dengan hukum pidana.',
      'Membedakan wanprestasi (ingkar janji) dengan Perbuatan Melawan Hukum (PMH).',
      'Mengetahui alat bukti utama dan alur penyelesaian sengketa perdata.',
    ],
    summary:
      'Hukum perdata adalah hukum yang mengatur hubungan hukum antara orang yang satu dengan orang lain (atau badan hukum) dengan menitikberatkan pada kepentingan perseorangan. Contohnya meliputi perjanjian, jual beli, sewa-menyewa, utang-piutang, perkawinan, hingga warisan.',
    sections: [
      {
        title: '1. Ciri Utama Sengketa Perdata',
        body: 'Dalam perkara perdata, negara tidak bertindak sebagai penuntut. Pihak yang merasa haknya dilanggar harus berinisiatif sendiri mengajukan gugatan ke pengadilan.',
        points: [
          'Para pihak disebut Penggugat (yang mengajukan gugatan) dan Tergugat (yang digugat).',
          'Tujuan utama biasanya pemenuhan prestasi, pembayaran ganti rugi, atau pembatalan perjanjian.',
          'Hakim bersikap pasif dalam menentukan ruang lingkup sengketa: memutus berdasarkan dalil dan bukti para pihak.',
        ],
      },
      {
        title: '2. Wanprestasi vs Perbuatan Melawan Hukum (PMH)',
        body: 'Banyak orang mengira setiap kerugian otomatis disebut "penipuan". Dalam hukum perdata, ada dua dasar gugatan paling umum:',
        points: [
          'Wanprestasi (Pasal 1243 KUHPerdata): lahir karena adanya perjanjian sah, namun salah satu pihak tidak memenuhi kewajiban, terlambat memenuhi, atau memenuhi tidak sesuai kesepakatan.',
          'PMH (Pasal 1365 KUHPerdata): lahir karena perbuatan yang melanggar hukum/hak orang lain di luar kontrak dan menimbulkan kerugian (misalnya merusak properti tetangga).',
          'Sebelum menggugat wanprestasi, umumnya didahului teguran tertulis (somasi) agar debitur dinyatakan lalai.',
        ],
      },
      {
        title: '3. Alat Bukti & Alur Penyelesaian',
        body: 'Siapa yang mendalilkan sesuatu wajib membuktikannya (asas beban pembuktian). Di ranah perdata, bukti tertulis memegang peranan sangat kuat.',
        points: [
          'Alat bukti perdata: surat/bukti tertulis, saksi, persangkaan, pengakuan, dan sumpah.',
          'Sebelum sidang pokok perkara, pengadilan wajib menempuh mediasi untuk mencari perdamaian.',
          'Alternatif selain pengadilan: negosiasi, mediasi di luar pengadilan, atau arbitrase (jika diperjanjikan).',
        ],
      },
    ],
    caseStudy: {
      title: 'Studi Kasus: Utang Modal Usaha yang Tidak Dibayar',
      facts:
        'Budi meminjamkan uang Rp50 juta kepada Andi untuk modal usaha dengan surat perjanjian bermeterai dan tenggat pengembalian 6 bulan. Sudah lewat 3 bulan dari jatuh tempo, Andi hanya berjanji tanpa membayar.',
      analysis: [
        'Terdapat perjanjian sah dan kewajiban pengembalian yang jelas sehingga masuk ranah perdata (wanprestasi), bukan otomatis pidana penipuan.',
        'Budi sebaiknya menyimpan bukti perjanjian, bukti transfer, serta riwayat chat penagihan.',
        'Langkah berjenjang: kirim somasi tertulis, ajukan mediasi/negosiasi tertulis, dan bila tetap buntu dapat menempuh gugatan perdata (termasuk mekanisme Gugatan Sederhana jika memenuhi syarat).',
      ],
      takeaway:
        'Perjanjian tertulis dan bukti transfer adalah perlindungan utama dalam hubungan bisnis atau utang-piutang.',
    },
    simulation: {
      title: 'Simulasi Keputusan: Mitra Tidak Membayar Tagihan',
      scenario:
        'Anda pemilik jasa desain. Klien sudah menerima hasil desain sesuai kontrak Rp25 juta, tetapi sudah 45 hari lewat jatuh tempo belum membayar. Anda memiliki kontrak PDF dan bukti serah terima email.',
      prompt: 'Apa langkah awal paling tepat secara hukum perdata?',
      choices: [
        {
          label: 'Langsung memposting nama & foto klien di media sosial sebagai "penipu".',
          isBest: false,
          feedbackTitle: 'Berisiko Hukum Balik',
          feedback:
            'Memviralkan identitas dengan tuduhan "penipu" tanpa putusan pengadilan justru berisiko menimbulkan masalah hukum baru (pencemaran nama baik).',
        },
        {
          label: 'Mengirimkan somasi tertulis resmi berisi rincian tagihan, dasar kontrak, dan batas waktu pembayaran.',
          isBest: true,
          feedbackTitle: 'Langkah Tepat & Terukur',
          feedback:
            'Somasi berfungsi sebagai peringatan resmi sekaligus bukti bahwa Anda telah menagih secara patut. Ini juga membuka ruang pelunasan tanpa harus langsung ke pengadilan.',
        },
        {
          label: 'Menghapus chat penagihan lama karena kesal dan menunggu klien menghubungi sendiri.',
          isBest: false,
          feedbackTitle: 'Melemahkan Pembuktian',
          feedback:
            'Menghapus riwayat komunikasi menghilangkan alat bukti penting yang justru dibutuhkan jika sengketa berlanjut ke mediasi atau pengadilan.',
        },
      ],
    },
    quiz: [
      {
        question: 'Siapa yang berinisiatif mengajukan gugatan dalam perkara perdata?',
        options: [
          'Jaksa Penuntut Umum atas nama negara',
          'Pihak yang merasa hak perdatanya dirugikan (Penggugat)',
          'Hakim secara sepihak tanpa permohonan',
        ],
        correctIndex: 1,
        explanation:
          'Dalam hukum perdata, gugatan bersifat inisiatif privat dari pihak yang merasa dirugikan (Penggugat).',
      },
      {
        question: 'Seseorang tidak membayar cicilan sesuai surat perjanjian utang. Secara hukum, ini paling tepat dikategorikan sebagai...',
        options: ['Wanprestasi', 'Tindak pidana pencurian', 'Sengketa tata usaha negara'],
        correctIndex: 0,
        explanation:
          'Ingkar janji terhadap kewajiban yang lahir dari perjanjian yang sah disebut wanprestasi (Pasal 1243 KUHPerdata).',
      },
      {
        question: 'Apa fungsi utama mengirimkan somasi sebelum mengajukan gugatan wanprestasi?',
        options: [
          'Menangkap pihak yang berutang',
          'Memberi peringatan resmi dan menyatakan debitur lalai atas kewajibannya',
          'Menggantikan putusan hakim',
        ],
        correctIndex: 1,
        explanation:
          'Somasi adalah teguran tertulis resmi agar pihak lawan diberi kesempatan memenuhi kewajiban sekaligus menjadi bukti kelalaian.',
      },
    ],
  },
  {
    id: 'pidana',
    title: 'Hukum Pidana Dasar',
    shortDesc: 'Asas legalitas, praduga tak bersalah, alat bukti, dan proses peradilan.',
    duration: '10 menit',
    icon: <Gavel className="w-5 h-5" />,
    legalBasis: [
      'KUHP (UU No. 1 Tahun 2023 beserta aturan peralihannya)',
      'KUHAP (Kitab Undang-Undang Hukum Acara Pidana)',
      'UU No. 27 Tahun 2022 & UU ITE untuk delik siber tertentu',
    ],
    objectives: [
      'Memahami asas legalitas dan asas praduga tak bersalah.',
      'Mengetahui perbedaan laporan, pengaduan (delik aduan), dan tahapan proses pidana.',
      'Memahami minimal alat bukti yang sah dalam hukum acara pidana.',
    ],
    summary:
      'Hukum pidana mengatur perbuatan yang dilarang oleh negara karena mengganggu kepentingan dan ketertiban umum, serta mengancam sanksi pidana bagi pelakunya. Penuntutan dilakukan oleh negara melalui Jaksa Penuntut Umum.',
    sections: [
      {
        title: '1. Dua Asas Fundamental',
        body: 'Asas-asas ini menjadi pelindung warga negara agar kekuasaan negara tidak dijalankan secara sewenang-wenang.',
        points: [
          'Asas Legalitas (nullum delictum): seseorang hanya dapat dipidana jika perbuatannya sudah dilarang oleh aturan tertulis sebelum perbuatan dilakukan.',
          'Asas Praduga Tak Bersalah: setiap orang wajib dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap (inkracht).',
          'Delik biasa vs Delik aduan: delik biasa dapat diproses tanpa pengaduan korban, sedangkan delik aduan hanya diproses bila ada pengaduan dari pihak yang berhak.',
        ],
      },
      {
        title: '2. Tahapan Umum Proses Pidana',
        body: 'Dari sebuah laporan hingga putusan hakim, perkara pidana melewati beberapa tahap yang saling mengawasi:',
        points: [
          'Penyelidikan: memastikan apakah suatu peristiwa merupakan tindak pidana atau bukan.',
          'Penyidikan: mengumpulkan bukti untuk membuat terang tindak pidana dan menemukan tersangkanya.',
          'Penuntutan: Jaksa Penuntut Umum menyusun surat dakwaan dan melimpahkan perkara ke pengadilan.',
          'Persidangan & Putusan: pembuktian di depan hakim hingga putusan (bebas, lepas, atau pemidanaan).',
        ],
      },
      {
        title: '3. Standar Pembuktian Pidana',
        body: 'Untuk menjatuhkan pidana, hakim harus memiliki sekurang-kurangnya 2 alat bukti yang sah ditambah keyakinan bahwa tindak pidana benar terjadi dan terdakwa pelakunya.',
        points: [
          'Alat bukti KUHAP meliputi: keterangan saksi, keterangan ahli, surat, petunjuk, dan keterangan terdakwa.',
          'Bukti elektronik juga diakui dalam peraturan khusus seperti UU ITE.',
          'Menghapus atau memodifikasi bukti digital dapat menyulitkan proses verifikasi keasliannya.',
        ],
      },
    ],
    caseStudy: {
      title: 'Studi Kasus: Korban Penipuan Jual Beli Online',
      facts:
        'Sari membeli laptop bekas dari akun media sosial seharga Rp7 juta. Setelah transfer, akun penjual langsung memblokirnya dan barang tidak pernah dikirim.',
      analysis: [
        'Terdapat dugaan tipu muslihat/rangkaian kebohongan untuk menggerakkan orang menyerahkan uang.',
        'Sari harus segera menyimpan bukti transfer, nomor rekening, URL akun, serta tangkapan layar percakapan secara utuh.',
        'Laporan dapat dibuat ke kantor polisi terdekat sekaligus melaporkan rekening pelaku ke kanal resmi seperti CekRekening.id dan Indonesia Anti-Scam Centre.',
      ],
      takeaway:
        'Dalam perkara pidana, keutuhan bukti sejak awal sangat menentukan cepat lambatnya penyelidikan.',
    },
    simulation: {
      title: 'Simulasi Keputusan: Menghadapi Bukti Transaksi Penipuan',
      scenario:
        'Anda baru saja menyadari telah menjadi korban penipuan online. Pelaku masih mengirim pesan meminta transfer tambahan Rp1 juta sebagai "biaya admin pencairan".',
      prompt: 'Apa respons paling tepat?',
      choices: [
        {
          label: 'Transfer Rp1 juta lagi dengan harapan uang utama bisa kembali.',
          isBest: false,
          feedbackTitle: 'Kerugian Bertambah',
          feedback:
            'Modus "biaya admin" atau "biaya verifikasi" adalah pola penipuan lanjutan untuk menguras lebih banyak dana korban.',
        },
        {
          label: 'Berhenti mengirim uang, simpan seluruh bukti chat & transfer, lalu lapor ke bank dan kepolisian.',
          isBest: true,
          feedbackTitle: 'Respons Tepat',
          feedback:
            'Memutus kerugian lebih lanjut sambil mengamankan bukti utuh dan melapor melalui jalur resmi adalah langkah paling efektif dan aman.',
        },
        {
          label: 'Hapus seluruh percakapan lalu langsung ganti nomor HP.',
          isBest: false,
          feedbackTitle: 'Bukti Penting Hilang',
          feedback:
            'Tanpa tangkapan layar percakapan dan rincian rekening tujuan, proses pelaporan dan penelusuran akan jauh lebih sulit.',
        },
      ],
    },
    quiz: [
      {
        question: 'Apa makna dari asas praduga tak bersalah?',
        options: [
          'Seseorang langsung dianggap bersalah saat dilaporkan',
          'Seseorang dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap',
          'Terdakwa tidak boleh didampingi penasihat hukum',
        ],
        correctIndex: 1,
        explanation:
          'Setiap orang wajib dianggap tidak bersalah hingga kesalahannya dibuktikan dan diputus secara sah oleh pengadilan.',
      },
      {
        question: 'Berapa minimal alat bukti sah yang dibutuhkan hakim (ditambah keyakinan) untuk memutus pidana?',
        options: ['1 alat bukti', '2 alat bukti', '5 alat bukti'],
        correctIndex: 1,
        explanation:
          'KUHAP menganut sistem pembuktian negatif: minimal 2 alat bukti yang sah dan keyakinan hakim.',
      },
      {
        question: 'Tahap untuk mencari dan mengumpulkan bukti guna membuat terang tindak pidana dan menemukan tersangkanya disebut...',
        options: ['Penyidikan', 'Mediasi', 'Eksekusi'],
        correctIndex: 0,
        explanation:
          'Penyidikan adalah serangkaian tindakan penyidik untuk mengumpulkan bukti dan menemukan tersangka.',
      },
    ],
  },
  {
    id: 'kontrak',
    title: 'Dasar Kontrak & Perjanjian',
    shortDesc: '4 syarat sah Pasal 1320, klausul penting, dan risiko kontrak sepihak.',
    duration: '12 menit',
    icon: <FileSignature className="w-5 h-5" />,
    legalBasis: [
      'Pasal 1320 KUHPerdata (Syarat Sah Perjanjian)',
      'Pasal 1338 KUHPerdata (Asas Kebebasan Berkontrak & Pacta Sunt Servanda)',
      'UU ITE (Pengakuan Kontrak Elektronik yang Sah)',
    ],
    objectives: [
      'Mampu memeriksa 4 syarat sah perjanjian sebelum menandatangani kontrak.',
      'Memahami perbedaan akibat hukum "dapat dibatalkan" dan "batal demi hukum".',
      'Mengenali klausul wajib yang harus ada dalam kontrak kerja sama.',
    ],
    summary:
      'Setiap kesepakatan tertulis yang sah berlaku mengikat bagaikan undang-undang bagi pihak yang membuatnya (pacta sunt servanda). Karena itu, memahami isi kontrak sebelum tanda tangan jauh lebih murah daripada menyelesaikan sengketa di kemudian hari.',
    sections: [
      {
        title: '1. Empat Syarat Sah Perjanjian (Pasal 1320 KUHPerdata)',
        body: 'Keempat syarat dibagi menjadi dua kelompok dengan akibat hukum berbeda:',
        points: [
          'Syarat Subjektif (1) Sepakat mereka yang mengikatkan dirinya & (2) Cakap untuk membuat suatu perikatan. Jika dilanggar: perjanjian DAPAT DIBATALKAN.',
          'Syarat Objektif (3) Suatu hal tertentu (objek jelas) & (4) Suatu sebab yang halal (tidak melanggar hukum). Jika dilanggar: perjanjian BATAL DEMI HUKUM.',
        ],
      },
      {
        title: '2. Klausul Wajib dalam Kontrak Sehari-hari',
        body: 'Sebelum menandatangani perjanjian kerja sama, sewa, atau vendor, periksa minimal 6 komponen ini:',
        points: [
          'Identitas lengkap para pihak dan kewenangannya menandatangani.',
          'Ruang lingkup pekerjaan/barang, spesifikasi, dan tenggat waktu.',
          'Nilai pembayaran, jadwal termin, pajak, serta denda keterlambatan.',
          'Klausul kerahasiaan (NDA) dan hak kekayaan intelektual (jika relevan).',
          'Force majeure (keadaan memaksa) dan mekanisme pengakhiran kontrak.',
          'Pilihan penyelesaian sengketa (musyawarah, mediasi, pengadilan, atau arbitrase).',
        ],
      },
      {
        title: '3. Kontrak Digital & Chat WhatsApp',
        body: 'Kontrak tidak selalu harus di atas kertas bermeterai untuk sah secara hukum, meski bentuk tertulis yang rapi jauh lebih aman.',
        points: [
          'Meterai adalah pajak dokumen, bukan penentu sah atau tidaknya suatu perjanjian.',
          'Perjanjian elektronik yang memenuhi syarat sah tetap dapat mengikat para pihak.',
          'Selalu minta waktu untuk membaca dan jangan menandatangani kontrak yang masih memiliki bagian kosong.',
        ],
      },
    ],
    caseStudy: {
      title: 'Studi Kasus: Klausul Denda Tidak Seimbang',
      facts:
        'Rina menandatangani kontrak vendor tanpa membaca bagian akhir. Ternyata terdapat klausul bahwa keterlambatan 1 hari dikenai denda 10% per hari dari total nilai proyek dan tidak ada klausul force majeure.',
      analysis: [
        'Karena sudah ditandatangani dalam keadaan sadar dan cakap hukum, klausul tersebut berpotensi mengikat Rina.',
        'Rina dapat bernegosiasi secara tertulis untuk mengubah proporsi denda bila pekerjaan terdampak hal di luar kendalinya.',
        'Ke depan, seluruh klausul penalti dan pembatalan harus dibaca dan dinegosiasikan sebelum tanda tangan.',
      ],
      takeaway:
        'Prinsip kebebasan berkontrak memberi ruang negosiasi sebelum tanda tangan, bukan sesudahnya.',
    },
    simulation: {
      title: 'Simulasi Keputusan: Klien Minta Revisi di Luar Kontrak',
      scenario:
        'Dalam kontrak tertulis, Anda menyepakati pembuatan website dengan maksimal 2 kali revisi. Setelah selesai, klien meminta tambahan 5 halaman baru secara lisan tanpa tambahan biaya.',
      prompt: 'Apa langkah profesional dan aman secara hukum?',
      choices: [
        {
          label: 'Langsung kerjakan semuanya tanpa dokumen tambahan karena tidak enak menolak.',
          isBest: false,
          feedbackTitle: 'Berisiko Scope Creep & Sengketa',
          feedback:
            'Tanpa kesepakatan tertulis tambahan, Anda tidak memiliki dasar jelas untuk menagih biaya atau menyesuaikan tenggat waktu.',
        },
        {
          label: 'Kirimkan adendum/persetujuan tertulis yang merinci ruang lingkup tambahan, biaya, dan jadwal baru.',
          isBest: true,
          feedbackTitle: 'Kontrak Tetap Rapi & Terlindungi',
          feedback:
            'Adendum tertulis menjaga kejelasan hak dan kewajiban kedua pihak serta mencegah salah paham saat penagihan akhir.',
        },
        {
          label: 'Langsung membatalkan seluruh proyek sepihak dan mematikan website klien.',
          isBest: false,
          feedbackTitle: 'Berpotensi Dianggap Wanprestasi',
          feedback:
            'Penghentian sepihak di luar mekanisme pengakhiran kontrak justru dapat merugikan posisi hukum Anda sendiri.',
        },
      ],
    },
    quiz: [
      {
        question: 'Apa akibat hukum jika perjanjian melanggar syarat objektif (misalnya objeknya melanggar hukum)?',
        options: [
          'Tetap sah dan wajib dilaksanakan',
          'Batal demi hukum (dianggap tidak pernah ada)',
          'Hanya perlu diberi meterai tambahan',
        ],
        correctIndex: 1,
        explanation:
          'Tidak terpenuhinya syarat objektif (hal tertentu atau sebab yang halal) mengakibatkan perjanjian batal demi hukum.',
      },
      {
        question: 'Apakah perjanjian tanpa meterai otomatis tidak sah secara hukum?',
        options: [
          'Ya, selalu tidak sah',
          'Tidak, sah tidaknya ditentukan oleh Pasal 1320 KUHPerdata; meterai adalah kewajiban pajak dokumen',
          'Ya, kecuali ditandatangani di akhir bulan',
        ],
        correctIndex: 1,
        explanation:
          'Meterai merupakan pungutan pajak dokumen untuk kepentingan pembuktian di pengadilan, bukan syarat sah perjanjian.',
      },
      {
        question: 'Apa arti asas pacta sunt servanda?',
        options: [
          'Perjanjian yang sah berlaku seperti undang-undang bagi para pihak yang membuatnya',
          'Perjanjian boleh dibatalkan kapan saja secara sepihak',
          'Perjanjian hanya berlaku untuk badan hukum',
        ],
        correctIndex: 0,
        explanation:
          'Pasal 1338 KUHPerdata menegaskan bahwa perjanjian yang dibuat secara sah mengikat para pihak layaknya undang-undang.',
      },
    ],
  },
  {
    id: 'ketenagakerjaan',
    title: 'Dasar Ketenagakerjaan',
    shortDesc: 'PKWT vs PKWTT, hak normatif, lembur, dan mekanisme penyelesaian PHK.',
    duration: '12 menit',
    icon: <Briefcase className="w-5 h-5" />,
    legalBasis: [
      'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan (berlaku 28 Oktober 2026, mencabut UU 13/2003 & sebagian klaster ketenagakerjaan UU 6/2023)',
      'PP No. 35 Tahun 2021 (tetap berlaku sebagai aturan pelaksana sepanjang tidak bertentangan dengan UU 27/2026)',
      'UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial (PPHI)',
    ],
    objectives: [
      'Memahami 3 unsur hubungan kerja serta perbedaan PKWT dan PKWTT.',
      'Mengetahui hak normatif dasar pekerja (upah, cuti, lembur, jaminan sosial).',
      'Memahami tahapan penyelesaian perselisihan PHK: Bipartit, Tripartit, hingga PHI.',
    ],
    summary:
      'Hubungan kerja lahir dari perjanjian kerja antara pengusaha dan pekerja yang memuat tiga unsur: pekerjaan, upah, dan perintah. Pemahaman aturan ketenagakerjaan penting baik bagi pekerja maupun pemilik usaha.',
    sections: [
      {
        title: '1. PKWT (Kontrak) vs PKWTT (Tetap)',
        body: 'Dua jenis perjanjian kerja utama ini memiliki konsekuensi berbeda saat kontrak berakhir atau terjadi PHK:',
        points: [
          'PKWT (Perjanjian Kerja Waktu Tertentu): wajib tertulis, tidak boleh ada masa percobaan (probation), dan berhak atas uang kompensasi saat jangka waktu berakhir sesuai PP 35/2021.',
          'PKWTT (Perjanjian Kerja Waktu Tidak Tertentu): dapat menerapkan masa percobaan maksimal 3 bulan (wajib tertulis). Jika terjadi PHK, terdapat komponen Uang Pesangon (UP), UPMK, dan UPH sesuai alasan PHK.',
        ],
      },
      {
        title: '2. Hak Normatif Dasar Pekerja',
        body: 'Hak normatif adalah batas perlindungan minimum yang tidak boleh dikurangi oleh perjanjian kerja:',
        points: [
          'Upah yang memenuhi ketentuan upah minimum yang berlaku dan dibayar tepat waktu.',
          'Waktu kerja standar (40 jam/minggu) dan upah lembur jika bekerja melebihi jam kerja.',
          'Cuti tahunan minimal 12 hari kerja setelah bekerja 12 bulan terus-menerus.',
          'Kepesertaan jaminan sosial (BPJS Kesehatan dan BPJS Ketenagakerjaan).',
        ],
      },
      {
        title: '3. Alur Penyelesaian Perselisihan (PPHI)',
        body: 'Jika terjadi perselisihan hak atau PHK, penyelesaian wajib dilakukan secara bertahap:',
        points: [
          '1) Bipartit: perundingan langsung antara pekerja dan pengusaha (maksimal 30 hari kerja).',
          '2) Mediasi / Konsiliasi (Tripartit): bila bipartit gagal, catatkan ke Disnaker setempat untuk difasilitasi mediator atau konsiliator (tidak langsung menggugat ke pengadilan).',
          '3) Pengadilan Hubungan Industrial (PHI): langkah hukum lanjutan bila mediasi belum mencapai kesepakatan.',
        ],
      },
    ],
    caseStudy: {
      title: 'Studi Kasus: Kontrak PKWT Berakhir Tanpa Kompensasi',
      facts:
        'Dian bekerja dengan kontrak PKWT selama 1 tahun. Saat kontrak selesai dan tidak diperpanjang, perusahaan menyatakan tidak ada uang kompensasi karena "kontrak habis sendiri".',
      analysis: [
        'Berdasarkan PP No. 35 Tahun 2021, pekerja PKWT yang telah memiliki masa kerja paling sedikit 1 bulan secara terus-menerus berhak atas uang kompensasi saat PKWT berakhir.',
        'Untuk masa kerja 12 bulan penuh, besaran kompensasinya adalah 1 bulan upah.',
        'Dian dapat menyampaikan permintaan secara tertulis dengan sopan, lalu menempuh bipartit atau berkonsultasi ke Disnaker jika tidak ada tanggapan.',
      ],
      takeaway:
        'Banyak pekerja PKWT belum mengetahui hak uang kompensasi akhir kontrak yang dijamin oleh PP 35/2021.',
    },
    simulation: {
      title: 'Simulasi Keputusan: Diminta Tanda Tangan Surat Resign Saat PHK',
      scenario:
        'Atasan memanggil Anda dan mengatakan posisi Anda dihapus karena efisiensi. Ia menyodorkan surat pengunduran diri (resign) agar Anda tanda tangani saat itu juga supaya "proses cepat".',
      prompt: 'Apa keputusan paling bijak secara hukum?',
      choices: [
        {
          label: 'Langsung menandatangani surat resign agar tidak terjadi perdebatan.',
          isBest: false,
          feedbackTitle: 'Berisiko Kehilangan Hak PHK',
          feedback:
            'Jika tercatat sebagai pengunduran diri atas kemauan sendiri, perhitungan hak yang diterima bisa jauh lebih kecil dibandingkan PHK karena efisiensi.',
        },
        {
          label: 'Minta waktu membaca dan meminta surat pemberitahuan PHK tertulis beserta rincian hak normatifnya.',
          isBest: true,
          feedbackTitle: 'Langkah Tepat & Profesional',
          feedback:
            'Anda berhak menerima alasan tertulis dan memeriksa kesesuaian perhitungan pesangon/kompensasi sebelum menyetujui dokumen apa pun.',
        },
        {
          label: 'Langsung tidak masuk kerja tanpa pemberitahuan apa pun.',
          isBest: false,
          feedbackTitle: 'Berisiko Dianggap Mangkir',
          feedback:
            'Tidak hadir berturut-turut tanpa alasan sah dapat membuat posisi hukum Anda melemah karena dianggap mengundurkan diri akibat mangkir.',
        },
      ],
    },
    quiz: [
      {
        question: 'Tiga unsur utama yang menandai adanya hubungan kerja adalah...',
        options: [
          'Pekerjaan, upah, dan perintah',
          'Modal, saham, dan dividen',
          'Sewa tempat, listrik, dan keamanan',
        ],
        correctIndex: 0,
        explanation:
          'UU Ketenagakerjaan menegaskan hubungan kerja terdiri dari unsur pekerjaan, upah, dan perintah.',
      },
      {
        question: 'Apakah kontrak kerja PKWT diperbolehkan mencantumkan masa percobaan (probation)?',
        options: [
          'Boleh hingga 12 bulan',
          'Tidak boleh; jika dicantumkan, masa percobaan batal demi hukum',
          'Boleh asal ada saksi',
        ],
        correctIndex: 1,
        explanation:
          'UU Ketenagakerjaan dan PP 35/2021 melarang masa percobaan dalam PKWT.',
      },
      {
        question: 'Langkah pertama yang wajib ditempuh saat terjadi perselisihan PHK adalah...',
        options: [
          'Perundingan Bipartit antara pekerja dan pengusaha',
          'Langsung mengajukan kasasi ke Mahkamah Agung',
          'Mengirim surat ke kelurahan',
        ],
        correctIndex: 0,
        explanation:
          'Berdasarkan UU PPHI, setiap perselisihan hubungan industrial wajib diupayakan penyelesaiannya melalui perundingan bipartit terlebih dahulu.',
      },
    ],
  },
];

const STORAGE_KEY = 'hp_foundations_progress_v1';

const FoundationsPage: React.FC<FoundationsPageProps> = ({ onBack }) => {
  const [selectedId, setSelectedId] = useState(MODULES[0].id);
  const [simChoices, setSimChoices] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const mod = MODULES.find((m) => m.id === selectedId) || MODULES[0];
  const modSimPicked = simChoices[mod.id];
  const modQuiz = quizAnswers[mod.id] || {};
  const quizAnsweredCount = Object.keys(modQuiz).length;
  const quizCorrectCount = mod.quiz.filter((q, idx) => modQuiz[idx] === q.correctIndex).length;

  useEffect(() => {
    const simDone = simChoices[mod.id] !== undefined;
    const quizDone = quizAnsweredCount === mod.quiz.length;
    if (simDone && quizDone && !completedModules.includes(mod.id)) {
      const updated = [...completedModules, mod.id];
      setCompletedModules(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
    }
  }, [simChoices, quizAnsweredCount, mod.id, mod.quiz.length, completedModules]);

  const overallPercent = Math.round((completedModules.length / MODULES.length) * 100);

  const handleResetModule = () => {
    setSimChoices((prev) => {
      const next = { ...prev };
      delete next[mod.id];
      return next;
    });
    setQuizAnswers((prev) => {
      const next = { ...prev };
      delete next[mod.id];
      return next;
    });
  };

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
            <BookOpen className="w-3.5 h-3.5" />
            Jalur Belajar Hukum Dasar Interaktif
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Belajar Hukum untuk Pemula
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Kuasai 4 fondasi hukum Indonesia secara menyeluruh: materi terstruktur, dasar hukum resmi, studi kasus nyata, simulasi pengambilan keputusan, dan kuis pemahaman di tiap modul.
          </p>

          <div className="mt-6 max-w-md bg-white/10 border border-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="text-[#C9A15A] inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                Progres Belajar Anda
              </span>
              <span>
                {completedModules.length}/{MODULES.length} modul selesai ({overallPercent}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#C9A15A] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Module Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULES.map((m, idx) => {
            const active = m.id === selectedId;
            const done = completedModules.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  active
                    ? 'bg-[#071936] text-white border-[#071936] shadow-md'
                    : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C9A15A]">
                      Modul {idx + 1} · {m.duration}
                    </span>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <span className={active ? 'text-[#C9A15A]' : 'text-slate-400'}>{m.icon}</span>
                    )}
                  </div>
                  <p className="font-bold text-sm mb-1">{m.title}</p>
                  <p className={`text-xs leading-relaxed ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {m.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Module Content */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071936] mb-2">{mod.title}</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base max-w-3xl">
                {mod.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetModule}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi Simulasi &amp; Kuis
            </button>
          </div>

          {/* Learning Objectives & Legal Basis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#071936] mb-3 inline-flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#C9A15A]" />
                Tujuan Pembelajaran
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {mod.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-[#C9A15A] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-[#071936]/[0.03] border border-[#071936]/15">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#071936] mb-3 inline-flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-[#C9A15A]" />
                Dasar Hukum Acuan
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {mod.legalBasis.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Sections */}
          <div className="space-y-5">
            {mod.sections.map((sec) => (
              <div
                key={sec.title}
                className="p-5 sm:p-6 rounded-xl border border-slate-200 bg-white space-y-3"
              >
                <h3 className="text-lg font-bold text-[#071936]">{sec.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{sec.body}</p>
                <ul className="space-y-2 text-sm text-slate-700 pt-1">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Case Study */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Lightbulb className="w-4 h-4" />
              {mod.caseStudy.title}
            </div>
            <p className="text-sm text-amber-950 leading-relaxed font-medium">
              {mod.caseStudy.facts}
            </p>
            <div className="pt-2 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Analisis Hukum:
              </p>
              <ul className="space-y-1.5 text-sm text-amber-950 list-disc pl-5">
                {mod.caseStudy.analysis.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <p className="text-xs sm:text-sm text-amber-900 pt-2 border-t border-amber-200">
              <span className="font-bold">Intisari:</span> {mod.caseStudy.takeaway}
            </p>
          </div>

          {/* Interactive Simulation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#071936] text-white space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9A15A]">
              <Sparkles className="w-4 h-4" />
              Simulasi Keputusan Interaktif
            </div>
            <h3 className="text-xl font-bold">{mod.simulation.title}</h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {mod.simulation.scenario}
            </p>
            <p className="text-sm font-semibold text-[#C9A15A]">{mod.simulation.prompt}</p>
            <div className="space-y-2.5">
              {mod.simulation.choices.map((choice, idx) => {
                const picked = modSimPicked === idx;
                const answered = modSimPicked !== undefined;
                let style = 'bg-white/10 border-white/20 text-white hover:border-[#C9A15A]';
                if (answered) {
                  if (choice.isBest) {
                    style = 'bg-emerald-500/20 border-emerald-400 text-white';
                  } else if (picked) {
                    style = 'bg-red-500/20 border-red-400 text-white';
                  }
                }
                return (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={() => setSimChoices((prev) => ({ ...prev, [mod.id]: idx }))}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-all ${style}`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
            {modSimPicked !== undefined && (
              <div
                className={`p-4 rounded-xl border text-sm ${
                  mod.simulation.choices[modSimPicked].isBest
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
                    : 'bg-amber-500/15 border-amber-400/50 text-amber-100'
                }`}
              >
                <p className="font-bold mb-1">
                  {mod.simulation.choices[modSimPicked].feedbackTitle}
                </p>
                <p className="leading-relaxed">
                  {mod.simulation.choices[modSimPicked].feedback}
                </p>
              </div>
            )}
          </div>

          {/* 3-Question Quiz */}
          <div className="pt-2 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-xl font-bold text-[#071936]">
                Kuis Pemahaman Modul ({mod.quiz.length} Soal)
              </h3>
              {quizAnsweredCount > 0 && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#071936] text-[#C9A15A]">
                  Skor Sementara: {quizCorrectCount}/{mod.quiz.length}
                </span>
              )}
            </div>

            {mod.quiz.map((q, qIdx) => {
              const picked = modQuiz[qIdx];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.question}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                >
                  <p className="text-sm sm:text-base font-semibold text-[#071936]">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = picked === optIdx;
                      let style = 'bg-white border-slate-200 text-slate-700 hover:border-[#C9A15A]';
                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (chosen) {
                          style = 'bg-red-50 border-red-400 text-red-900';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [mod.id]: { ...(prev[mod.id] || {}), [qIdx]: optIdx },
                            }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div
                      className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-bold mb-0.5">
                          {isCorrect ? 'Benar.' : 'Kurang tepat.'}
                        </p>
                        <p>{q.explanation}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default FoundationsPage;
