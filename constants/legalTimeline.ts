export interface TimelineMilestone {
  year: string;
  title: string;
  regulation: string;
  summary: string;
  sourceUrl?: string;
}

export interface TimelineTrack {
  id: string;
  name: string;
  description: string;
  milestones: TimelineMilestone[];
}

export const LEGAL_TIMELINES: TimelineTrack[] = [
  {
    id: 'kuhp',
    name: 'Perjalanan KUHP Indonesia',
    description:
      'Transformasi hukum pidana materiel dari kodifikasi warisan kolonial Belanda menuju KUHP Nasional.',
    milestones: [
      {
        year: '1918',
        title: 'Wetboek van Strafrecht (WvS)',
        regulation: 'Staatsblad 1915 No. 732 (berlaku 1918)',
        summary:
          'Kodifikasi hukum pidana zaman Hindia Belanda yang menjadi cikal bakal KUHP lama di Indonesia.',
      },
      {
        year: '1946',
        title: 'Pemberlakuan KUHP Pasca Kemerdekaan',
        regulation: 'UU No. 1 Tahun 1946',
        summary:
          'Menegaskan berlakunya peraturan hukum pidana di Indonesia dengan penyesuaian istilah agar selaras dengan kedaulatan Republik Indonesia.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2023',
        title: 'Pengesahan KUHP Nasional Baru',
        regulation: 'UU No. 1 Tahun 2023',
        summary:
          'Menggantikan KUHP lama dengan pendekatan keadilan restoratif, pidana alternatif (kerja sosial, pengawasan), dan pertanggungjawaban pidana korporasi.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
      },
      {
        year: '2026',
        title: 'Mulai Berlaku Efektif KUHP Nasional',
        regulation: '2 Januari 2026 (3 tahun sejak diundangkan)',
        summary:
          'KUHP Nasional mulai berlaku efektif menggantikan WvS sebagai pedoman utama hukum pidana materiel Indonesia.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
      },
    ],
  },
  {
    id: 'ite',
    name: 'Evolusi UU ITE & Data Pribadi',
    description:
      'Perkembangan regulasi ruang digital, transaksi elektronik, dan perlindungan privasi di Indonesia.',
    milestones: [
      {
        year: '2008',
        title: 'Lahirnya UU ITE Pertama',
        regulation: 'UU No. 11 Tahun 2008',
        summary:
          'Menjadi payung hukum pertama untuk transaksi elektronik, tanda tangan digital, bukti elektronik, serta kejahatan siber di Indonesia.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2016',
        title: 'Perubahan Pertama UU ITE',
        regulation: 'UU No. 19 Tahun 2016',
        summary:
          'Menegaskan pencemaran nama baik elektronik sebagai delik aduan, menurunkan ancaman pidana, dan memperkenalkan hak untuk dilupakan (right to be forgotten).',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2022',
        title: 'Pengesahan UU Pelindungan Data Pribadi (PDP)',
        regulation: 'UU No. 27 Tahun 2022',
        summary:
          'Mengatur hak subjek data pribadi, kewajiban pengendali data, serta sanksi administratif dan pidana atas kebocoran atau penyalahgunaan data.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
      },
      {
        year: '2024',
        title: 'Perubahan Kedua UU ITE & Berlaku Efektif UU PDP',
        regulation: 'UU No. 1 Tahun 2024 & 17 Oktober 2024',
        summary:
          'Memperjelas batas delik pidana ruang digital, memperkuat perlindungan anak di sistem elektronik, serta menandai berlakunya penuh UU PDP.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024',
      },
    ],
  },
  {
    id: 'naker',
    name: 'Perubahan Hukum Ketenagakerjaan',
    description:
      'Ringkasan pergeseran aturan kontrak kerja (PKWT), alih daya, dan pesangon PHK di Indonesia.',
    milestones: [
      {
        year: '2003',
        title: 'UU Ketenagakerjaan',
        regulation: 'UU No. 13 Tahun 2003',
        summary:
          'Menjadi landasan utama hubungan industrial, syarat kerja, waktu kerja, PKWT/PKWTT, dan hak pekerja saat PHK selama hampir dua dekade.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2020',
        title: 'UU Cipta Kerja',
        regulation: 'UU No. 11 Tahun 2020',
        summary:
          'Merevisi sejumlah pasal klaster ketenagakerjaan termasuk masa kontrak PKWT, uang kompensasi kontrak, dan rumus pesangon.',
      },
      {
        year: '2021',
        title: 'PP Turunan Ketenagakerjaan',
        regulation: 'PP No. 35 Tahun 2021',
        summary:
          'Mengatur teknis batas PKWT 5 tahun, kewajiban uang kompensasi akhir kontrak, serta faktor pengali UP/UPMK/UPH berdasarkan alasan PHK.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/161904/pp-no-35-tahun-2021',
      },
      {
        year: '2023',
        title: 'Penetapan Perppu Cipta Kerja',
        regulation: 'UU No. 6 Tahun 2023',
        summary:
          'Menetapkan Perppu Cipta Kerja menjadi undang-undang sebagai payung hukum lintas sektor termasuk ketenagakerjaan dan perizinan usaha.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
      },
    ],
  },
];
