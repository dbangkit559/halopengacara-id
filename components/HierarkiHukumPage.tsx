import React, { useState } from 'react';
import {
  ArrowLeft,
  Layers3,
  Building2,
  BookOpen,
  Scale,
  Gavel,
  CheckCircle2,
  Info,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface HierarkiHukumPageProps {
  onBack: () => void;
}

interface ExampleItem {
  text: string;
  url: string;
  label: string;
}

interface HierarchyLevel {
  rank: number;
  shortName: string;
  name: string;
  maker: string;
  strength: string;
  material: string;
  reviewForum: string;
  examples: ExampleItem[];
  widthClass: string;
  colorClass: string;
  activeClass: string;
}

const LEVELS: HierarchyLevel[] = [
  {
    rank: 1,
    shortName: 'UUD 1945',
    name: 'UUD Negara Republik Indonesia Tahun 1945',
    maker: 'Majelis Permusyawaratan Rakyat (MPR)',
    strength:
      'Hukum dasar tertulis tertinggi (konstitusi). Seluruh peraturan perundang-undangan di bawahnya wajib selaras dan tidak boleh bertentangan dengan UUD 1945.',
    material:
      'Struktur ketatanegaraan, pembagian kekuasaan (legislatif, eksekutif, yudikatif), hak asasi manusia (HAM), serta prinsip dasar negara hukum Indonesia.',
    reviewForum: 'Tidak diuji oleh pengadilan; perubahan dilakukan melalui prosedur amendemen MPR (Pasal 37 UUD 1945).',
    examples: [
      {
        text: 'Pasal 1 ayat (3): Negara Indonesia adalah negara hukum.',
        url: 'https://www.mkri.id/',
        label: 'MKRI (Naskah UUD 1945)',
      },
      {
        text: 'Pasal 28D ayat (1): Hak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil.',
        url: 'https://www.mkri.id/',
        label: 'MKRI (Naskah UUD 1945)',
      },
      {
        text: 'Pasal 24 ayat (2): Kekuasaan kehakiman dilakukan oleh Mahkamah Agung dan Mahkamah Konstitusi.',
        url: 'https://www.mkri.id/',
        label: 'MKRI (Naskah UUD 1945)',
      },
    ],
    widthClass: 'w-full sm:w-[38%]',
    colorClass: 'bg-[#071936] text-gold-300 border-[#C9A15A]/50',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 2,
    shortName: 'Tap MPR',
    name: 'Ketetapan MPR (Tap MPR)',
    maker: 'Majelis Permusyawaratan Rakyat (MPR)',
    strength:
      'Berada tepat di bawah UUD 1945 dan di atas Undang-Undang. Saat ini MPR tidak lagi membuat Tap MPR baru yang bersifat mengatur keluar, namun Tap MPR lama yang masih berlaku tetap memiliki kekuatan hukum.',
    material:
      'Ketentuan pokok ketatanegaraan tertentu yang ditetapkan berdasarkan Tap MPR No. I/MPR/2003.',
    reviewForum: 'Ditetapkan dan ditinjau oleh MPR sendiri sesuai kewenangan konstitusional.',
    examples: [
      {
        text: 'Tap MPR No. XI/MPR/1998 tentang Penyelenggara Negara yang Bersih dan Bebas KKN.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=TAP+MPR+XI+1998',
        label: 'JDIH BPK RI',
      },
      {
        text: 'Tap MPR No. IX/MPR/2001 tentang Pembaruan Agraria dan Pengelolaan Sumber Daya Alam.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=TAP+MPR+IX+2001',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-[48%]',
    colorClass: 'bg-[#0B2D6B] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 3,
    shortName: 'UU / Perppu',
    name: 'Undang-Undang (UU) / Perppu',
    maker: 'DPR bersama Presiden (UU); Presiden dalam hal ihwal kegentingan memaksa (Perppu)',
    strength:
      'Mengatur hak dan kewajiban warga negara secara langsung, termasuk sanksi pidana. Perppu setara dengan UU tetapi wajib mendapat persetujuan DPR pada masa sidang berikutnya.',
    material:
      'Pengaturan lebih lanjut UUD 1945, perintah suatu UU, ratifikasi perjanjian internasional tertentu, serta pemenuhan kebutuhan hukum dalam masyarakat.',
    reviewForum: 'Mahkamah Konstitusi (MK) — pengujian UU terhadap UUD 1945 (judicial review).',
    examples: [
      {
        text: 'UU No. 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP Nasional).',
        url: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
        label: 'JDIH BPK RI',
      },
      {
        text: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).',
        url: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
        label: 'JDIH BPK RI',
      },
      {
        text: 'UU No. 6 Tahun 2023 tentang Penetapan Perppu Cipta Kerja menjadi UU.',
        url: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-[58%]',
    colorClass: 'bg-[#123A82] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 4,
    shortName: 'PP',
    name: 'Peraturan Pemerintah (PP)',
    maker: 'Presiden Republik Indonesia',
    strength:
      'Peraturan pelaksana yang berfungsi menjalankan Undang-Undang sebagaimana mestinya. Tidak boleh bertentangan dengan UU di atasnya.',
    material:
      'Aturan teknis dan prosedural yang diperintahkan oleh Undang-Undang agar UU dapat diterapkan di lapangan.',
    reviewForum: 'Mahkamah Agung (MA) — pengujian peraturan perundang-undangan di bawah UU terhadap UU.',
    examples: [
      {
        text: 'PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja dan Waktu Istirahat, dan PHK.',
        url: 'https://peraturan.bpk.go.id/Details/161904/pp-no-35-tahun-2021',
        label: 'JDIH BPK RI',
      },
      {
        text: 'PP No. 24 Tahun 1997 tentang Pendaftaran Tanah.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=PP+24+1997+Pendaftaran+Tanah',
        label: 'JDIH BPK RI',
      },
      {
        text: 'PP No. 8 Tahun 2021 tentang Modal Dasar Perseroan.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=PP+8+2021+Modal+Dasar+Perseroan',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-[68%]',
    colorClass: 'bg-[#1B499B] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 5,
    shortName: 'Perpres',
    name: 'Peraturan Presiden (Perpres)',
    maker: 'Presiden Republik Indonesia',
    strength:
      'Peraturan tingkat eksekutif nasional di bawah PP untuk menyelenggarakan kekuasaan pemerintahan.',
    material:
      'Materi yang diperintahkan oleh UU, materi untuk melaksanakan PP, atau materi untuk menyelenggarakan kekuasaan pemerintahan.',
    reviewForum: 'Mahkamah Agung (MA) — pengujian terhadap UU.',
    examples: [
      {
        text: 'Perpres tentang pengadaan barang dan jasa pemerintah.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perpres+pengadaan+barang+dan+jasa+pemerintah',
        label: 'JDIH BPK RI',
      },
      {
        text: 'Perpres tentang percepatan layanan publik atau program strategis nasional.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perpres+program+strategis+nasional',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-[78%]',
    colorClass: 'bg-[#2559B5] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 6,
    shortName: 'Perda Provinsi',
    name: 'Peraturan Daerah (Perda) Provinsi',
    maker: 'DPRD Provinsi bersama Gubernur',
    strength:
      'Berlaku mengikat di seluruh wilayah provinsi setempat dan tidak boleh bertentangan dengan peraturan yang lebih tinggi.',
    material:
      'Penyelenggaraan otonomi daerah tingkat provinsi, tugas pembantuan, serta penampungan kondisi khusus daerah provinsi.',
    reviewForum: 'Mahkamah Agung (MA) — pengujian terhadap peraturan yang lebih tinggi.',
    examples: [
      {
        text: 'Perda Provinsi tentang Pajak Daerah dan Retribusi Daerah.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perda+Provinsi+Pajak+Daerah+Retribusi',
        label: 'JDIH BPK RI',
      },
      {
        text: 'Perda Provinsi tentang Rencana Tata Ruang Wilayah (RTRW) Provinsi.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perda+Provinsi+RTRW',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-[89%]',
    colorClass: 'bg-[#3168C8] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
  {
    rank: 7,
    shortName: 'Perda Kab/Kota',
    name: 'Peraturan Daerah (Perda) Kabupaten / Kota',
    maker: 'DPRD Kabupaten/Kota bersama Bupati/Wali Kota',
    strength:
      'Berlaku mengikat di wilayah kabupaten atau kota setempat sesuai asas otonomi daerah dan kondisi lokal masyarakat.',
    material:
      'Ketertiban umum, perizinan lokal, retribusi daerah, pengelolaan sampah, dan penjabaran teknis kebutuhan kabupaten/kota.',
    reviewForum: 'Mahkamah Agung (MA) — pengujian terhadap peraturan yang lebih tinggi.',
    examples: [
      {
        text: 'Perda Kabupaten/Kota tentang Ketertiban Umum dan Ketenteraman Masyarakat.',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perda+Ketertiban+Umum',
        label: 'JDIH BPK RI',
      },
      {
        text: 'Perda Kota tentang Kawasan Tanpa Rokok (KTR).',
        url: 'https://peraturan.bpk.go.id/Search?keywords=Perda+Kawasan+Tanpa+Rokok',
        label: 'JDIH BPK RI',
      },
    ],
    widthClass: 'w-full sm:w-full',
    colorClass: 'bg-[#3F78D8] text-ivory-50 border-white/20',
    activeClass: 'bg-[#C9A15A] text-[#071936] border-[#E8CA86] shadow-xl scale-[1.03]',
  },
];

const PRINCIPLES = [
  {
    latin: 'Lex Superior Derogat Legi Inferiori',
    meaning: 'Hukum yang lebih tinggi mengesampingkan hukum yang lebih rendah.',
    example:
      'Jika sebuah Perda atau PP bertentangan dengan isi Undang-Undang, maka yang berlaku adalah Undang-Undang.',
  },
  {
    latin: 'Lex Specialis Derogat Legi Generali',
    meaning: 'Hukum yang bersifat khusus mengesampingkan hukum yang bersifat umum.',
    example:
      'Aturan pidana khusus (seperti UU Tipikor atau UU ITE) didahulukan daripada ketentuan pidana umum dalam KUHP apabila memenuhi unsur khususnya.',
  },
  {
    latin: 'Lex Posterior Derogat Legi Priori',
    meaning: 'Hukum yang baru mengesampingkan hukum yang lama.',
    example:
      'UU No. 1 Tahun 2024 mengubah dan menggantikan ketentuan lama pada pasal tertentu di UU ITE sebelumnya.',
  },
];

const OTHER_REGS = [
  { label: 'Peraturan Menteri (Permen)', desc: 'Aturan teknis sektor tertentu yang dibuat menteri untuk melaksanakan PP/Perpres.' },
  { label: 'Perma / SEMA', desc: 'Peraturan dan Surat Edaran Mahkamah Agung sebagai pedoman teknis peradilan.' },
  { label: 'POJK & PBI', desc: 'Peraturan Otoritas Jasa Keuangan dan Bank Indonesia di bidang keuangan & perbankan.' },
  { label: 'Pergub / Perbup / Perwali', desc: 'Peraturan kepala daerah sebagai pelaksana teknis Perda di tingkat daerah.' },
  { label: 'Peraturan Desa (Perdes)', desc: 'Peraturan yang ditetapkan Kepala Desa setelah dibahas bersama Badan Permusyawaratan Desa (BPD).' },
];

const HierarkiHukumPage: React.FC<HierarkiHukumPageProps> = ({ onBack }) => {
  const [selected, setSelected] = useState<HierarchyLevel>(LEVELS[0]);

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      {/* Header */}
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <Layers3 size={13} /> Pasal 7 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Hierarki Peraturan Perundang-Undangan
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-3xl leading-relaxed">
            Piramida interaktif tata urutan peraturan di Indonesia. Ketuk setiap tingkatan piramida untuk melihat lembaga pembentuk, materi muatan, forum uji materi, dan contoh nyatanya.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* Interactive Pyramid + Detail Panel */}
        <section>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700 mb-5">
            <Sparkles size={14} /> Piramida Interaktif — Klik Salah Satu Tingkat
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Visual Pyramid */}
            <div className="lg:col-span-7 bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col items-center gap-2.5">
                {LEVELS.map((lvl) => {
                  const active = selected.rank === lvl.rank;
                  return (
                    <button
                      key={lvl.rank}
                      type="button"
                      onClick={() => setSelected(lvl)}
                      className={`${lvl.widthClass} px-4 py-3.5 rounded-2xl border-2 text-center transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer ${
                        active ? lvl.activeClass : `${lvl.colorClass} hover:opacity-95 hover:scale-[1.01]`
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                          active ? 'bg-[#071936] text-[#E8CA86]' : 'bg-white/20 text-white'
                        }`}
                      >
                        {lvl.rank}
                      </span>
                      <span className="font-serif text-sm sm:text-base font-semibold leading-snug truncate">
                        {lvl.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-navy-950/10 flex flex-wrap items-center justify-between gap-2 text-xs text-navy-700/80">
                <span>▲ Semakin ke atas: <strong>cakupan lebih umum &amp; kedudukan lebih tinggi</strong></span>
                <span>▼ Semakin ke bawah: <strong>lebih teknis &amp; spesifik wilayah</strong></span>
              </div>
            </div>

            {/* Rich Detail Panel */}
            <div className="lg:col-span-5 bg-white border-2 border-gold-500/40 rounded-3xl p-6 sm:p-8 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[11px] font-semibold uppercase tracking-wider">
                  Tingkat {selected.rank} dari 7
                </span>
                <span className="text-[11px] font-semibold text-gold-700">UU 12/2011</span>
              </div>

              <h2 className="font-serif text-2xl font-semibold text-navy-950 leading-snug mb-5">
                {selected.name}
              </h2>

              <div className="space-y-4 text-sm text-navy-800/90 leading-relaxed">
                <div className="p-4 rounded-2xl bg-ivory-50 border border-navy-950/5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">
                    <Building2 size={14} className="text-gold-600" /> Lembaga Pembentuk
                  </div>
                  <p>{selected.maker}</p>
                </div>

                <div>
                  <p className="font-semibold text-navy-950 mb-1 flex items-center gap-1.5">
                    <Scale size={14} className="text-gold-600" /> Kedudukan &amp; Kekuatan Hukum
                  </p>
                  <p>{selected.strength}</p>
                </div>

                <div>
                  <p className="font-semibold text-navy-950 mb-1 flex items-center gap-1.5">
                    <Info size={14} className="text-gold-600" /> Materi Muatan
                  </p>
                  <p>{selected.material}</p>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200/80">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-900 mb-1">
                    <Gavel size={14} /> Forum Uji Materi (Judicial Review)
                  </div>
                  <p className="text-sky-950 text-xs sm:text-sm">{selected.reviewForum}</p>
                </div>

                <div className="p-4 rounded-2xl bg-gold-500/[0.08] border border-gold-500/30">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-800 mb-2">
                    <BookOpen size={14} /> Contoh Nyata
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-navy-900">
                    {selected.examples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={13} className="text-gold-700 shrink-0 mt-1" />
                        <div>
                          <span>{ex.text}</span>
                          <a
                            href={ex.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-navy-950 hover:text-gold-700 underline underline-offset-4 block"
                          >
                            Sumber: {ex.label} <ExternalLink size={10} />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Asas Utama Hierarki */}
        <section>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 mb-2">
            3 Asas Utama Jika Terjadi Benturan Aturan
          </h2>
          <p className="text-sm text-navy-700/80 mb-6">
            Dalam praktik hukum, ketika dua peraturan tampak mengatur hal yang sama secara berbeda, hakim dan praktisi menggunakan tiga asas klasik berikut:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRINCIPLES.map((p) => (
              <div key={p.latin} className="bg-white border border-navy-950/10 rounded-3xl p-6 shadow-sm">
                <p className="font-serif italic text-base sm:text-lg font-semibold text-navy-950 mb-2">
                  “{p.latin}”
                </p>
                <p className="text-xs sm:text-sm font-semibold text-gold-800 mb-3">
                  {p.meaning}
                </p>
                <p className="text-xs sm:text-sm text-navy-700/85 leading-relaxed">
                  <strong>Contoh:</strong> {p.example}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MK vs MA Review Comparison */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-navy-950 text-ivory-50 rounded-3xl p-6 sm:p-8">
            <span className="inline-block px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-[10px] font-semibold uppercase tracking-wider mb-3">
              Uji Materiil di MK
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-2">
              Mahkamah Konstitusi (MK)
            </h3>
            <p className="text-sm text-ivory-200/85 leading-relaxed">
              Berwenang menguji <strong>Undang-Undang (UU)</strong> terhadap <strong>UUD 1945</strong>. Jika suatu pasal UU dinilai melanggar konstitusi, MK dapat membatalkan atau memberikan tafsir bersyarat.
            </p>
          </div>
          <div className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[10px] font-semibold uppercase tracking-wider mb-3">
              Uji Materiil di MA
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 mb-2">
              Mahkamah Agung (MA)
            </h3>
            <p className="text-sm text-navy-800/85 leading-relaxed">
              Berwenang menguji peraturan perundang-undangan <strong>di bawah Undang-Undang</strong> (seperti PP, Perpres, Permen, dan Perda) terhadap <strong>Undang-Undang</strong>.
            </p>
          </div>
        </section>

        {/* Peraturan Lain Pasal 8 */}
        <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold text-navy-950 mb-2">
            Peraturan Lain yang Diakui (Pasal 8 UU No. 12 Tahun 2011)
          </h2>
          <p className="text-sm text-navy-700/80 mb-5">
            Selain 7 tingkatan utama di atas, Indonesia juga mengakui peraturan lain yang dibuat lembaga berwenang sepanjang diperintahkan oleh peraturan lebih tinggi atau dibentuk berdasarkan kewenangan:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {OTHER_REGS.map((r) => (
              <div key={r.label} className="rounded-2xl bg-ivory-50 border border-navy-950/5 p-4">
                <p className="font-semibold text-sm text-navy-950 mb-1">{r.label}</p>
                <p className="text-xs text-navy-700/85 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <LegalDisclaimer variant="full" context="pasal" />
      </main>
    </div>
  );
};

export default HierarkiHukumPage;
