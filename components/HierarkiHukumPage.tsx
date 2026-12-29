import React, { useState } from 'react';
import { ArrowLeft, Layers3, Building2, BookOpen } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface HierarkiHukumPageProps {
  onBack: () => void;
}

interface HierarchyLevel {
  rank: number;
  name: string;
  maker: string;
  strength: string;
  example: string;
  widthClass: string;
}

const LEVELS: HierarchyLevel[] = [
  {
    rank: 1,
    name: 'UUD Negara Republik Indonesia Tahun 1945',
    maker: 'Majelis Permusyawaratan Rakyat (MPR)',
    strength: 'Hukum dasar tertulis tertinggi. Seluruh peraturan di bawahnya tidak boleh bertentangan dengan UUD 1945.',
    example: 'Pasal 28D ayat (1) tentang hak atas kepastian hukum yang adil.',
    widthClass: 'w-full sm:w-[46%]',
  },
  {
    rank: 2,
    name: 'Ketetapan MPR (Tap MPR)',
    maker: 'Majelis Permusyawaratan Rakyat (MPR)',
    strength: 'Berada tepat di bawah UUD 1945 dan di atas Undang-Undang.',
    example: 'Tap MPR tentang penguatan sistem ketatanegaraan yang masih berlaku.',
    widthClass: 'w-full sm:w-[55%]',
  },
  {
    rank: 3,
    name: 'Undang-Undang (UU) / Perppu',
    maker: 'DPR bersama Presiden (UU); Presiden dalam hal ihwal kegentingan memaksa (Perppu)',
    strength: 'Mengatur materi pokok kenegaraan, hak asasi manusia, dan kewajiban warga negara. Dapat diuji materiil ke Mahkamah Konstitusi (MK).',
    example: 'UU No. 1 Tahun 2023 (KUHP), UU No. 27 Tahun 2022 (UU PDP), UU No. 6 Tahun 2023 (Cipta Kerja).',
    widthClass: 'w-full sm:w-[64%]',
  },
  {
    rank: 4,
    name: 'Peraturan Pemerintah (PP)',
    maker: 'Presiden Republik Indonesia',
    strength: 'Peraturan pelaksana untuk menjalankan Undang-Undang sebagaimana mestinya. Dapat diuji ke Mahkamah Agung (MA).',
    example: 'PP No. 35 Tahun 2021 (PKWT, Alih Daya, Waktu Kerja, dan PHK).',
    widthClass: 'w-full sm:w-[73%]',
  },
  {
    rank: 5,
    name: 'Peraturan Presiden (Perpres)',
    maker: 'Presiden Republik Indonesia',
    strength: 'Materi muatan yang diperintahkan oleh UU, materi untuk melaksanakan PP, atau menyelenggarakan kekuasaan pemerintahan.',
    example: 'Perpres tentang penyelenggaraan pelayanan publik atau strategi nasional tertentu.',
    widthClass: 'w-full sm:w-[82%]',
  },
  {
    rank: 6,
    name: 'Peraturan Daerah (Perda) Provinsi',
    maker: 'DPRD Provinsi bersama Gubernur',
    strength: 'Berlaku di wilayah provinsi setempat dan tidak boleh bertentangan dengan peraturan yang lebih tinggi.',
    example: 'Perda Provinsi tentang pajak daerah atau tata ruang wilayah provinsi.',
    widthClass: 'w-full sm:w-[91%]',
  },
  {
    rank: 7,
    name: 'Peraturan Daerah (Perda) Kabupaten / Kota',
    maker: 'DPRD Kabupaten/Kota bersama Bupati/Wali Kota',
    strength: 'Berlaku di wilayah kabupaten atau kota setempat sesuai asas otonomi daerah.',
    example: 'Perda Kabupaten/Kota tentang ketertiban umum atau retribusi daerah.',
    widthClass: 'w-full sm:w-full',
  },
];

const HierarkiHukumPage: React.FC<HierarkiHukumPageProps> = ({ onBack }) => {
  const [selected, setSelected] = useState<HierarchyLevel>(LEVELS[0]);

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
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
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Ketuk setiap tingkatan piramida untuk memahami kekuatan hukum, lembaga pembuat, dan contoh peraturannya di Indonesia.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {/* Educational Illustration */}
        <figure className="mb-10 bg-white border border-navy-950/10 rounded-3xl overflow-hidden shadow-sm">
          <img
            src="/hierarki-hukum.jpg"
            alt="Ilustrasi piramida 7 tingkat hierarki peraturan perundang-undangan Indonesia"
            className="w-full h-auto object-cover max-h-[380px]"
          />
          <figcaption className="px-6 py-4 text-xs sm:text-sm text-navy-700/85 border-t border-navy-950/5 flex flex-wrap items-center justify-between gap-2">
            <span>
              Prinsip utama: <strong>Lex superior derogat legi inferiori</strong> (peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah).
            </span>
            <span className="text-[11px] font-semibold text-gold-700">
              Sumber: Pasal 7 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022
            </span>
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Pyramid */}
          <div className="lg:col-span-7 flex flex-col items-center gap-2.5">
            {LEVELS.map((lvl) => {
              const active = selected.rank === lvl.rank;
              return (
                <button
                  key={lvl.rank}
                  type="button"
                  onClick={() => setSelected(lvl)}
                  className={`${lvl.widthClass} px-4 py-3.5 rounded-2xl border text-center transition-all duration-200 flex items-center justify-center gap-2.5 ${
                    active
                      ? 'bg-navy-950 text-gold-300 border-gold-400 shadow-lg scale-[1.02]'
                      : 'bg-white text-navy-900 border-navy-950/15 hover:border-gold-500'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                      active ? 'bg-gold-500 text-navy-950' : 'bg-ivory-100 text-navy-800'
                    }`}
                  >
                    {lvl.rank}
                  </span>
                  <span className="font-serif text-sm sm:text-base font-semibold leading-snug">
                    {lvl.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-5 bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[11px] font-semibold uppercase tracking-wider mb-3">
              Tingkat {selected.rank}
            </span>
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
                <p className="font-semibold text-navy-950 mb-1">Kedudukan &amp; Kekuatan Hukum</p>
                <p>{selected.strength}</p>
              </div>

              <div className="p-4 rounded-2xl bg-gold-500/[0.08] border border-gold-500/30">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-800 mb-1">
                  <BookOpen size={14} /> Contoh Nyata
                </div>
                <p className="text-navy-900">{selected.example}</p>
              </div>
            </div>
          </div>
        </div>

        <LegalDisclaimer variant="full" context="pasal" className="mt-10" />
      </main>
    </div>
  );
};

export default HierarkiHukumPage;
