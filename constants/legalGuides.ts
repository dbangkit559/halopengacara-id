import { Specialization } from '../types';

export interface GuideStep {
  title: string;
  detail: string;
}

export interface LegalGuide {
  id: string;
  title: string;
  category: Specialization;
  summary: string;
  legalBasis: string[];
  targetInstitutions: { name: string; role: string; url?: string }[];
  steps: GuideStep[];
  documentsChecklist: string[];
  warnings: string[];
}

/**
 * Panduan alur dan checklist langkah hukum praktis untuk masyarakat Indonesia.
 * Bersifat edukatif, bukan nasihat hukum.
 */
export const LEGAL_GUIDES: LegalGuide[] = [
  {
    id: 'phk-tanpa-pesangon',
    title: 'Di-PHK Sepihak atau Pesangon Tidak Dibayarkan',
    category: Specialization.LABOR,
    summary:
      'Alur penyelesaian perselisihan hubungan industrial mulai dari perundingan internal hingga mediasi Disnaker dan Pengadilan Hubungan Industrial.',
    legalBasis: [
      'UU No. 13 Tahun 2003 tentang Ketenagakerjaan (beserta perubahannya dalam UU Cipta Kerja)',
      'PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja, dan PHK',
      'UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial (PPHI)',
    ],
    targetInstitutions: [
      { name: 'HRD / Manajemen Perusahaan', role: 'Tahap perundingan Bipartit wajib pertama' },
      { name: 'Dinas Ketenagakerjaan (Disnaker) Setempat', role: 'Mediasi Tripartit bila Bipartit gagal' },
      { name: 'Pengadilan Hubungan Industrial (PHI)', role: 'Pemeriksaan gugatan bila anjuran mediasi ditolak' },
    ],
    steps: [
      {
        title: 'Minta Keterangan Tertulis & Jangan Tanda Tangan Dokumen Sepihak',
        detail:
          'Minta surat pemberitahuan PHK beserta rincian alasan dan perhitungan hak secara tertulis. Jangan terburu-buru menandatangani surat pengunduran diri (resign) jika sebenarnya Anda diberhentikan.',
      },
      {
        title: 'Ajukan Perundingan Bipartit (Wajib 30 Hari Kerja)',
        detail:
          'Sampaikan surat permohonan perundingan Bipartit kepada perusahaan. Catat setiap pertemuan dalam risalah rapat yang ditandatangani kedua belah pihak.',
      },
      {
        title: 'Catatkan Perselisihan ke Disnaker (Tripartit)',
        detail:
          'Jika dalam 30 hari kerja Bipartit gagal atau perusahaan menolak berunding, ajukan permohonan pencatatan perselisihan ke Disnaker setempat dengan melampirkan bukti upaya Bipartit.',
      },
      {
        title: 'Ikuti Mediasi & Terima Anjuran Tertulis Mediator',
        detail:
          'Mediator Disnaker akan memanggil kedua pihak. Jika tidak tercapai perjanjian bersama, mediator menerbitkan anjuran tertulis sebagai syarat sah untuk melangkah ke pengadilan.',
      },
      {
        title: 'Ajukan Gugatan ke Pengadilan Hubungan Industrial (PHI)',
        detail:
          'Bila salah satu pihak menolak anjuran mediator, gugatan dapat diajukan ke PHI pada Pengadilan Negeri setempat. Untuk nilai gugatan di bawah batas tertentu, proses di PHI bebas biaya perkara.',
      },
    ],
    documentsChecklist: [
      'Salinan Perjanjian Kerja (PKWT atau PKWTT) / Surat Pengangkatan',
      'Slip gaji 3 sampai 6 bulan terakhir atau mutasi rekening penggajian',
      'Surat pemberitahuan PHK, SP 1/2/3, atau tangkapan layar chat/email terkait PHK',
      'Bukti kepesertaan BPJS Ketenagakerjaan & absensi kerja',
      'Surat permohonan perundingan Bipartit dan risalah pertemuan Bipartit',
    ],
    warnings: [
      'Jangan menandatangani surat pengunduran diri sukarela bila Anda sebenarnya di-PHK, karena hak pesangon dapat hilang.',
      'Perhatikan tenggat gugatan PHK (1 tahun sejak diterima atau diberitahukannya keputusan PHK menurut putusan MK dan UU PPHI).',
    ],
  },
  {
    id: 'wanprestasi-utang-piutang',
    title: 'Menagih Utang atau Menghadapi Wanprestasi Kontrak',
    category: Specialization.CIVIL,
    summary:
      'Langkah tertib hukum menagih pihak yang ingkar janji (tidak membayar utang atau gagal memenuhi kontrak) tanpa melanggar hukum pidana.',
    legalBasis: [
      'KUHPerdata (Pasal 1238, 1243, 1320, dan 1338)',
      'Perma No. 2 Tahun 2015 jo. Perma No. 4 Tahun 2019 tentang Gugatan Sederhana',
      'Perma No. 1 Tahun 2016 tentang Prosedur Mediasi di Pengadilan',
    ],
    targetInstitutions: [
      { name: 'Pengadilan Negeri Domisili Tergugat', role: 'Pendaftaran Gugatan Sederhana atau Gugatan Perdata Biasa' },
      { name: 'Layanan e-Court Mahkamah Agung', role: 'Pendaftaran dan persidangan perkara perdata secara elektronik', url: 'https://ecourt.mahkamahagung.go.id' },
    ],
    steps: [
      {
        title: 'Kumpulkan Bukti Perjanjian & Riwayat Transfer',
        detail:
          'Susun kronologi tanggal kesepakatan, nominal kewajiban, bukti transfer, kuitansi, dan riwayat komunikasi penagihan.',
      },
      {
        title: 'Kirimkan Somasi (Surat Teguran Resmi)',
        detail:
          'Kirim somasi tertulis dengan batas waktu pemenuhan yang wajar (misal 7 sampai 14 hari kalender) melalui kurir tercatat atau email resmi agar terbukti pihak lawan telah lalai.',
      },
      {
        title: 'Upayakan Mediasi atau Restrukturisasi Pembayaran',
        detail:
          'Jika pihak lawan merespons, buat kesepakatan tertulis baru (jadwal cicilan dan jaminan bila perlu) di atas meterai atau akta notaris.',
      },
      {
        title: 'Ajukan Gugatan Sederhana atau Gugatan Perdata Biasa',
        detail:
          'Bila somasi diabaikan dan nilai gugatan materiil memenuhi syarat Gugatan Sederhana (maksimal Rp500 juta menurut Perma 4/2019), gunakan mekanisme Gugatan Sederhana yang lebih cepat.',
      },
    ],
    documentsChecklist: [
      'Surat perjanjian utang piutang, kontrak kerja sama, atau invoice resmi',
      'Bukti transfer bank, kuitansi bermeterai, atau bukti serah terima barang/jasa',
      'Tangkapan layar percakapan (WhatsApp/email) yang menunjukkan pengakuan utang',
      'Salinan Somasi 1 & 2 beserta bukti resi pengiriman/penerimaan',
      'Identitas atau alamat domisili lengkap pihak tergugat',
    ],
    warnings: [
      'Hindari menagih dengan intimidasi, penyebaran data pribadi, atau mempermalukan di media sosial karena berisiko dilaporkan balik secara pidana/UU ITE.',
      'Utang piutang murni pada prinsipnya adalah ranah perdata, bukan pidana, kecuali sejak awal terbukti ada rangkaian tipu muslihat (penipuan).',
    ],
  },
  {
    id: 'penipuan-online-pinjol',
    title: 'Korban Penipuan Online atau Teror Pinjol Ilegal',
    category: Specialization.CRIMINAL,
    summary:
      'Langkah cepat pengamanan bukti digital, pemblokiran rekening pelaku, dan pelaporan resmi ke kepolisian serta OJK/Komdigi.',
    legalBasis: [
      'UU ITE (UU No. 11 Tahun 2008 beserta perubahannya UU No. 1 Tahun 2024)',
      'KUHP / UU No. 1 Tahun 2023 tentang Penipuan & Penggelapan',
      'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (PDP)',
    ],
    targetInstitutions: [
      { name: 'Bank Penerima / Bank Pengirim', role: 'Permohonan penundaan atau pemblokiran rekening terduga pelaku' },
      { name: 'Indonesia Anti-Scam Centre (OJK) / Satgas PASTI', role: 'Pelaporan penipuan transaksi keuangan & pinjol ilegal', url: 'https://www.ojk.go.id' },
      { name: 'Polres / Polda (SPKT & Unit Siber)', role: 'Pembuatan Laporan Polisi (LP) resmi' },
    ],
    steps: [
      {
        title: 'Amankan Semua Bukti Digital Sebelum Terhapus',
        detail:
          'Segera ambil tangkapan layar percakapan, profil akun, nomor telepon, URL situs/aplikasi, serta bukti transfer dengan memperlihatkan tanggal dan nomor rekening tujuan.',
      },
      {
        title: 'Hubungi Call Center Bank & Indonesia Anti-Scam Centre',
        detail:
          'Lapor secepat mungkin ke bank Anda dan bank tujuan (serta kanal Anti-Scam Centre OJK) dengan menyertakan kronologi agar dana yang tersisa dapat segera diblokir sementara.',
      },
      {
        title: 'Buat Laporan Polisi di SPKT Polres/Polda Terdekat',
        detail:
          'Bawa seluruh bukti cetak dan KTP ke Sentra Pelayanan Kepolisian Terpadu (SPKT) untuk memperoleh Surat Tanda Penerimaan Laporan (STPL).',
      },
      {
        title: 'Laporkan Pinjol Ilegal atau Penyalahgunaan Data',
        detail:
          'Jika terkait pinjaman online ilegal atau penyebaran kontak/data pribadi, laporkan ke Satgas PASTI OJK (kontak 157 / email konsumen@ojk.go.id) dan Komdigi (aduankonten.id).',
      },
    ],
    documentsChecklist: [
      'KTP asli dan fotokopi pelapor',
      'Bukti transfer bank / mutasi rekening (dicetak atau PDF resmi bank)',
      'Screenshot lengkap percakapan (jangan dipotong/diedit) beserta nomor/ID akun pelaku',
      'Rekaman panggilan teror atau tangkapan layar ancaman (jika ada)',
      'Nama aplikasi/tautan situs/nomor rekening terlapor',
    ],
    warnings: [
      'Jangan mentransfer "biaya admin pencairan" atau "uang jaminan pembatalan" kepada pihak yang mengaku bisa mengembalikan dana Anda secara instan.',
      'Jangan mengirim OTP, PIN, atau foto KTP ke akun media sosial tidak resmi yang mengatasnamakan CS bank/OJK.',
    ],
  },
  {
    id: 'jual-beli-tanah-aman',
    title: 'Checklist Aman Sebelum Membeli Tanah atau Rumah',
    category: Specialization.PROPERTY,
    summary:
      'Prosedur verifikasi legalitas sertifikat, tata ruang, dan pajak agar transaksi properti terhindar dari sengketa atau sertifikat ganda.',
    legalBasis: [
      'UU No. 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria (UUPA)',
      'PP No. 24 Tahun 1997 tentang Pendaftaran Tanah (beserta PP No. 18 Tahun 2021)',
      'PP No. 16 Tahun 2021 tentang Bangunan Gedung (PBG & SLF)',
    ],
    targetInstitutions: [
      { name: 'Kantor Pertanahan (ATR/BPN) Setempat', role: 'Pengecekan keaslian sertifikat & status blokir/sita' },
      { name: 'Pejabat Pembuat Akta Tanah (PPAT)', role: 'Pemeriksaan warkah, validasi pajak, dan pembuatan AJB' },
      { name: 'Aplikasi Sentuh Tanahku (ATR/BPN)', role: 'Verifikasi awal lokasi bidang tanah dan info layanan BPN' },
    ],
    steps: [
      {
        title: 'Cocokkan Sertifikat Asli di Kantor Pertanahan (BPN)',
        detail:
          'Wajib lakukan pengecekan sertifikat melalui PPAT ke BPN untuk memastikan sertifikat asli, tidak sedang dalam sengketa, tidak diblokir, dan tidak dibebani Hak Tanggungan.',
      },
      {
        title: 'Periksa Kesesuaian Data Fisik & Zonasi Tata Ruang',
        detail:
          'Bandingkan batas fisik tanah di lokasi dengan gambar ukur pada sertifikat, tanyakan warga/RT sekitar, dan cek zonasi RDTR bila tanah akan dibangun untuk usaha.',
      },
      {
        title: 'Verifikasi Persetujuan Pasangan / Ahli Waris Penjual',
        detail:
          'Jika penjual sudah menikah dan tanah merupakan harta bersama, transaksi wajib mendapat persetujuan tertulis pasangan. Jika harta warisan, seluruh ahli waris yang sah harus turut menyetujui.',
      },
      {
        title: 'Pastikan Pajak (PPh & BPHTB) & PBG/IMB Lengkap',
        detail:
          'Pastikan PBB tahun berjalan sudah lunas tanpa tunggakan, hitung kewajiban PPh Final penjual dan BPHTB pembeli, serta periksa kelengkapan IMB/PBG bangunan.',
      },
      {
        title: 'Tanda Tangani AJB di Hadapan PPAT & Lakukan Balik Nama',
        detail:
          'Pembayaran lunas dilakukan bersamaan dengan penandatanganan Akta Jual Beli (AJB) di hadapan PPAT berwenang, lalu segera ajukan proses balik nama sertifikat ke BPN.',
      },
    ],
    documentsChecklist: [
      'Sertifikat tanah asli (SHM/SHGB/Sertipikat-el) & bukti cek BPN bersih',
      'KTP, KK, dan surat nikah penjual (atau keterangan waris bila warisan)',
      'SPPT dan STTS (bukti bayar) PBB 5 tahun terakhir',
      'Dokumen IMB atau Persetujuan Bangunan Gedung (PBG)',
      'PPJB (jika pembayaran bertahap) dan bukti validasi PPh/BPHTB',
    ],
    warnings: [
      'Jangan menyerahkan uang pelunasan hanya bermodal fotokopi sertifikat atau kuitansi di bawah tangan tanpa pengecekan BPN dan kehadiran PPAT.',
      'Waspadai tanah berstatus Girik/Letter C atau PPJB lama yang belum pernah didaftarkan di BPN.',
    ],
  },
  {
    id: 'perceraian-hak-asuh',
    title: 'Prosedur Perceraian, Hak Asuh Anak & Harta Bersama',
    category: Specialization.FAMILY,
    summary:
      'Gambaran prosedur resmi pengajuan gugatan atau permohonan perceraian di Pengadilan Agama maupun Pengadilan Negeri di Indonesia.',
    legalBasis: [
      'UU No. 1 Tahun 1974 tentang Perkawinan jo. UU No. 16 Tahun 2019',
      'PP No. 9 Tahun 1975 tentang Pelaksanaan UU Perkawinan',
      'Kompilasi Hukum Islam (KHI) bagi pemohon/penggugat beragama Islam',
    ],
    targetInstitutions: [
      { name: 'Pengadilan Agama (PA)', role: 'Memeriksa perkara perceraian bagi pasangan beragama Islam' },
      { name: 'Pengadilan Negeri (PN)', role: 'Memeriksa perkara perceraian bagi pasangan selain agama Islam' },
      { name: 'Dinas Dukcapil Setempat', role: 'Pencatatan akta perceraian untuk perkawinan yang dicatatkan di Dukcapil' },
    ],
    steps: [
      {
        title: 'Tentukan Pengadilan yang Berwenang',
        detail:
          'Pasangan beragama Islam mengajukan ke Pengadilan Agama (umumnya di domisili istri). Pasangan non-Islam mengajukan ke Pengadilan Negeri di domisili tergugat.',
      },
      {
        title: 'Siapkan Alasan Hukum & Bukti Pendukung',
        detail:
          'Perceraian hanya dapat dikabulkan bila ada alasan sah menurut PP 9/1975 (misalnya perselisihan terus-menerus yang tidak dapat dirukunkan, meninggalkan pihak lain 2 tahun berturut-turut, atau KDRT) disertai minimal 2 saksi.',
      },
      {
        title: 'Daftarkan Gugatan / Permohonan & Ikuti Mediasi Wajib',
        detail:
          'Setelah mendaftar (langsung atau lewat e-Court), hakim wajib memerintahkan mediasi terlebih dahulu untuk mengupayakan perdamaian atau kesepakatan hak asuh dan nafkah anak.',
      },
      {
        title: 'Pemeriksaan Saksi, Putusan, dan Penerbitan Akta Cerai',
        detail:
          'Jika mediasi tidak berhasil dan gugatan terbukti, hakim memutus perkara. Setelah putusan berkekuatan hukum tetap (dan ikrar talak diucapkan untuk cerai talak), Akta Cerai diterbitkan.',
      },
    ],
    documentsChecklist: [
      'Kutipan Akta Nikah (KUA) atau Akta Perkawinan (Dukcapil) asli',
      'KTP dan Kartu Keluarga (KK) penggugat/pemohon',
      'Akta kelahiran anak (jika menyertakan tuntutan hak asuh dan nafkah anak)',
      'Bukti kepemilikan aset (jika menyertakan pembagian harta bersama)',
      'Daftar minimal 2 orang saksi yang mengetahui kondisi rumah tangga',
    ],
    warnings: [
      'Perceraian yang sah di Indonesia hanya terjadi di depan sidang pengadilan; kesepakatan cerai tertulis di luar pengadilan tidak memutus ikatan perkawinan secara hukum.',
      'Jika ada perjanjian pra-nikah atau pasca-nikah mengenai pemisahan harta, sertakan sejak awal pemeriksaan.',
    ],
  },
  {
    id: 'lapor-polisi-pidana',
    title: 'Prosedur Melapor Tindak Pidana ke Kepolisian',
    category: Specialization.CRIMINAL,
    summary:
      'Panduan menyiapkan kronologi dan bukti sebelum membuat Laporan Polisi agar laporan dapat diterima dan ditindaklanjuti secara profesional.',
    legalBasis: [
      'UU No. 8 Tahun 1981 tentang Hukum Acara Pidana (KUHAP)',
      'Peraturan Kapolri tentang Manajemen Penyidikan Tindak Pidana',
      'UU No. 1 Tahun 2023 tentang KUHP Nasional',
    ],
    targetInstitutions: [
      { name: 'SPKT Polsek / Polres / Polda', role: 'Penerimaan Laporan Polisi sesuai lokasi kejadian (locus delicti)' },
      { name: 'LPSK (Lembaga Perlindungan Saksi dan Korban)', role: 'Permohonan perlindungan atau restitusi korban tindak pidana tertentu', url: 'https://www.lpsk.go.id' },
    ],
    steps: [
      {
        title: 'Pastikan Peristiwa Mengandung Unsur Pidana',
        detail:
          'Bedakan sengketa perdata murni (misal keterlambatan bayar kontrak tanpa niat menipu) dengan tindak pidana (pencurian, penganiayaan, penipuan, penggelapan, pemalsuan).',
      },
      {
        title: 'Susun Kronologi Tertulis 5W+1H & Amankan Barang Bukti',
        detail:
          'Tuliskan siapa, apa yang terjadi, kapan (tempus delicti), di mana (locus delicti), bagaimana kejadiannya, serta bawa bukti awal (rekaman CCTV, visum, bukti transfer, saksi).',
      },
      {
        title: 'Datang ke SPKT & Terima STPL',
        detail:
          'Setelah menyampaikan laporan dan diperiksa awal, pelapor berhak memperoleh Surat Tanda Penerimaan Laporan (STPL) yang memuat nomor laporan polisi.',
      },
      {
        title: 'Pantau Perkembangan Melalui SP2HP',
        detail:
          'Pelapor berhak menerima Surat Pemberitahuan Perkembangan Hasil Penyelidikan/Penyidikan (SP2HP) secara berkala dari penyidik yang menangani.',
      },
    ],
    documentsChecklist: [
      'Identitas resmi pelapor (KTP/Paspor)',
      'Kronologi kejadian tertulis secara runtut beserta waktu dan lokasi',
      'Barang bukti awal (dokumen asli, bukti transfer, foto/video, atau hasil Visum et Repertum)',
      'Nama dan kontak saksi yang mengetahui langsung peristiwa',
    ],
    warnings: [
      'Pembuatan Laporan Polisi di SPKT tidak dipungut biaya resmi.',
      'Hindari membuat laporan palsu atau memaksakan perkara perdata murni menjadi pidana karena membuat laporan palsu dapat dipidana.',
    ],
  },
];

export default LEGAL_GUIDES;
