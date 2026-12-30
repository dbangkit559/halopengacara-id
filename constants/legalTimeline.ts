export interface TimelineMilestone {
  year: string;
  title: string;
  regulation: string;
  summary: string;
  story: string[];
  impact: string;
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
        story: [
          'Sebelum 1918, hukum pidana di Hindia Belanda terpisah-pisah berdasarkan golongan penduduk: ada hukum untuk orang Eropa dan ada hukum berbeda untuk pribumi serta Timur Asing.',
          'Melalui Staatsblad 1915 No. 732 yang mulai berlaku 1 Januari 1918, pemerintah kolonial menyatukan aturan pidana ke dalam satu kitab bernama Wetboek van Strafrecht voor Nederlandsch-Indie (WvS). Kitab ini diadopsi dari hukum pidana Belanda yang berakar pada Code Penal Prancis era Napoleon.',
        ],
        impact: 'Menjadi kerangka hukum pidana unifikasi pertama di wilayah Indonesia selama lebih dari satu abad.',
      },
      {
        year: '1946',
        title: 'Pemberlakuan KUHP Pasca Kemerdekaan',
        regulation: 'UU No. 1 Tahun 1946',
        summary:
          'Menegaskan berlakunya peraturan hukum pidana di Indonesia dengan penyesuaian istilah agar selaras dengan kedaulatan Republik Indonesia.',
        story: [
          'Setelah proklamasi 17 Agustus 1945, Indonesia membutuhkan kepastian hukum pidana agar tidak terjadi kekosongan hukum di masa awal kemerdekaan.',
          'UU No. 1 Tahun 1946 menetapkan bahwa WvS tetap berlaku sebagai hukum pidana Republik Indonesia dengan mengubah berbagai istilah kolonial (misalnya "Raja" atau "Gubernur Jenderal" disesuaikan menjadi "Presiden") serta meniadakan pasal-pasal yang bertentangan dengan kemerdekaan.',
        ],
        impact: 'Menjaga stabilitas penegakan hukum nasional sembari memulai cita-cita panjang menyusun KUHP buatan bangsa sendiri.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2023',
        title: 'Pengesahan KUHP Nasional Baru',
        regulation: 'UU No. 1 Tahun 2023',
        summary:
          'Menggantikan KUHP lama dengan pendekatan keadilan restoratif, pidana alternatif (kerja sosial, pengawasan), dan pertanggungjawaban pidana korporasi.',
        story: [
          'Proses perancangan KUHP Nasional berlangsung selama puluhan tahun dan melibatkan banyak generasi pakar hukum Indonesia, mulai dari seminar hukum nasional hingga berbagai draf RKUHP di DPR.',
          'Pada 2 Januari 2023, UU No. 1 Tahun 2023 resmi diundangkan. Selain mengganti bahasa dan filosofi kolonial, KUHP baru memperkenalkan keseimbangan antara perlindungan kepentingan umum, hak korban, dan pembinaan pelaku agar pemidanaan tidak semata-mata berorientasi pada penjara.',
        ],
        impact: 'Memberikan masa transisi 3 tahun bagi pemerintah, aparat penegak hukum, dan masyarakat untuk bersiap.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
      },
      {
        year: '2026',
        title: 'Mulai Berlaku Efektif KUHP Nasional',
        regulation: '2 Januari 2026 (3 tahun sejak diundangkan)',
        summary:
          'KUHP Nasional mulai berlaku efektif menggantikan WvS sebagai pedoman utama hukum pidana materiel Indonesia.',
        story: [
          'Sesuai ketentuan peralihan, UU No. 1 Tahun 2023 mulai berlaku efektif tepat 3 tahun setelah diundangkan, yaitu pada 2 Januari 2026.',
          'Sejak tanggal ini, hakim, jaksa, polisi, dan advokat di seluruh Indonesia beralih menggunakan kodifikasi hukum pidana nasional yang baru sebagai acuan utama dalam penanganan perkara pidana umum.',
        ],
        impact: 'Menandai berakhirnya era hukum pidana warisan kolonial di Indonesia.',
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
        story: [
          'Pada awal 2000-an, penggunaan internet, email, dan perbankan online mulai tumbuh pesat, tetapi hukum Indonesia belum mengatur keabsahan kontrak elektronik maupun bukti digital di pengadilan.',
          'UU No. 11 Tahun 2008 hadir sebagai undang-undang siber pertama yang mengakui informasi dan dokumen elektronik sebagai alat bukti hukum yang sah sekaligus melarang perbuatan seperti akses ilegal, penipuan elektronik, dan pencemaran nama baik online.',
        ],
        impact: 'Membuka jalan bagi legalitas e-commerce dan transaksi digital di Indonesia.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2016',
        title: 'Perubahan Pertama UU ITE',
        regulation: 'UU No. 19 Tahun 2016',
        summary:
          'Menegaskan pencemaran nama baik elektronik sebagai delik aduan, menurunkan ancaman pidana, dan memperkenalkan hak untuk dilupakan (right to be forgotten).',
        story: [
          'Dalam praktiknya, sejumlah pasal pidana di UU ITE 2008 sempat menuai kritik karena dinilai multitafsir dan rawan digunakan untuk saling melaporkan dalam sengketa di media sosial.',
          'Melalui UU No. 19 Tahun 2016, pemerintah dan DPR merevisi beberapa pasal penting: menegaskan penghinaan/pencemaran nama baik sebagai delik aduan (hanya korban langsung yang dapat melapor), menurunkan ancaman pidana agar tidak otomatis ditahan, serta menambahkan mekanisme penghapusan konten elektronik yang tidak relevan.',
        ],
        impact: 'Mencoba menyeimbangkan kebebasan berekspresi dengan perlindungan nama baik di ruang digital.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2022',
        title: 'Pengesahan UU Pelindungan Data Pribadi (PDP)',
        regulation: 'UU No. 27 Tahun 2022',
        summary:
          'Mengatur hak subjek data pribadi, kewajiban pengendali data, serta sanksi administratif dan pidana atas kebocoran atau penyalahgunaan data.',
        story: [
          'Maraknya kasus kebocoran data pelanggan dan penyalahgunaan data pribadi (seperti pada pinjaman online ilegal) mendorong lahirnya payung hukum privasi yang setara dengan standar internasional.',
          'UU No. 27 Tahun 2022 mewajibkan setiap instansi maupun perusahaan yang mengelola data pribadi untuk meminta persetujuan sah, menjaga keamanan data, dan memberitahukan pemilik data paling lambat 3x24 jam bila terjadi kegagalan pelindungan data.',
        ],
        impact: 'Memberikan hak hukum yang jelas bagi warga negara atas data pribadinya.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
      },
      {
        year: '2024',
        title: 'Perubahan Kedua UU ITE & Berlaku Efektif UU PDP',
        regulation: 'UU No. 1 Tahun 2024 & 17 Oktober 2024',
        summary:
          'Memperjelas batas delik pidana ruang digital, memperkuat perlindungan anak di sistem elektronik, serta menandai berlakunya penuh UU PDP.',
        story: [
          'UU No. 1 Tahun 2024 hadir untuk menjawab perdebatan tafsir lama pada pasal-pasal UU ITE, memperjelas batasan kritik/kepentingan umum, dan menambah kewajiban khusus bagi platform digital dalam melindungi anak di bawah umur.',
          'Pada tahun yang sama (17 Oktober 2024), masa transisi 2 tahun UU PDP resmi berakhir sehingga seluruh kewajiban pengendali dan prosesor data mulai berlaku efektif.',
        ],
        impact: 'Menjadikan tahun 2024 sebagai tonggak penting tata kelola ruang digital dan privasi data di Indonesia.',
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
        story: [
          'Di era reformasi, Indonesia menyatukan berbagai aturan perburuhan lama ke dalam UU No. 13 Tahun 2003 untuk memberikan kepastian perlindungan bagi pekerja maupun pengusaha.',
          'Undang-undang ini mengatur hak cuti, lembur, upah minimum, serikat pekerja, pembatasan outsourcing, hingga rumus uang pesangon, UPMK, dan UPH yang menjadi rujukan utama hubungan kerja selama hampir 20 tahun.',
        ],
        impact: 'Membentuk fondasi hubungan industrial modern pasca reformasi.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
      {
        year: '2020',
        title: 'UU Cipta Kerja (Kemudian Diganti UU No. 6 Tahun 2023)',
        regulation: 'UU No. 11 Tahun 2020 (Dicabut & Diganti)',
        summary:
          'Merevisi sejumlah pasal klaster ketenagakerjaan termasuk masa kontrak PKWT, uang kompensasi kontrak, dan rumus pesangon. Undang-undang ini kemudian dicabut dan diganti oleh Perppu No. 2 Tahun 2022 jo. UU No. 6 Tahun 2023.',
        story: [
          'Dengan metode omnibus law, pemerintah dan DPR merevisi puluhan undang-undang sekaligus dalam UU No. 11 Tahun 2020 untuk menyederhanakan perizinan usaha dan mendorong investasi.',
          'Pada klaster ketenagakerjaan, beberapa ketentuan dalam UU 13/2003 diubah signifikan, mulai dari mekanisme perpanjangan PKWT, kewajiban uang kompensasi bagi pekerja kontrak yang selesai masa kerjanya, hingga penyesuaian skema pengali pesangon. Setelah putusan uji formil Mahkamah Konstitusi, UU ini kemudian dicabut dan diganti melalui Perppu No. 2 Tahun 2022 yang ditetapkan menjadi UU No. 6 Tahun 2023.',
        ],
        impact: 'Memicu perdebatan luas dan berujung pada penggantian menjadi UU No. 6 Tahun 2023.',
      },
      {
        year: '2021',
        title: 'PP Turunan Ketenagakerjaan',
        regulation: 'PP No. 35 Tahun 2021',
        summary:
          'Mengatur teknis batas PKWT 5 tahun, kewajiban uang kompensasi akhir kontrak, serta faktor pengali UP/UPMK/UPH berdasarkan alasan PHK.',
        story: [
          'Untuk menjalankan ketentuan baru klaster ketenagakerjaan, pemerintah menerbitkan PP No. 35 Tahun 2021 sebagai aturan teknis sehari-hari bagi perusahaan dan pekerja.',
          'Di sinilah diatur secara rinci bahwa PKWT maksimal 5 tahun termasuk perpanjangannya, cara menghitung uang kompensasi kontrak, serta tabel pengali pesangon untuk setiap alasan PHK (efisiensi, pensiun, pailit, sakit berkepanjangan, resign, dll.).',
        ],
        impact: 'Menjadi acuan langsung HRD, pekerja, dan Kalkulator Pesangon di Halopengacara.id.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/161904/pp-no-35-tahun-2021',
      },
      {
        year: '2023',
        title: 'Penetapan Perppu Cipta Kerja',
        regulation: 'UU No. 6 Tahun 2023',
        summary:
          'Menetapkan Perppu Cipta Kerja menjadi undang-undang sebagai payung hukum lintas sektor termasuk ketenagakerjaan dan perizinan usaha.',
        story: [
          'Menindaklanjuti dinamika putusan Mahkamah Konstitusi terkait uji formil UU Cipta Kerja sebelumnya, pemerintah menerbitkan Perppu No. 2 Tahun 2022 yang kemudian disahkan DPR menjadi UU No. 6 Tahun 2023.',
          'Undang-undang ini mengukuhkan kembali keberlakuan klaster ketenagakerjaan dan perizinan berusaha berbasis risiko, meski dalam perjalanannya beberapa pasal ketenagakerjaan terus diselaraskan dengan putusan MK terbaru.',
        ],
        impact: 'Menegaskan payung hukum ketenagakerjaan dan iklim usaha sebelum pembaruan 2026.',
        sourceUrl: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
      },
      {
        year: '2026',
        title: 'UU Pelindungan Ketenagakerjaan',
        regulation: 'UU No. 27 Tahun 2026',
        summary:
          'Berlaku sejak 28 Oktober 2026, mencabut UU No. 13 Tahun 2003 dan sebagian klaster ketenagakerjaan UU No. 6 Tahun 2023.',
        story: [
          'Pemerintah dan DPR mengesahkan UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan yang mulai berlaku sejak 28 Oktober 2026.',
          'Peraturan pelaksana lama seperti PP No. 35 Tahun 2021 tetap berlaku sepanjang tidak bertentangan dengan undang-undang baru ini. Pastikan selalu memverifikasi teks terbaru di JDIH BPK.',
        ],
        impact: 'Menjadi payung hukum ketenagakerjaan nasional yang berlaku saat ini.',
        sourceUrl: 'https://peraturan.bpk.go.id/',
      },
    ],
  },
];
