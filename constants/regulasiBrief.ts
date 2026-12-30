export type RegulasiStatus = 'Berlaku' | 'Masih Berlaku' | 'Sebagian Diubah' | 'Masa Transisi / Berlaku';

export interface RegulasiBrief {
  id: string;
  title: string;
  number: string;
  category:
    | 'Pidana'
    | 'Perdata'
    | 'Bisnis & Korporasi'
    | 'Ketenagakerjaan'
    | 'Hukum Pajak'
    | 'Teknologi & Data';
  status: RegulasiStatus;
  enactedDate: string;
  effectiveDate: string;
  summary: string;
  whoIsAffected: string[];
  keyPoints: string[];
  officialSourceUrl: string;
  officialSourceLabel: string;
}

export const REGULASI_CATEGORIES = [
  'Semua',
  'Pidana',
  'Bisnis & Korporasi',
  'Ketenagakerjaan',
  'Hukum Pajak',
  'Teknologi & Data',
] as const;

export const REGULASI_BRIEFS: RegulasiBrief[] = [
  {
    id: 'reg-ketenagakerjaan-2026',
    title: 'Undang-Undang Pelindungan Ketenagakerjaan',
    number: 'UU No. 27 Tahun 2026',
    category: 'Ketenagakerjaan',
    status: 'Berlaku',
    enactedDate: '2026',
    effectiveDate: '28 Oktober 2026',
    summary:
      'Mencabut UU No. 13 Tahun 2003 tentang Ketenagakerjaan serta sebagian ketentuan klaster ketenagakerjaan dalam UU No. 6 Tahun 2023. Peraturan pelaksana lama tetap berlaku sepanjang tidak bertentangan dengan undang-undang ini.',
    whoIsAffected: [
      'Pekerja/buruh (PKWT dan PKWTT) serta serikat pekerja',
      'Pengusaha, HRD, dan pelaku usaha di Indonesia',
      'Instansi ketenagakerjaan (Kemnaker/Disnaker) dan PHI',
    ],
    keyPoints: [
      'Menjadi payung hukum ketenagakerjaan terbaru yang menggantikan UU 13/2003 dan sebagian klaster ketenagakerjaan UU 6/2023.',
      'Peraturan pelaksana sebelumnya (seperti PP No. 35 Tahun 2021) tetap berlaku sepanjang tidak bertentangan.',
      'Alur penyelesaian perselisihan tetap mengedepankan Bipartit, Mediasi/Konsiliasi (Tripartit), hingga Pengadilan Hubungan Industrial (PHI).',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-kuhp-2023',
    title: 'Kitab Undang-Undang Hukum Pidana (KUHP Nasional)',
    number: 'UU No. 1 Tahun 2023',
    category: 'Pidana',
    status: 'Berlaku',
    enactedDate: '2 Januari 2023',
    effectiveDate: '2 Januari 2026 (3 tahun sejak diundangkan)',
    summary:
      'Menggantikan KUHP warisan kolonial Belanda dengan kodifikasi hukum pidana nasional yang memuat pendekatan keadilan restoratif, pidana alternatif, dan pengakuan hukum yang hidup dalam masyarakat.',
    whoIsAffected: [
      'Seluruh warga negara Indonesia dan badan hukum (korporasi)',
      'Aparat penegak hukum (polisi, jaksa, hakim, advokat)',
      'Akademisi dan praktisi hukum pidana',
    ],
    keyPoints: [
      'Mengenal pidana alternatif seperti pidana kerja sosial dan pidana pengawasan.',
      'Mengatur pertanggungjawaban pidana korporasi secara lebih tegas.',
      'Mengakui asas keseimbangan antara perlindungan korban, pelaku, dan kepentingan umum.',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-ite-2024',
    title: 'Perubahan Kedua UU Informasi dan Transaksi Elektronik',
    number: 'UU No. 1 Tahun 2024',
    category: 'Teknologi & Data',
    status: 'Masih Berlaku',
    enactedDate: '2 Januari 2024',
    effectiveDate: '2 Januari 2024',
    summary:
      'Merevisi beberapa pasal sensitif dalam UU ITE untuk memberikan kepastian hukum lebih baik terkait pencemaran nama baik, ujaran kebencian, tanda tangan elektronik, serta perlindungan anak di ruang digital.',
    whoIsAffected: [
      'Pengguna media sosial dan masyarakat umum',
      'Penyelenggara Sistem Elektronik (PSE) dan platform digital',
      'Pelaku usaha e-commerce dan konten kreator',
    ],
    keyPoints: [
      'Mempertegas delik aduan dan menurunkan ancaman pidana pada pasal pencemaran nama baik elektronik.',
      'Menambah kewajiban perlindungan anak bagi penyelenggara sistem elektronik.',
      'Memperkuat aturan sertifikasi elektronik dan kontrak elektronik internasional.',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-pdp-2022',
    title: 'Undang-Undang Pelindungan Data Pribadi (UU PDP)',
    number: 'UU No. 27 Tahun 2022',
    category: 'Teknologi & Data',
    status: 'Masih Berlaku',
    enactedDate: '17 Oktober 2022',
    effectiveDate: '17 Oktober 2024 (setelah masa penyesuaian 2 tahun)',
    summary:
      'Payung hukum komprehensif yang melindungi hak privasi warga negara serta mengatur kewajiban pengendali dan prosesor data dalam mengumpulkan, menyimpan, memproses, dan mengamankan data pribadi.',
    whoIsAffected: [
      'Perusahaan teknologi, perbankan, fintech, rumah sakit, dan UMKM pengelola data pelanggan',
      'Instansi pemerintah yang mengelola data penduduk',
      'Masyarakat umum sebagai subjek data pribadi',
    ],
    keyPoints: [
      'Subjek data berhak mengakses, memperbaiki, dan meminta penghapusan data pribadinya.',
      'Kewajiban pemberitahuan tertulis paling lambat 3x24 jam jika terjadi kegagalan pelindungan data.',
      'Mengatur sanksi administratif hingga denda maksimal 2% dari pendapatan tahunan serta sanksi pidana bagi penyalahgunaan data.',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-ciptaker-2023',
    title: 'Penetapan Perppu Cipta Kerja menjadi Undang-Undang',
    number: 'UU No. 6 Tahun 2023',
    category: 'Bisnis & Korporasi',
    status: 'Sebagian Diubah',
    enactedDate: '31 Maret 2023',
    effectiveDate: '31 Maret 2023',
    summary:
      'Mengubah berbagai ketentuan lintas sektor terkait perizinan berusaha berbasis risiko, perseroan terbatas (termasuk PT Perorangan), ketenagakerjaan, perpajakan, dan investasi. Sebagian norma klaster ketenagakerjaan telah disesuaikan melalui Putusan Mahkamah Konstitusi.',
    whoIsAffected: [
      'Pelaku usaha (UMK hingga korporasi besar) dan investor',
      'Pekerja dan pengusaha di Indonesia',
      'Notaris, konsultan hukum, dan instansi perizinan',
    ],
    keyPoints: [
      'Memungkinkan pendirian PT Perorangan untuk kriteria usaha mikro dan kecil (UMK).',
      'Menerapkan perizinan berusaha berbasis risiko melalui sistem OSS.',
      'Menjadi dasar aturan turunan ketenagakerjaan seperti PP No. 35 Tahun 2021.',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-pp35-2021',
    title: 'PKWT, Alih Daya, Waktu Kerja, dan PHK',
    number: 'PP No. 35 Tahun 2021',
    category: 'Ketenagakerjaan',
    status: 'Sebagian Diubah',
    enactedDate: '2 Februari 2021',
    effectiveDate: '2 Februari 2021',
    summary:
      'Peraturan pelaksanaan ketenagakerjaan yang mengatur batas waktu kontrak PKWT, uang kompensasi akhir kontrak, jam kerja lembur, tata cara PHK, serta rumus uang pesangon, UPMK, dan UPH.',
    whoIsAffected: [
      'Pekerja / karyawan kontrak (PKWT) maupun tetap (PKWTT)',
      'Bagian HRD dan manajemen perusahaan',
      'Serikat pekerja dan mediator hubungan industrial',
    ],
    keyPoints: [
      'Batas maksimal jangka waktu PKWT 5 tahun termasuk perpanjangannya.',
      'Wajib pembayaran uang kompensasi pada saat berakhirnya PKWT.',
      'Mengatur faktor pengali uang pesangon berdasarkan alasan PHK (Pasal 40 sampai Pasal 57).',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/161904/pp-no-35-tahun-2021',
    officialSourceLabel: 'JDIH BPK RI',
  },
  {
    id: 'reg-hpp-2021',
    title: 'Harmonisasi Peraturan Perpajakan (UU HPP)',
    number: 'UU No. 7 Tahun 2021',
    category: 'Hukum Pajak',
    status: 'Masih Berlaku',
    enactedDate: '29 Oktober 2021',
    effectiveDate: 'Bertahap mulai Tahun Pajak 2022',
    summary:
      'Memodernisasi sistem perpajakan Indonesia melalui integrasi NIK menjadi NPWP, penyesuaian lapisan tarif PPh Orang Pribadi, tarif PPN, serta penguatan ketentuan KUP.',
    whoIsAffected: [
      'Wajib Pajak Orang Pribadi dan Badan',
      'Pengusaha Kena Pajak (PKP) dan pelaku UMKM',
      'Konsultan pajak dan bagian keuangan perusahaan',
    ],
    keyPoints: [
      'Integrasi Nomor Induk Kependudukan (NIK) sebagai NPWP bagi Wajib Pajak Orang Pribadi.',
      'Batas omzet tidak kena pajak sebesar Rp500 juta per tahun bagi UMKM orang pribadi.',
      'Penyesuaian lapisan penghasilan kena pajak untuk PPh Orang Pribadi.',
    ],
    officialSourceUrl: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
    officialSourceLabel: 'JDIH BPK RI',
  },
];
