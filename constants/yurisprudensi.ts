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
];
