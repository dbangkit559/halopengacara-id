
import { Lawyer, Specialization, Article, Booking, LawyerRegistration, ServicePackage, ConsultationMessage } from './types';

export const MOCK_LAWYERS: Lawyer[] = [
  {
    id: '1',
    role: 'LAWYER',
    email: 'budi.santoso@halopengacara.id',
    name: 'Budi Santoso, S.H., M.H.',
    title: 'Senior Partner',
    specialization: [Specialization.CRIMINAL, Specialization.CIVIL],
    location: 'Jakarta Selatan',
    experienceYears: 15,
    rating: 4.9,
    reviewCount: 120,
    hourlyRate: 1500000,
    imageUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400',
    about: 'Pengacara berpengalaman dalam kasus pidana kompleks and sengketa perdata skala nasional. Mantan jaksa dengan pemahaman mendalam tentang sistem peradilan.',
    summary: 'Spesialis Pidana & Perdata dengan rekam jejak penyelesaian kasus strategis.',
    isVerified: true,
    isFeatured: true,
    education: ['S2 Hukum UI', 'S1 Hukum UNPAD'],
    languages: ['Indonesia', 'Inggris'],
    address: 'Sudirman Central Business District, Lt. 12, Jakarta Selatan',
    username: 'budi.santoso',
    password: 'password123',
    reviews: []
  },
  {
    id: '2',
    role: 'LAWYER',
    email: 'siti.aminah@halopengacara.id',
    name: 'Siti Aminah, S.H.',
    title: 'Konsultan Hukum Keluarga',
    specialization: [Specialization.FAMILY],
    location: 'Surabaya',
    experienceYears: 8,
    rating: 4.8,
    reviewCount: 85,
    hourlyRate: 750000,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    about: 'Ahli mediasi perceraian, pembagian harta gono-gini, dan hak asuh anak dengan pendekatan yang humanis dan solutif.',
    summary: 'Pakar hukum keluarga dengan pendekatan mediasi yang efektif.',
    isVerified: true,
    isFeatured: true,
    education: ['S1 Hukum UNAIR'],
    languages: ['Indonesia', 'Jawa'],
    address: 'Jl. Ahmad Yani No. 15, Surabaya, Jawa Timur',
    reviews: []
  },
  {
    id: '3',
    role: 'LAWYER',
    email: 'hendra.wijaya@halopengacara.id',
    name: 'Hendra Wijaya, S.H., LL.M.',
    title: 'Corporate Legal Expert',
    specialization: [Specialization.CORPORATE, Specialization.INTELLECTUAL_PROPERTY],
    location: 'Jakarta Pusat',
    experienceYears: 12,
    rating: 4.9,
    reviewCount: 64,
    hourlyRate: 2000000,
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    about: 'Berpengalaman menangani merger, akuisisi, dan perlindungan kekayaan intelektual untuk startup maupun perusahaan multinasional.',
    summary: 'Ahli hukum bisnis internasional dan perlindungan aset intelektual.',
    isVerified: true,
    isFeatured: true,
    education: ['LL.M. Leiden University', 'S1 Hukum UI'],
    languages: ['Indonesia', 'Inggris', 'Belanda'],
    address: 'Menara Thamrin, Lt. 24, Jakarta Pusat',
    reviews: []
  },
  {
    id: '4',
    role: 'LAWYER',
    email: 'diana.putri@halopengacara.id',
    name: 'Diana Putri, S.H., M.Kn.',
    title: 'Property & Land Expert',
    specialization: [Specialization.PROPERTY, Specialization.CIVIL],
    location: 'Bandung',
    experienceYears: 10,
    rating: 4.7,
    reviewCount: 42,
    hourlyRate: 1200000,
    imageUrl: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=400',
    about: 'Spesialis sengketa lahan, legalitas sertifikat, dan transaksi real estate. Membantu klien mengamankan aset properti dengan kepastian hukum.',
    summary: 'Pakar hukum properti dan pertanahan terpercaya di Jawa Barat.',
    isVerified: true,
    education: ['S2 Kenotariatan UNPAD'],
    languages: ['Indonesia', 'Sunda'],
    address: 'Jl. Asia Afrika No. 88, Bandung',
    reviews: []
  },
  {
    id: '5',
    role: 'LAWYER',
    email: 'marcus.tobing@halopengacara.id',
    name: 'Marcus Tobing, S.H.',
    title: 'Labor Union Specialist',
    specialization: [Specialization.LABOR],
    location: 'Medan',
    experienceYears: 20,
    rating: 4.9,
    reviewCount: 156,
    hourlyRate: 900000,
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    about: 'Pejuang hak buruh dan spesialis sengketa hubungan industrial (PHI). Berpengalaman menangani kasus PHK sepihak dan negosiasi PKB.',
    summary: 'Advokat senior spesialis hukum ketenagakerjaan dengan rekam jejak kemenangan PHI.',
    isVerified: true,
    education: ['S1 Hukum USU'],
    languages: ['Indonesia', 'Batak'],
    address: 'Jl. Diponegoro No. 12, Medan, Sumatera Utara',
    reviews: []
  },
  {
    id: '6',
    role: 'LAWYER',
    email: 'ahmad.faisal@halopengacara.id',
    name: 'Ahmad Faisal, S.H., M.Ak.',
    title: 'Tax Litigation Specialist',
    specialization: [Specialization.TAX, Specialization.CIVIL],
    location: 'Jakarta Selatan',
    experienceYears: 14,
    rating: 4.9,
    reviewCount: 92,
    hourlyRate: 1800000,
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    about: 'Pakar hukum perpajakan dengan latar belakang akuntansi. Berpengalaman dalam menangani banding pajak dan sengketa bea cukai di Pengadilan Pajak.',
    summary: 'Ahli sengketa pajak dan perdata dengan akurasi analisis finansial tinggi.',
    isVerified: true,
    isFeatured: true,
    education: ['S1 Hukum UI', 'S1 Akuntansi STAN'],
    languages: ['Indonesia', 'Inggris'],
    address: 'District 8 Treasury Tower, Jakarta Selatan',
    reviews: []
  },
  {
    id: '7',
    role: 'LAWYER',
    email: 'siska.pratama@halopengacara.id',
    name: 'Siska Pratama, S.H., LL.M.',
    title: 'IP & Creative Economy Counsel',
    specialization: [Specialization.INTELLECTUAL_PROPERTY],
    location: 'Semarang',
    experienceYears: 7,
    rating: 4.8,
    reviewCount: 53,
    hourlyRate: 950000,
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    about: 'Membantu kreator dan perusahaan teknologi dalam pendaftaran merek, paten, dan perlindungan data pribadi (PDP). Fokus pada ekosistem ekonomi digital.',
    summary: 'Spesialis HAKI dan hukum teknologi untuk Startup & UMKM.',
    isVerified: true,
    education: ['LL.M. Monash University', 'S1 Hukum UNDIP'],
    languages: ['Indonesia', 'Inggris'],
    address: 'Jl. Pemuda No. 142, Semarang, Jawa Tengah',
    reviews: []
  },
  {
    id: '8',
    role: 'LAWYER',
    email: 'bambang.s@halopengacara.id',
    name: 'Bambang Sugiharto, S.H.',
    title: 'Criminal Defense Attorney',
    specialization: [Specialization.CRIMINAL],
    location: 'Makassar',
    experienceYears: 22,
    rating: 4.9,
    reviewCount: 210,
    hourlyRate: 1300000,
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    about: 'Advokat litigasi senior di Indonesia Timur. Spesialis pembelaan tindak pidana korupsi, narkotika, dan kasus pidana umum berat lainnya.',
    summary: 'Litigator tangguh dengan jam terbang tinggi di sistem peradilan pidana.',
    isVerified: true,
    education: ['S1 Hukum UNHAS'],
    languages: ['Indonesia', 'Makassar', 'Bugis'],
    address: 'Jl. Ratulangi No. 45, Makassar, Sulawesi Selatan',
    reviews: []
  },
  {
    id: '9',
    role: 'LAWYER',
    email: 'maya.indah@halopengacara.id',
    name: 'Maya Indah, S.H., M.H.',
    title: 'Employment & HR Compliance',
    specialization: [Specialization.LABOR, Specialization.CORPORATE],
    location: 'Surabaya',
    experienceYears: 11,
    rating: 4.7,
    reviewCount: 78,
    hourlyRate: 850000,
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    about: 'Konsultan strategis untuk departemen HR. Ahli dalam penyusunan draf kontrak kerja, peraturan perusahaan, dan mitigasi risiko PHK massal.',
    summary: 'Pakar regulasi ketenagakerjaan dan kepatuhan korporasi.',
    isVerified: true,
    education: ['S2 Hukum UNAIR', 'S1 Hukum UB'],
    languages: ['Indonesia', 'Madura'],
    address: 'Pakuwon Center Lt. 18, Surabaya',
    reviews: []
  },
  {
    id: '10',
    role: 'LAWYER',
    email: 'rizky.p@halopengacara.id',
    name: 'Rizky Pratama, S.H.',
    title: 'Tech & Fintech Specialist',
    specialization: [Specialization.CORPORATE, Specialization.GENERAL],
    location: 'Tangerang',
    experienceYears: 6,
    rating: 4.6,
    reviewCount: 31,
    hourlyRate: 1100000,
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    about: 'Memandu perusahaan fintech dalam perizinan OJK dan Bank Indonesia. Ahli dalam hukum siber dan perlindungan konsumen digital.',
    summary: 'Advokat muda progresif spesialis regulasi ekonomi digital.',
    isVerified: true,
    education: ['S1 Hukum UI'],
    languages: ['Indonesia', 'Inggris'],
    address: 'BSD Green Office Park, Tangerang Selatan',
    reviews: []
  }
];

