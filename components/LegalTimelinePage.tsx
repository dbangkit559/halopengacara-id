import React, { useState } from 'react';
import { ArrowLeft, History, ExternalLink } from 'lucide-react';
import { LEGAL_TIMELINES } from '../constants/legalTimeline';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalTimelinePageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const LegalTimelinePage: React.FC<LegalTimelinePageProps> = ({ onBack, onNavigate }) => {
  const [activeTrackId, setActiveTrackId] = useState(LEGAL_TIMELINES[0].id);
  const track = LEGAL_TIMELINES.find((t) => t.id === activeTrackId) || LEGAL_TIMELINES[0];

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
            <History size={13} /> Linimasa Hukum Indonesia
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Peta &amp; Timeline Perubahan Hukum
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Pahami konteks perkembangan regulasi besar di Indonesia dari masa ke masa: KUHP, UU ITE &amp; PDP, hingga hukum ketenagakerjaan.
          </p>

          {/* Track Switcher */}
          <div className="flex flex-wrap gap-2.5">
            {LEGAL_TIMELINES.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTrackId(t.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                  activeTrackId === t.id
                    ? 'bg-gold-500 text-navy-950 border-gold-400 shadow-md'
                    : 'bg-white/10 text-ivory-100 border-white/15 hover:bg-white/20'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <LegalDisclaimer context="pasal" className="mb-8" />

        <div className="mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 mb-2">
            {track.name}
          </h2>
          <p className="text-sm sm:text-base text-navy-700/80 leading-relaxed">
            {track.description}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-gold-500/40 space-y-8">
          {track.milestones.map((m, idx) => (
            <div key={idx} className="relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-gold-500 ring-4 ring-ivory-50" />
              <div className="bg-white border border-navy-950/10 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-xs font-bold">
                    {m.year}
                  </span>
                  <span className="text-xs font-semibold text-gold-700">
                    {m.regulation}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-navy-950 mb-2">
                  {m.title}
                </h3>
                <p className="text-sm font-medium text-navy-900 leading-relaxed mb-3">
                  {m.summary}
                </p>
                {m.story && m.story.length > 0 && (
                  <div className="space-y-2.5 text-sm text-navy-800/85 leading-relaxed mb-4">
                    {m.story.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}
                {m.impact && (
                  <div className="rounded-xl bg-ivory-50 border border-navy-950/10 px-4 py-3 text-xs sm:text-sm text-navy-800/90 leading-relaxed">
                    <strong className="text-navy-950">Dampak Utama:</strong> {m.impact}
                  </div>
                )}
                {m.sourceUrl && (
                  <a
                    href={m.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-gold-700 underline underline-offset-4"
                  >
                    Cek sumber resmi JDIH BPK <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {onNavigate && (
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('regulasi')}
              className="px-5 py-2.5 rounded-xl bg-navy-950 text-white text-xs sm:text-sm font-semibold hover:bg-navy-900 transition-colors"
            >
              Lihat Ringkasan Regulasi →
            </button>
            <button
              onClick={() => onNavigate('pasal')}
              className="px-5 py-2.5 rounded-xl bg-white border border-navy-950/15 text-navy-900 text-xs sm:text-sm font-semibold hover:border-gold-500 transition-colors"
            >
              Cari Pasal UU
            </button>
          </div>
        )}

        <LegalDisclaimer variant="full" context="pasal" className="mt-10" />
      </main>
    </div>
  );
};

export default LegalTimelinePage;
