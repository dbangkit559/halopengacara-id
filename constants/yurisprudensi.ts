export interface YurisprudensiEntry {
  id: string;
  court: 'Mahkamah Konstitusi' | 'Mahkamah Agung';
  number: string;
  year: string;
  category:
    | 'Hukum Keluarga'
    | 'Perdata'
    | 'Pidana'
    | 'Ketenagakerjaan'
    | 'Tata Negara';
  title: string;
  summary: string;
  holding: string;
  kaidahHukum: string;
  officialUrl: string;
}

export const YURISPRUDENSI_ENTRIES: YurisprudensiEntry[] = [
  {
    id: 'mk-46-2010',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 46/PUU-VIII/2010',
    year: '2012',
    category: 'Hukum Keluarga',
    title: 'Status Perdata Anak Luar Kawin terhadap Ayah Biologis',
    summary:
      'Pengujian Pasal 43 ayat (1) UU No. 1 Tahun 1974 tentang Perkawinan terkait hak perdata anak yang lahir di luar perkawinan resmi.',
    holding:
      'MK menyatakan Pasal 43 ayat (1) UU Perkawinan bertentangan dengan UUD 1945 sepanjang dimaknai menghilangkan hubungan perdata dengan laki-laki yang dapat dibuktikan berdasarkan ilmu pengetahuan dan teknologi dan/atau alat bukti lain menurut hukum ternyata mempunyai hubungan darah sebagai ayahnya.',
    kaidahHukum:
      'Anak luar kawin memiliki hubungan perdata tidak hanya dengan ibu dan keluarga ibunya, tetapi juga dengan ayah biologisnya apabila dapat dibuktikan secara ilmiah/hukum.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-69-2015',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 69/PUU-XIII/2015',
    year: '2016',
    category: 'Hukum Keluarga',
    title: 'Perjanjian Perkawinan Dapat Dibuat Setelah Menikah (Postnuptial)',
    summary:
      'Pengujian Pasal 29 UU Perkawinan yang sebelumnya membatasi perjanjian perkawinan hanya sebelum atau saat pernikahan berlangsung.',
    holding:
      'MK memperluas makna perjanjian perkawinan sehingga dapat dibuat baik sebelum, pada saat, maupun selama dalam ikatan perkawinan berdasarkan persetujuan bersama suami dan istri.',
    kaidahHukum:
      'Pasangan suami istri yang sudah menikah tetap dapat membuat perjanjian pemisahan harta (postnuptial agreement) sepanjang disepakati bersama dan dicatatkan sesuai ketentuan.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-168-2023',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 168/PUU-XXI/2023',
    year: '2024',
    category: 'Ketenagakerjaan',
    title: 'Uji Materiil Klaster Ketenagakerjaan UU Cipta Kerja',
    summary:
      'Pengujian berbagai pasal ketenagakerjaan dalam UU No. 6 Tahun 2023 terkait tenaga kerja asing, PKWT, alih daya, waktu istirahat, pengupahan, dan PHK.',
    holding:
      'MK mengabulkan sebagian permohonan dengan menegaskan batas jangka waktu PKWT, perlunya pengaturan lebih ketat atas alih daya, perhitungan upah minimum yang layak, serta penekanan bahwa PHK harus didahului perundingan bipartit yang sungguh-sungguh.',
    kaidahHukum:
      'Peraturan perundang-undangan ketenagakerjaan wajib dibaca bersama tafsir konstitusional putusan MK terbaru untuk memastikan perlindungan hak pekerja dan pengusaha.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'ma-3201-1991',
    court: 'Mahkamah Agung',
    number: 'Yurisprudensi MA (Asas Pembeli Beritikad Baik)',
    year: '1991',
    category: 'Perdata',
    title: 'Perlindungan Pembeli Beritikad Baik dalam Jual Beli Tanah',
    summary:
      'Prinsip hukum yang konsisten diterapkan Mahkamah Agung (dan diperkuat melalui SEMA No. 4 Tahun 2016) mengenai sengketa sertifikat atau jual beli tanah.',
    holding:
      'Pembeli yang melakukan transaksi secara sah di hadapan PPAT, memeriksa dokumen objek secara wajar, dan membayar harga yang layak dipandang sebagai pembeli beritikad baik yang patut dilindungi hukum.',
    kaidahHukum:
      'Pembeli yang beritikad baik harus dilindungi secara hukum apabila telah memenuhi tata cara jual beli yang sah dan kehati-hatian yang wajar.',
    officialUrl: 'https://putusan3.mahkamahagung.go.id/',
  },
  {
    id: 'mk-21-2014',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 21/PUU-XII/2014',
    year: '2015',
    category: 'Pidana',
    title: 'Penetapan Tersangka Dapat Diuji melalui Praperadilan',
    summary:
      'Pengujian Pasal 77 huruf a KUHAP mengenai objek praperadilan serta penegasan makna bukti permulaan yang cukup.',
    holding:
      'MK menegaskan bahwa penetapan tersangka, penggeledahan, dan penyitaan termasuk objek yang dapat diuji sah atau tidaknya melalui lembaga praperadilan, serta bukti permulaan yang cukup harus didasarkan pada minimal dua alat bukti yang sah.',
    kaidahHukum:
      'Seseorang yang ditetapkan sebagai tersangka berhak menguji keabsahan penetapan tersebut di pengadilan melalui mekanisme praperadilan.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-12-2003',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 012/PUU-I/2003',
    year: '2004',
    category: 'Ketenagakerjaan',
    title: 'Larangan PHK Alasan Kesalahan Berat Tanpa Putusan Pidana Inkracht',
    summary:
      'Pengujian Pasal 158 dan ketentuan terkait PHK dalam UU No. 13 Tahun 2003 tentang Ketenagakerjaan.',
    holding:
      'MK membatalkan ketentuan yang memperbolehkan pengusaha mem-PHK pekerja dengan alasan kesalahan berat tanpa adanya putusan pidana pengadilan yang telah berkekuatan hukum tetap (inkracht).',
    kaidahHukum:
      'Pengusaha tidak boleh mem-PHK sepihak atas tuduhan tindak pidana/kesalahan berat sebelum ada putusan pengadilan pidana yang inkracht.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-13-2017',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 13/PUU-XV/2017',
    year: '2017',
    category: 'Ketenagakerjaan',
    title: 'Kebebasan Menikah dengan Teman Sekantor',
    summary:
      'Pengujian Pasal 153 ayat (1) huruf f UU Ketenagakerjaan yang sebelumnya membuka celah larangan pernikahan antarpegawai dalam satu perusahaan.',
    holding:
      'MK menghapus frasa yang mengizinkan perusahaan melarang pernikahan antarpekerja dalam satu perusahaan melalui Perjanjian Kerja, PP, atau PKB.',
    kaidahHukum:
      'Perusahaan dilarang mem-PHK pekerja hanya karena mempunyai pertalian darah atau ikatan perkawinan dengan pekerja lainnya di perusahaan yang sama.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-20-2016',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 20/PUU-XIV/2016',
    year: '2016',
    category: 'Pidana',
    title: 'Syarat Sahnya Rekaman Elektronik sebagai Alat Bukti',
    summary:
      'Pengujian pasal-pasal terkait informasi dan dokumen elektronik dalam UU ITE dan UU Tipikor mengenai penyadapan atau perekaman.',
    holding:
      'MK menegaskan bahwa informasi atau dokumen elektronik yang diperoleh melalui penyadapan/perekaman baru sah sebagai alat bukti apabila dilakukan oleh penegak hukum dalam rangka penegakan hukum yang sah.',
    kaidahHukum:
      'Rekaman elektronik yang diperoleh secara ilegal atau tanpa kewenangan hukum yang sah tidak dapat serta-merta dijadikan alat bukti pidana.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-18-2019',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 18/PUU-XVII/2019',
    year: '2020',
    category: 'Perdata',
    title: 'Syarat Eksekusi Jaminan Fidusia oleh Kreditur',
    summary:
      'Pengujian Pasal 15 ayat (2) dan (3) UU No. 42 Tahun 1999 tentang Jaminan Fidusia terkait penarikan paksa kendaraan oleh perusahaan pembiayaan.',
    holding:
      'MK menyatakan kreditur tidak boleh mengeksekusi objek jaminan fidusia secara sepihak apabila debitur tidak mengakui cidera janji (wanprestasi) dan tidak menyerahkan objek secara sukarela; dalam hal demikian, eksekusi harus melalui mekanisme pengadilan.',
    kaidahHukum:
      'Penarikan paksa objek jaminan fidusia tanpa kesepakatan sukarela atau putusan pengadilan tidak dibenarkan secara hukum.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-65-2010',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 65/PUU-VIII/2010',
    year: '2011',
    category: 'Pidana',
    title: 'Perluasan Makna Saksi dalam Perkara Pidana',
    summary:
      'Pengujian Pasal 1 angka 26 dan 27 serta Pasal 116 ayat (3) dan (4) KUHAP mengenai definisi saksi.',
    holding:
      'MK memperluas pengertian saksi sehingga tidak hanya orang yang mendengar, melihat, dan mengalami sendiri peristiwa pidana, tetapi juga orang yang dapat memberikan keterangan yang relevan dengan perkara pidana meskipun tidak mengalami langsung.',
    kaidahHukum:
      'Saksi yang meringankan (a de charge) tidak wajib mengalami langsung kejadian sepanjang keterangannya relevan untuk mengungkap kebenaran materiel.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-22-2017',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 22/PUU-XV/2017',
    year: '2018',
    category: 'Hukum Keluarga',
    title: 'Penyetaraan Batas Usia Minimal Perkawinan',
    summary:
      'Pengujian batas usia minimal menikah bagi perempuan dalam Pasal 7 ayat (1) UU No. 1 Tahun 1974 tentang Perkawinan.',
    holding:
      'MK menyatakan pembedaan batas usia minimal kawin antara laki-laki (19 tahun) dan perempuan (16 tahun) bersifat diskriminatif dan memerintahkan pembentuk undang-undang merevisinya.',
    kaidahHukum:
      'Menjadi dasar lahirnya UU No. 16 Tahun 2019 yang menyamakan batas usia minimal perkawinan menjadi 19 tahun bagi laki-laki maupun perempuan.',
    officialUrl: 'https://www.mkri.id/',
  },
  {
    id: 'mk-91-2020',
    court: 'Mahkamah Konstitusi',
    number: 'Putusan MK No. 91/PUU-XVIII/2020',
    year: '2021',
    category: 'Tata Negara',
    title: 'Syarat Partisipasi Publik Bermakna dalam Pembentukan UU',
    summary:
      'Uji formil UU No. 11 Tahun 2020 tentang Cipta Kerja mengenai prosedur dan asas pembentukan peraturan perundang-undangan.',
    holding:
      'MK menyatakan pembentukan undang-undang wajib memenuhi prinsip meaningful participation (hak didengar, dipertimbangkan, dan dijelaskan pendapatnya) serta metode omnibus harus memiliki pedoman jelas dalam UU PPP.',
    kaidahHukum:
      'Pembentukan undang-undang wajib melibatkan partisipasi publik secara bermakna agar memenuhi asas keterbukaan dan keabsahan formil.',
    officialUrl: 'https://www.mkri.id/',
  },
];
