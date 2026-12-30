import React, { useMemo, useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { LEGAL_QUIZ_QUESTIONS } from '../constants/legalQuiz';

interface DailyQuizWidgetProps {
  onOpenFullQuiz: () => void;
}

const DailyQuizWidget: React.FC<DailyQuizWidgetProps> = ({ onOpenFullQuiz }) => {
  const daily = useMemo(() => {
    const daySeed = Math.floor(Date.now() / 86400000);
    return LEGAL_QUIZ_QUESTIONS[daySeed % LEGAL_QUIZ_QUESTIONS.length];
  }, []);

  const [choice, setChoice] = useState<boolean | null>(null);

  if (!daily) return null;

  const isCorrect = choice !== null && choice === daily.isFact;

  return (
    <div className="mt-5 rounded-2xl border border-navy-950/10 bg-navy-950 text-ivory-50 p-6 sm:p-8 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-[10px] font-semibold uppercase tracking-[0.18em]">
          <HelpCircle size={12} /> Kuis Cepat Hari Ini · Mitos vs Fakta
        </span>
        <span className="text-[11px] text-ivory-200/65">{daily.category}</span>
      </div>

      <p className="font-serif text-lg sm:text-xl text-white leading-snug mb-5">
        “{daily.statement}”
      </p>

      {choice === null ? (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setChoice(true)}
            className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-navy-950 text-xs sm:text-sm font-bold transition-colors"
          >
            Fakta
          </button>
          <button
            type="button"
            onClick={() => setChoice(false)}
            className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-navy-950 text-xs sm:text-sm font-bold transition-colors"
          >
            Mitos
          </button>
          <button
            type="button"
            onClick={onOpenFullQuiz}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:text-white transition-colors"
          >
            Coba 90 Soal Lainnya <ArrowRight size={13} />
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div
            className={`rounded-xl p-4 border text-xs sm:text-sm leading-relaxed flex items-start gap-3 ${
              isCorrect
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                : 'bg-amber-500/15 border-amber-400/40 text-amber-100'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-300" />
            ) : (
              <XCircle size={18} className="shrink-0 mt-0.5 text-amber-300" />
            )}
            <div>
              <p className="font-bold mb-1">
                {isCorrect ? 'Benar!' : 'Kurang tepat.'} Pernyataan ini adalah{' '}
                <span className="underline">{daily.isFact ? 'FAKTA' : 'MITOS'}</span>.
              </p>
              <p className="text-ivory-100/90">{daily.explanation}</p>
              <p className="text-[11px] text-gold-300 mt-1.5">Dasar hukum: {daily.legalBasis}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setChoice(null)}
              className="text-xs text-ivory-200/70 hover:text-white underline underline-offset-4"
            >
              Ulangi soal
            </button>
            <button
              type="button"
              onClick={onOpenFullQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-500 text-navy-950 text-xs font-bold hover:bg-gold-400 transition-colors"
            >
              Coba 90 Soal Lainnya <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyQuizWidget;
