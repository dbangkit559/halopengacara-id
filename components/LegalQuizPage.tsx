import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Scale,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Award,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { LEGAL_QUIZ_QUESTIONS, LegalQuizQuestion } from '../constants/legalQuiz';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalQuizPageProps {
  onBack: () => void;
  onExploreArticles?: (category: string) => void;
}

const LegalQuizPage: React.FC<LegalQuizPageProps> = ({ onBack, onExploreArticles }) => {
  const { t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(LEGAL_QUIZ_QUESTIONS.map((q) => q.category))),
    []
  );

  const pool = useMemo(() => {
    if (selectedCategory === 'ALL') return LEGAL_QUIZ_QUESTIONS;
    return LEGAL_QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const currentQuestion: LegalQuizQuestion | undefined = pool[currentIdx];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = typeof currentAnswer === 'boolean';

  const score = useMemo(
    () => pool.filter((q) => answers[q.id] === q.isFact).length,
    [pool, answers]
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentIdx(0);
    setAnswers({});
    setShowSummary(false);
  };

  const handleSelectAnswer = (choiceIsFact: boolean) => {
    if (!currentQuestion || hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: choiceIsFact }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < pool.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers({});
    setShowSummary(false);
  };

  const percentage = pool.length > 0 ? Math.round((score / pool.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> {t('soon.cta')}
          </button>
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            <HelpCircle size={13} /> Kuis Literasi Hukum
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Mitos vs Fakta Hukum Indonesia
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Uji pemahaman Anda mengenai aturan yang sering disalahpahami di masyarakat, lengkap dengan penjelasan dan dasar hukum resminya.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="quiz" className="mb-8" />

        {/* Filter Kategori */}
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-3 mb-6">
          <button
            onClick={() => handleCategoryChange('ALL')}
            className={`px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
              selectedCategory === 'ALL'
                ? 'bg-navy-950 text-ivory-50 border-navy-950'
                : 'bg-white text-navy-700 border-navy-950/10 hover:border-gold-500'
            }`}
          >
            Semua Soal ({LEGAL_QUIZ_QUESTIONS.length})
          </button>
          {categories.map((cat: Specialization) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-navy-950 text-ivory-50 border-navy-950'
                  : 'bg-white text-navy-700 border-navy-950/10 hover:border-gold-500'
              }`}
            >
              {t('spec.' + cat)}
            </button>
          ))}
        </div>

        {/* Quiz Card */}
        {!showSummary && currentQuestion ? (
          <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-10 mb-8">
            {/* Progress & Score */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-500">
                Pertanyaan <span className="text-navy-950">{currentIdx + 1}</span> dari {pool.length}
              </span>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-gold-500/15 text-gold-700 text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {t('spec.' + currentQuestion.category)}
                </span>
                <span className="text-[11px] font-bold text-navy-950">
                  Skor: {score}/{pool.length}
                </span>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-ivory-100 overflow-hidden mb-8">
              <div
                className="h-full bg-gold-500 transition-all duration-300"
                style={{ width: `${((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / pool.length) * 100}%` }}
              />
            </div>

            {/* Pernyataan */}
            <h2 className="serif-display text-2xl sm:text-[1.75rem] text-navy-950 leading-snug mb-8">
              &ldquo;{currentQuestion.statement}&rdquo;
            </h2>

            {/* Tombol Pilihan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {[
                { label: 'FAKTA HUKUM', sub: 'Sesuai hukum Indonesia', value: true },
                { label: 'MITOS HUKUM', sub: 'Keliru / tidak tepat', value: false },
              ].map((opt) => {
                const isSelected = currentAnswer === opt.value;
                const isCorrectChoice = currentQuestion.isFact === opt.value;

                let cardStyle =
                  'bg-ivory-50 border-navy-950/10 text-navy-950 hover:border-gold-500 hover:bg-gold-500/[0.06]';
                if (hasAnsweredCurrent) {
                  if (isCorrectChoice) {
                    cardStyle = 'bg-green-50 border-green-400 text-green-900';
                  } else if (isSelected) {
                    cardStyle = 'bg-red-50 border-red-300 text-red-900';
                  } else {
                    cardStyle = 'bg-ivory-50/50 border-navy-950/[0.06] text-slate-400 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectAnswer(opt.value)}
                    className={`p-5 sm:p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-4 disabled:cursor-default ${cardStyle}`}
                  >
                    <div>
                      <p className="font-display font-bold text-base tracking-wide">{opt.label}</p>
                      <p className="text-[12px] opacity-80 mt-0.5">{opt.sub}</p>
                    </div>
                    {hasAnsweredCurrent && isCorrectChoice && (
                      <CheckCircle2 size={22} className="text-green-600 shrink-0" />
                    )}
                    {hasAnsweredCurrent && isSelected && !isCorrectChoice && (
                      <XCircle size={22} className="text-red-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Pembahasan Setelah Menjawab */}
            {hasAnsweredCurrent && (
              <div className="mt-6 pt-6 border-t border-navy-950/[0.08] animate-fade-in space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  {currentAnswer === currentQuestion.isFact ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-800 text-[11px] font-bold uppercase tracking-wider">
                      <CheckCircle2 size={14} /> Jawaban Tepat
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-[11px] font-bold uppercase tracking-wider">
                      <XCircle size={14} /> Kurang Tepat
                    </span>
                  )}
                  <span className="text-[12px] font-semibold text-navy-700">
                    Status pernyataan: {currentQuestion.isFact ? 'FAKTA' : 'MITOS'}
                  </span>
                </div>

                <p className="text-[14.5px] text-navy-900 leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                <div className="rounded-2xl bg-ivory-50 border border-navy-950/[0.07] p-4 space-y-2">
                  <p className="text-[12px] text-navy-800 flex items-start gap-2">
                    <Scale size={14} className="text-gold-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Dasar Hukum:</strong> {currentQuestion.legalBasis}
                    </span>
                  </p>
                  <p className="text-[12px] text-slate-600 flex items-start gap-2">
                    <Sparkles size={14} className="text-gold-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Catatan Praktis:</strong> {currentQuestion.tip}
                    </span>
                  </p>
                  <a
                    href={currentQuestion.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 hover:text-navy-950 pt-1"
                  >
                    Verifikasi teks resmi di {currentQuestion.sourceUrl.replace(/^https?:\/\//, '')} <ExternalLink size={11} />
                  </a>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn btn-ink rounded-full w-full sm:w-auto"
                  >
                    {currentIdx + 1 < pool.length ? 'Soal Berikutnya' : 'Lihat Hasil & Pembahasan'}{' '}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Ringkasan Akhir Kuis */
          <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-10 mb-8">
            <div className="text-center pb-8 mb-8 border-b border-navy-950/[0.08]">
              <div className="w-16 h-16 rounded-2xl bg-navy-950 text-gold-400 flex items-center justify-center mx-auto mb-5">
                <Award size={32} />
              </div>
              <p className="kicker text-gold-700 mb-2">Hasil Kuis Literasi Hukum</p>
              <h2 className="serif-display text-3xl sm:text-4xl text-navy-950 mb-2">
                Skor Anda: {score} / {pool.length} ({percentage}%)
              </h2>
              <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">
                {percentage >= 80
                  ? 'Pemahaman Anda terhadap aturan dasar hukum Indonesia sudah sangat baik. Tetap verifikasi aturan terbaru sebelum mengambil keputusan.'
                  : percentage >= 50
                  ? 'Pemahaman Anda cukup baik, namun masih ada beberapa mitos hukum populer yang perlu diluruskan.'
                  : 'Terima kasih sudah belajar bersama kami. Tinjau kembali pembahasan di bawah untuk mengenali fakta hukumnya.'}
              </p>

              <div className="flex flex-wrap justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="btn btn-ink rounded-full"
                >
                  <RotateCcw size={14} /> Ulangi Kuis
                </button>
                {onExploreArticles && (
                  <button
                    type="button"
                    onClick={() => onExploreArticles(selectedCategory === 'ALL' ? '' : selectedCategory)}
                    className="btn btn-outline-ink rounded-full"
                  >
                    Baca Artikel Literasi
                  </button>
                )}
              </div>
            </div>

            <p className="kicker text-gold-700 mb-4">Ringkasan Jawaban &amp; Dasar Hukum</p>
            <div className="space-y-3">
              {pool.map((q, i) => {
                const ok = answers[q.id] === q.isFact;
                return (
                  <div key={q.id} className="p-4 rounded-2xl bg-ivory-50 border border-navy-950/[0.06] flex items-start gap-3">
                    {ok ? (
                      <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13.5px] font-bold text-navy-950 leading-snug mb-1">
                        {i + 1}. {q.statement}
                      </p>
                      <p className="text-[12px] text-slate-600 leading-relaxed mb-1">
                        <strong className={q.isFact ? 'text-green-700' : 'text-amber-700'}>
                          {q.isFact ? 'FAKTA' : 'MITOS'}:
                        </strong>{' '}
                        {q.explanation}
                      </p>
                      <p className="text-[11px] text-navy-600 font-medium">
                        Dasar Hukum: {q.legalBasis}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <LegalDisclaimer variant="full" context="quiz" />
      </div>
    </div>
  );
};

export default LegalQuizPage;