export const MOCK_SERVICES: ServicePackage[] = [
  {
    id: 'pt-standard',
    category: 'BUSINESS',
    title: 'Pendirian PT/CV Lengkap',
    description: 'Solusi badan hukum komprehensif dari hulu ke hilir. Termasuk pengecekan nama, akta notaris, hingga aktivasi NIB via OSS-RBA.',
    iconId: 'building',
    processingTime: '5-7 Hari Kerja',
    features: [
      'Pengecekan & Booking 3 Opsi Nama',
      'Draf Anggaran Dasar & Akta Notaris',
      'SK Pengesahan Kemenkumham Resmi',
      'NIB (Nomor Induk Berusaha) Teraktivasi',
      'NPWP Badan & SKT Pajak Digital',
      'Akses Cloud Storage Dokumen 1 Tahun'
    ],
    priceNote: 'Paket Komplit (All-in)',
    price: 4500000,
    requirements: [
      'KTP & NPWP Minimal 2 Pemegang Saham',
      'Susunan Direksi & Komisaris',
      'Alamat Domisili Usaha (Sertifikat/Sewa)',
      'Detail Bidang Usaha (KBLI 2020)',
      'Modal Dasar & Modal Disetor'
    ]
  },
  {
    id: 'contract-review-premium',
    category: 'CONTRACT',
    title: 'Review Dokumen Perjanjian',
    description: 'Audit strategis terhadap draf kontrak bisnis Anda untuk mendeteksi klausul risiko (trap clauses) dan mengamankan posisi tawar Anda.',
    iconId: 'file-text',
    processingTime: '24-48 Jam',
    features: [
      'Analisis Risiko Klausul Penalti & Ganti Rugi',
      'Audit Mekanisme Penyelesaian Sengketa',
      'Optimasi Pasal Force Majeure & NDA',
      'Simulasi Audit Awal dengan Legal-AI v3',
      '1x Sesi Video Penjelasan Hasil (15 Menit)',
      'Sertifikat Review Berstempel Kantor Hukum'
    ],
    priceNote: 'Maksimal 20 Halaman',
    price: 1250000,
    requirements: [
      'Draf Dokumen Kontrak (.docx/.pdf)',
      'Konteks Kerjasama / Latar Belakang',
      'Identitas Para Pihak (KTP/NIB)'
    ]
  },
  {
    id: 'legal-consultation-vip',
    category: 'LITIGATION',
    title: 'Konsultasi Online VIP',
    description: 'Akses tatap muka virtual eksklusif dengan Advokat Senior untuk strategi penyelesaian kasus secara privat, cepat, dan solutif.',
    iconId: 'video',
    processingTime: 'Respon < 15 Menit',
    features: [
      'Video Call 60 Menit via Private Room',
      'Kronologi Kasus Dirangkum oleh AI',
      'Legal Opinion Awal Secara Tertulis',
      'Analisis Peluang Menang di Pengadilan',
      'Enkripsi Data Sesi 256-bit (AES)',
      'Prioritas Booking Sesi Lanjutan'
    ],
    priceNote: 'Per Sesi 1 Jam',
    price: 500000,
    requirements: [
      'Ringkasan Singkat Permasalahan',
      'Dokumen Pendukung (Jika Ada)',
      'Identitas Diri (KTP)'
    ]
  },
  {
    id: 'haki-registration',
    category: 'IP',
    title: 'Pendaftaran Merek (UMKM)',
    description: 'Lindungi identitas bisnis Anda dari plagiarisme. Kami menangani pendaftaran ke DJKI hingga terbit sertifikat merek.',
    iconId: 'copyright',
    processingTime: '12-18 Bulan (DJKI)',
    features: [
      'Pengecekan Kemiripan Nama Merek',
      'Analisis Potensi Diterima/Ditolak',
      'Penyusunan Formulir & Klasifikasi Kelas',
      'Pembayaran PNBP Resmi Negara',
      'Monitoring Berkala Status Publikasi',
      'Pengiriman Sertifikat Merek Fisik'
    ],
    priceNote: 'Per 1 Nama & 1 Kelas',
    price: 2500000,
    requirements: [
      'Logo Merek (High-Res)',
      'KTP Pemilik / NIB Perusahaan',
      'Daftar Barang/Jasa yang Dijual',
      'Surat Pernyataan Kepemilikan'
    ]
  },
  {
    id: 'hr-compliance-kit',
    category: 'BUSINESS',
    title: 'Penyusunan Peraturan Perusahaan',
    description: 'Wajib bagi perusahaan dengan 10+ karyawan. Pastikan hubungan industrial Anda harmonis dan sesuai UU Cipta Kerja.',
    iconId: 'briefcase',
    processingTime: '10-14 Hari Kerja',
    features: [
      'Draf PP Sesuai Regulasi Terbaru',
      'Audit Draf Kontrak Kerja (PKWT/PKWTT)',
      'Ketentuan Skala Upah & Lembur',
      'Mekanisme Disiplin & Sanksi',
      'Prosedur Pengunduran Diri & PHK',
      'Asistensi Pengesahan di Disnaker'
    ],
    priceNote: 'Paket Kepatuhan HR',
    price: 5500000,
    requirements: [
      'Struktur Organisasi Perusahaan',
      'Kebijakan Jam Kerja & Cuti Saat Ini',
      'Sistem Penggajian & Tunjangan',
      'Profil Umum Perusahaan'
    ]
  },
  {
    id: 'legal-warning-notice',
    category: 'LITIGATION',
    title: 'Somasi',
    description: 'Langkah hukum tegas berupa teguran formal. Kami bantu menyusun dan mengirimkan surat peringatan hukum (Somasi) yang kuat dan tepat sasaran.',
    iconId: 'file-text',
    processingTime: '3-5 Hari Kerja',
    features: [
      'Analisis Bukti Wanprestasi',
      'Penyusunan Narasi Somasi Formal',
      'Pengiriman Via Kurir Terlacak',
      '1x Sesi Mediasi dengan Pihak Lawan',
      'Laporan Hasil Tanggapan Lawan',
      'Rekomendasi Langkah Gugatan Lanjutan'
    ],
    priceNote: 'Hingga 3x Pengiriman',
    price: 1800000,
    requirements: [
      'Bukti Perjanjian / Chat / Invoice',
      'Bukti Transfer / Rekening Koran',
      'Identitas & Alamat Pihak Tertuju',
      'Kronologi Kejadian Singkat'
    ]
  }
];

