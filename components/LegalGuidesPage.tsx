import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Square,
  Scale,
  AlertTriangle,
  Building2,
  ExternalLink,
  ListChecks,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import { LEGAL_GUIDES, LegalGuide } from '../constants/legalGuides';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalGuidesPageProps {
  onBack: () => void;
  onExploreArticles?: (category: string) => void;
  onOpenTemplates?: () => void;
}

const LegalGuidesPage: React.FC<LegalGuidesPageProps> = ({
  onBack,
  onExploreArticles,
  onOpenTemplates,
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string>(LEGAL_GUIDES[0].id);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const categories = useMemo(
    () => Array.from(new Set(LEGAL_GUIDES.map((g) => g.category))),
    []
  );

  const filteredGuides = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? LEGAL_GUIDES
        : LEGAL_GUIDES.filter((g) => g.category === selectedCategory),
    [selectedCategory]
  );

  const activeGuide: LegalGuide = useMemo(
    () => filteredGuides.find((g) => g.id === selectedId) || filteredGuides[0] || LEGAL_GUIDES[0],
    [filteredGuides, selectedId]
  );

  const toggleDoc = (guideId: string, idx: number) => {
    const key = `${guideId}:${idx}`;
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkedCount = activeGuide.documentsChecklist.filter(
    (_, idx) => checkedDocs[`${activeGuide.id}:${idx}`]
  ).length;

  const resetChecklist = () => {
    setCheckedDocs((prev) => {
      const next = { ...prev };
      activeGuide.documentsChecklist.forEach((_, idx) => {
        delete next[`${activeGuide.id}:${idx}`];
      });
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <header className="bg-navy-950 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-gold-500/[0.08] blur-[110px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pt-36 sm:pb-16">
          <button
            onClick={onBack}
            className="flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-200/60 hover:text-gold-300 mb-8 transition-colors"
          >
            <ArrowLeft size={14} /> {t('soon.cta')}
          </button>
          <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
            <ListChecks size={13} /> Edukasi Praktis
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Panduan Alur &amp; Checklist Masalah Hukum
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pelajari urutan langkah resmi, dokumen bukti yang perlu disiapkan, serta lembaga tujuan di Indonesia sebelum mengambil tindakan hukum.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="guides" className="mb-8" />

        {/* Filter Kategori */}
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-3 mb-6">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
              selectedCategory === 'ALL'
                ? 'bg-navy-950 text-ivory-50 border-navy-950'
                : 'bg-white text-navy-700 border-navy-950/10 hover:border-gold-500'
            }`}
          >
            Semua Topik ({LEGAL_GUIDES.length})
          </button>
          {categories.map((cat: Specialization) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar daftar panduan */}
          <aside className="lg:col-span-4 space-y-3">
            {filteredGuides.map((guide) => {
              const active = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedId(guide.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    active
                      ? 'bg-navy-950 text-ivory-50 border-navy-950 shadow-premium'
                      : 'bg-white text-navy-950 border-navy-950/[0.07] hover:border-gold-500/60'
                  }`}
                >
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-[0.16em] mb-2.5 ${
                      active ? 'bg-gold-500 text-navy-950' : 'bg-gold-500/10 text-gold-700'
                    }`}
                  >
                    {t('spec.' + guide.category)}
                  </span>
                  <h2 className="font-display font-bold text-[15px] leading-snug mb-1.5">
                    {guide.title}
                  </h2>
                  <p className={`text-[12px] leading-relaxed line-clamp-2 ${active ? 'text-ivory-200/75' : 'text-slate-500'}`}>
                    {guide.summary}
                  </p>
                </button>
              );
            })}

            {onOpenTemplates && (
              <div className="rounded-2xl border border-gold-500/30 bg-gold-500/[0.07] p-5 mt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy-950 mb-1.5">
                  Butuh Contoh Suratnya?
                </p>
                <p className="text-[12.5px] text-navy-700 leading-relaxed mb-3">
                  Pelajari struktur Somasi, Permohonan Bipartit, Perjanjian Sewa, Surat Kuasa, dan NDA.
                </p>
                <button
                  type="button"
                  onClick={onOpenTemplates}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-950"
                >
                  Buka Bedah Contoh Surat &rarr;
                </button>
              </div>
            )}
          </aside>

          {/* Detail panduan aktif */}
          <main className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-9">
              <span className="inline-block px-3 py-1 rounded-full bg-gold-500/15 text-gold-700 text-[10px] font-semibold uppercase tracking-[0.16em] mb-4">
                {t('spec.' + activeGuide.category)}
              </span>
              <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 leading-tight mb-3">
                {activeGuide.title}
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-8">
                {activeGuide.summary}
              </p>

              {/* Urutan Langkah */}
              <div className="mb-9">
                <p className="kicker text-gold-700 mb-4">Urutan Langkah yang Disarankan</p>
                <ol className="space-y-4">
                  {activeGuide.steps.map((step, i) => (
                    <li key={step.title} className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-ivory-50 border border-navy-950/[0.06]">
                      <span className="w-8 h-8 rounded-xl bg-navy-950 text-gold-400 font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-[15px] text-navy-950 mb-1">
                          {step.title}
                        </h3>
                        <p className="text-[13.5px] text-slate-600 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Checklist Dokumen Interaktif */}
              <div className="mb-9 rounded-2xl border border-navy-950/[0.08] p-5 sm:p-6 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="kicker text-gold-700 mb-1">Checklist Dokumen &amp; Bukti</p>
                    <p className="text-[12px] text-slate-500">
                      Tandai dokumen yang sudah Anda siapkan ({checkedCount}/{activeGuide.documentsChecklist.length} siap)
                    </p>
                  </div>
                  {checkedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 hover:text-navy-950"
                    >
                      <RotateCcw size={12} /> Reset
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {activeGuide.documentsChecklist.map((doc, idx) => {
                    const isChecked = Boolean(checkedDocs[`${activeGuide.id}:${idx}`]);
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(activeGuide.id, idx)}
                        className={`w-full flex items-start gap-3 text-left p-3.5 rounded-xl border transition-all ${
                          isChecked
                            ? 'bg-green-50/70 border-green-200 text-navy-900'
                            : 'bg-ivory-50/70 border-navy-950/[0.06] text-navy-800 hover:border-gold-400'
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare size={18} className="text-green-600 shrink-0 mt-0.5" />
                        ) : (
                          <Square size={18} className="text-navy-400 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-[13.5px] leading-relaxed ${isChecked ? 'line-through text-slate-500' : ''}`}>
                          {doc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lembaga Tujuan Resmi */}
              <div className="mb-8">
                <p className="kicker text-gold-700 mb-3 flex items-center gap-1.5">
                  <Building2 size={13} /> Lembaga / Kanal Tujuan Resmi
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGuide.targetInstitutions.map((inst) => (
                    <div key={inst.name} className="p-4 rounded-2xl bg-ivory-50 border border-navy-950/[0.06]">
                      <p className="text-[13.5px] font-bold text-navy-950 mb-1">{inst.name}</p>
                      <p className="text-[12px] text-slate-600 leading-relaxed">{inst.role}</p>
                      {inst.url && (
                        <a
                          href={inst.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 hover:text-navy-950 mt-2"
                        >
                          {inst.url.replace(/^https?:\/\//, '')} <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Peringatan Penting */}
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 mb-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-800 mb-2.5 flex items-center gap-2">
                  <AlertTriangle size={14} /> Hal yang Perlu Dihindari
                </p>
                <ul className="space-y-2 text-[13px] text-amber-900/90 leading-relaxed list-disc pl-5">
                  {activeGuide.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>

              {/* Dasar Hukum */}
              <div className="pt-6 border-t border-navy-950/[0.08] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="kicker text-navy-500 mb-2 flex items-center gap-1.5">
                    <Scale size={12} className="text-gold-600" /> Dasar Hukum Rujukan
                  </p>
                  <ul className="space-y-1 text-[12.5px] text-slate-600">
                    {activeGuide.legalBasis.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
                {onExploreArticles && (
                  <button
                    type="button"
                    onClick={() => onExploreArticles(activeGuide.category)}
                    className="btn btn-outline-ink rounded-full shrink-0"
                  >
                    <BookOpen size={14} /> Baca Artikel Terkait
                  </button>
                )}
              </div>
            </div>

            <LegalDisclaimer variant="full" context="guides" />
          </main>
        </div>
      </div>
    </div>
  );
};

export default LegalGuidesPage;
