import React, { useMemo, useState } from 'react';
import { ArrowLeft, Layers, RotateCw, ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { GLOSSARY_TERMS } from '../constants/glossary';
import LegalDisclaimer from './LegalDisclaimer';

interface FlashcardPageProps {
  onBack: () => void;
}

const FlashcardPage: React.FC<FlashcardPageProps> = ({ onBack }) => {
  const [deckMode, setDeckMode] = useState<'all' | 'asas'>('all');

  const deckBase = useMemo(() => {
    if (deckMode === 'asas') {
      const subset = GLOSSARY_TERMS.filter(
        (t) =>
          /latin|belanda|asas/i.test(t.category || '') ||
          /mens rea|force majeure|ne bis|onrechtmatige|acta|de facto|de jure|habeas|in dubio|nullum|pacta|res judicata|ultra vires|wanprestasi|verjaring/i.test(
            t.term
          )
      );
      return subset.length >= 10 ? subset : GLOSSARY_TERMS;
    }
    return GLOSSARY_TERMS;
  }, [deckMode]);

  const [order, setOrder] = useState<number[]>(() => GLOSSARY_TERMS.map((_, i) => i));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const switchDeck = (mode: 'all' | 'asas') => {
    setDeckMode(mode);
    const nextBase =
      mode === 'asas'
        ? GLOSSARY_TERMS.filter(
            (t) =>
              /latin|belanda|asas/i.test(t.category || '') ||
              /mens rea|force majeure|ne bis|onrechtmatige|acta|de facto|de jure|habeas|in dubio|nullum|pacta|res judicata|ultra vires|wanprestasi|verjaring/i.test(
                t.term
              )
          )
        : GLOSSARY_TERMS;
    const len = nextBase.length >= 10 ? nextBase.length : GLOSSARY_TERMS.length;
    setOrder(Array.from({ length: len }, (_, i) => i));
    setIndex(0);
    setFlipped(false);
  };

  const current = deckBase[order[index] ?? 0] || deckBase[0];

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % order.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + order.length) % order.length);
  };

  const handleShuffle = () => {
    const arr = [...order];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setOrder(arr);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      {/* Dark Header */}
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>

          <div className="block">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
              <Layers size={13} /> Mode Belajar Interaktif
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Flashcard Istilah Hukum
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Ketuk kartu untuk melihat arti dan penjelasan istilah hukum populer (Latin, Belanda, dan asas hukum Indonesia).
          </p>
        </div>
      </section>

      <main className="max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex p-1 rounded-full bg-white border border-navy-950/10">
            <button
              type="button"
              onClick={() => switchDeck('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                deckMode === 'all' ? 'bg-navy-950 text-white' : 'text-navy-700 hover:text-navy-950'
              }`}
            >
              Semua ({GLOSSARY_TERMS.length})
            </button>
            <button
              type="button"
              onClick={() => switchDeck('asas')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                deckMode === 'asas' ? 'bg-navy-950 text-white' : 'text-navy-700 hover:text-navy-950'
              }`}
            >
              Latin, Belanda &amp; Asas
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-navy-700/80">
            <span>
              Kartu <strong className="text-navy-950">{index + 1}</strong> /{' '}
              <strong className="text-navy-950">{order.length}</strong>
            </span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-navy-950/15 text-navy-800 hover:border-gold-500 font-semibold transition-colors"
            >
              <Shuffle size={12} /> Acak
            </button>
          </div>
        </div>

        {/* Interactive Flip Card */}
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className={`w-full min-h-[290px] sm:min-h-[320px] rounded-3xl p-8 sm:p-10 text-left transition-all duration-300 shadow-lg border flex flex-col justify-between ${
            flipped
              ? 'bg-white border-gold-500/50 text-navy-950'
              : 'bg-navy-950 border-navy-900 text-ivory-50'
          }`}
        >
          <div className="flex items-center justify-between w-full">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                flipped ? 'bg-gold-500/15 text-gold-800' : 'bg-white/10 text-gold-300'
              }`}
            >
              {flipped ? 'Arti & Penjelasan' : current?.category || 'Istilah Hukum'}
            </span>
            <RotateCw size={16} className={flipped ? 'text-gold-600' : 'text-ivory-200/60'} />
          </div>

          <div className="my-6">
            {flipped ? (
              <p className="text-base sm:text-lg leading-relaxed text-navy-900">
                {current?.definition}
              </p>
            ) : (
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                {current?.term}
              </h2>
            )}
          </div>

          <p className={`text-xs ${flipped ? 'text-navy-600' : 'text-ivory-200/60'}`}>
            {flipped ? 'Ketuk lagi untuk kembali ke istilah' : 'Ketuk kartu untuk melihat arti'}
          </p>
        </button>

        {/* Controls */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-white border border-navy-950/15 text-navy-900 font-semibold text-sm hover:border-gold-500 transition-colors"
          >
            <ChevronLeft size={16} /> Sebelumnya
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-navy-950 text-white font-semibold text-sm hover:bg-navy-900 transition-colors"
          >
            Berikutnya <ChevronRight size={16} />
          </button>
        </div>

        <LegalDisclaimer context="glossary" className="mt-10" />
      </main>
    </div>
  );
};

export default FlashcardPage;