export const LOCATIONS = ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Utara', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Makassar', 'Tangerang'];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'art1',
    title: 'Panduan Legalitas Startup 2024',
    excerpt: 'Langkah hukum krusial bagi pendiri startup di Indonesia agar terhindar dari sengketa di masa depan.',
    content: 'Isi konten lengkap mengenai PT, NIB, dan HKI...',
    summary: 'Ringkasan AI: Startup butuh badan hukum dan perlindungan merek sejak dini untuk keamanan operasional.',
    authorId: '1',
    authorName: 'Budi Santoso',
    authorImageUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=100',
    category: Specialization.CORPORATE,
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    publishedAt: '2024-01-10',
    readTime: '5 min',
    sources: [
      { title: 'Undang-Undang Nomor 11 Tahun 2020 tentang Cipta Kerja', regulation: 'UU 11/2020', url: 'https://peraturan.go.id', note: 'Perubahan atas UU No. 40 Tahun 2007 tentang Perseroan Terbatas — pendirian & modal PT' },
      { title: 'Peraturan Pemerintah Nomor 5 Tahun 2021 tentang Penyelenggaraan Perizinan Berusaha Berbasis Risiko', regulation: 'PP 8/2021', url: 'https://peraturan.go.id', note: 'NIB, OSS, dan perizinan berusaha berbasis risiko' },
      { title: 'Undang-Undang Nomor 13 Tahun 2016 tentang Paten dan UU Nomor 30 Tahun 2000 tentang Hak Cipta', regulation: 'UU 13/2016; UU 30/2000', url: 'https://peraturan.go.id', note: 'Perlindungan HKI untuk merek, paten, dan hak cipta' },
    ],
    status: 'PUBLISHED'
  },
  {
    id: 'art2',
    title: 'Hak Pekerja Saat PHK Sepihak',
    excerpt: 'Kenali hak pesangon, uang penghargaan masa kerja, dan langkah hukum PHI sesuai UU Cipta Kerja.',
    content: 'Pekerja memiliki hak atas kompensasi yang diatur dalam undang-undang...',
    summary: 'Ringkasan AI: Pekerja berhak atas pesangon dan uang penggantian hak jika terjadi pemutusan hubungan kerja.',
    authorId: '5',
    authorName: 'Marcus Tobing',
    authorImageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100',
    category: Specialization.LABOR,
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800',
    publishedAt: '2024-02-15',
    readTime: '7 min',
    sources: [
      { title: 'Undang-Undang Nomor 13 Tahun 2003 tentang Ketenagakerjaan', regulation: 'UU 13/2003', url: 'https://peraturan.go.id', note: 'Pasal-pasal PHK, pesangon, dan uang penggantian hak' },
      { title: 'Peraturan Pemerintah Nomor 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja dan PHK', regulation: 'PP 35/2021', url: 'https://peraturan.go.id', note: 'Ketentuan pelaksanaan PHK dan perhitungan pesangon (turunan UU Cipta Kerja)' },
      { title: 'Peraturan Mahkamah Agung tentang Prosedur Pengajuan Perselisihan Hubungan Industrial', regulation: 'Perma 1/2016', url: 'https://jdih.mahkamahagung.go.id', note: 'Jalur Bipartit, Mediasi, hingga Pengadilan Hubungan Industrial' },
    ],
    status: 'PUBLISHED'
  },
  {
    id: 'art3',
    title: 'Cara Cek Keaslian Sertifikat Tanah',
    excerpt: 'Jangan sampai tertipu sertifikat ganda. Berikut cara verifikasi ke Kantor Pertanahan setempat.',
    content: 'Pengecekan sertifikat tanah sangat krusial sebelum melakukan transaksi jual beli properti...',
    summary: 'Ringkasan AI: Verifikasi sertifikat ke BPN adalah langkah wajib untuk mencegah sengketa kepemilikan lahan.',
    authorId: '4',
    authorName: 'Diana Putri',
    authorImageUrl: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=100',
    category: Specialization.PROPERTY,
    imageUrl: 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&q=80&w=800',
    publishedAt: '2024-03-01',
    readTime: '6 min',
    sources: [
      { title: 'Undang-Undang Pokok Agraria (UU No. 5 Tahun 1960) dan PP No. 18 Tahun 2021 tentang pendaftaran tanah', regulation: 'UUPA 1960; PP 18/2021', url: 'https://peraturan.go.id', note: 'Dasar hak atas tanah dan pendaftaran tanah sistematis' },
      { title: 'Peraturan Pemerintah Nomor 18 Tahun 2021 tentang Tata Cara Pendaftaran Tanah', regulation: 'PP 18/2021', url: 'https://peraturan.go.id', note: 'Turunan UU Cipta Kerja — pendaftaran tanah dan sertifikat' },
      { title: 'Peraturan Menteri ATR/BPN tentang Verifikasi dan Validasi Data Yuridis', regulation: 'Permen ATR/BPN', url: 'https://www.atrbpn.go.id', note: 'Verifikasi keaslian dan pemblokiran sertifikat' },
    ],
    status: 'PUBLISHED'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BK-12345',
    clientName: 'Andi Wijaya',
    clientEmail: 'andi@email.com',
    clientPhone: '0812345678',
    lawyerId: '1',
    lawyerName: 'Budi Santoso',
    date: '2024-03-20',
    time: '14:00',
    status: 'CONFIRMED',
    note: 'Konsultasi bisnis mengenai draft kontrak kerja sama.',
    createdAt: '2024-03-15',
    amount: 1500000
  }
];

export const MOCK_REGISTRATIONS: LawyerRegistration[] = [
  {
    id: 'REG-001',
    name: 'Andriana, S.H.',
    email: 'andriana@law.com',
    phone: '0811999888',
    nia: '99.88776',
    organization: 'PERADI',
    specialization: Specialization.PROPERTY,
    yearSworn: 2015,
    status: 'PENDING',
    submittedAt: '2024-03-10',
    documentsUrl: '#'
  }
];

export const MOCK_CHAT_HISTORY: ConsultationMessage[] = [
  {
    id: '1',
    sender: 'lawyer',
    text: 'Halo! Saya sudah membaca catatan konsultasi Anda mengenai masalah kontrak bisnis yang Anda alami.',
    timestamp: '09:00',
    type: 'text'
  },
  {
    id: '2',
    sender: 'client',
    text: 'Halo Pak, betul. Saya khawatir mengenai klausul pembatalan sepihak di halaman ketiga.',
    timestamp: '09:05',
    type: 'text'
  }
];
