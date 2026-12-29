import React, { useMemo, useState } from 'react';
import { ArrowLeft, Gavel, ExternalLink, Scale } from 'lucide-react';
import { YURISPRUDENSI_ENTRIES } from '../constants/yurisprudensi';
import LegalDisclaimer from './LegalDisclaimer';

interface YurisprudensiPageProps {
  onBack: () => void;
}

const YurisprudensiPage: React.FC<YurisprudensiPageProps> = ({ onBack }) => {
  const [selectedCourt, setSelectedCourt] = useState<string>('Semua');

  const filtered = useMemo(() => {
    if (selectedCourt === 'Semua') return YURISPRUDENSI_ENTRIES;
    return YURISPRUDENSI_ENTRIES.filter((e) => e.court === selectedCourt);
  }, [selectedCourt]);

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      {/* Dark Header */}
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
            <Gavel size={13} /> Ringkasan Putusan &amp; Yurisprudensi
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Putusan Penting &amp; Kaidah Hukum
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Kurasi putusan Mahkamah Konstitusi (MK) dan prinsip yurisprudensi Mahkamah Agung (MA) yang membentuk praktik hukum Indonesia, lengkap dengan tautan portal resmi.
          </p>

          <div className="flex flex-wrap gap-2">
            {['Semua', 'Mahkamah Konstitusi', 'Mahkamah Agung'].map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCourt(c)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  selectedCourt === c
                    ? 'bg-gold-500 text-navy-950 border-gold-400'
                    : 'bg-white/10 text-ivory-100 border-white/20 hover:bg-white/20'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <LegalDisclaimer context="pasal" className="mb-8" />

        <div className="space-y-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[11px] font-semibold">
                  {item.court}
                </span>
                <span className="px-3 py-1 rounded-full bg-ivory-100 text-navy-800 border border-navy-950/10 text-[11px] font-semibold">
                  {item.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[11px] font-semibold">
                  {item.year}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 leading-snug mb-1.5">
                {item.title}
              </h2>
              <p className="text-xs font-semibold text-gold-700 mb-4">{item.number}</p>

              <div className="space-y-3 text-sm text-navy-800/90 leading-relaxed mb-5">
                <p>
                  <strong className="text-navy-950">Ringkasan Perkara:</strong> {item.summary}
                </p>
                <p>
                  <strong className="text-navy-950">Inti Pertimbangan:</strong> {item.holding}
                </p>
              </div>

              <div className="rounded-2xl bg-ivory-50 border-l-4 border-gold-500 p-4 mb-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-800 mb-1">
                  <Scale size={13} /> Kaidah Hukum
                </div>
                <p className="text-sm text-navy-900 leading-relaxed font-medium">
                  {item.kaidahHukum}
                </p>
              </div>

              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-gold-700 underline underline-offset-4"
              >
                Buka Portal Resmi {item.court} <ExternalLink size={12} />
              </a>
            </article>
          ))}
        </div>

        <LegalDisclaimer variant="full" context="pasal" className="mt-10" />
      </main>
    </div>
  );
};

export default YurisprudensiPage;
