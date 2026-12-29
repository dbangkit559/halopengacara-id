import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Scale,
  AlertCircle,
  BookOpen,
  ListChecks,
} from 'lucide-react';
import { LEGAL_TEMPLATES, LegalTemplate } from '../constants/legalTemplates';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';
import CopyButton from './CopyButton';

interface LegalTemplatesPageProps {
  onBack: () => void;
  onOpenGuides?: () => void;
}

const LegalTemplatesPage: React.FC<LegalTemplatesPageProps> = ({
  onBack,
  onOpenGuides,
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string>(LEGAL_TEMPLATES[0].id);

  const categories = useMemo(
    () => Array.from(new Set(LEGAL_TEMPLATES.map((tpl) => tpl.category))),
    []
  );

  const filteredTemplates = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? LEGAL_TEMPLATES
        : LEGAL_TEMPLATES.filter((tpl) => tpl.category === selectedCategory),
    [selectedCategory]
  );

  const activeTemplate: LegalTemplate = useMemo(
    () =>
      filteredTemplates.find((tpl) => tpl.id === selectedId) ||
      filteredTemplates[0] ||
      LEGAL_TEMPLATES[0],
    [filteredTemplates, selectedId]
  );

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
            <FileText size={13} /> Edukasi Dokumen Hukum
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Bedah Contoh Surat &amp; Klausul Hukum
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pahami fungsi setiap pasal, bagian penting yang sering terlewat, serta salin draf edukatif untuk dipelajari dan disesuaikan dengan kebutuhan Anda.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="templates" className="mb-8" />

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
            Semua Contoh ({LEGAL_TEMPLATES.length})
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
          {/* Sidebar daftar template */}
          <aside className="lg:col-span-4 space-y-3">
            {filteredTemplates.map((tpl) => {
              const active = tpl.id === activeTemplate.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedId(tpl.id)}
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
                    {t('spec.' + tpl.category)}
                  </span>
                  <h2 className="font-display font-bold text-[15px] leading-snug mb-1.5">
                    {tpl.title}
                  </h2>
                  <p className={`text-[12px] leading-relaxed line-clamp-2 ${active ? 'text-ivory-200/75' : 'text-slate-500'}`}>
                    {tpl.whenToUse}
                  </p>
                </button>
              );
            })}

            {onOpenGuides && (
              <div className="rounded-2xl border border-navy-950/10 bg-white p-5 mt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy-950 mb-1.5 flex items-center gap-1.5">
                  <ListChecks size={14} className="text-gold-600" /> Alur Langkah Hukum
                </p>
                <p className="text-[12.5px] text-slate-600 leading-relaxed mb-3">
                  Lihat urutan langkah resmi dan checklist dokumen bukti sebelum mengirim surat hukum.
                </p>
                <button
                  type="button"
                  onClick={onOpenGuides}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700 hover:text-navy-950"
                >
                  Buka Panduan Alur &rarr;
                </button>
              </div>
            )}
          </aside>

          {/* Detail bedah klausul + teks siap salin */}
          <main className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-gold-500/15 text-gold-700 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  {t('spec.' + activeTemplate.category)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] text-slate-500">
                  <Scale size={13} className="text-gold-600" /> {activeTemplate.legalBasis}
                </span>
              </div>

              <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 leading-tight mb-3">
                {activeTemplate.title}
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-8">
                {activeTemplate.whenToUse}
              </p>

              {/* Bedah Klausul */}
              <div className="mb-9">
                <p className="kicker text-gold-700 mb-4 flex items-center gap-1.5">
                  <BookOpen size={13} /> Bedah Bagian &amp; Klausul Penting
                </p>
                <div className="space-y-3.5">
                  {activeTemplate.clauseBreakdown.map((item, idx) => (
                    <div
                      key={item.section}
                      className="rounded-2xl border border-navy-950/[0.07] bg-ivory-50 p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <span className="w-6 h-6 rounded-lg bg-navy-950 text-gold-400 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <h3 className="font-display font-bold text-[15px] text-navy-950">
                          {item.section}
                        </h3>
                      </div>
                      <p className="text-[13px] text-navy-800 leading-relaxed mb-2 pl-9">
                        <span className="font-semibold">Fungsi:</span> {item.purpose}
                      </p>
                      <p className="text-[12.5px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3.5 py-2 ml-9 flex items-start gap-2 leading-relaxed">
                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                        <span>
                          <strong>Perhatian:</strong> {item.watchOut}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contoh Draf Lengkap + CopyButton */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <p className="kicker text-gold-700">Contoh Draf Lengkap (Untuk Pembelajaran)</p>
                  <CopyButton
                    text={activeTemplate.draftText}
                    label="Salin Draf Surat"
                    copiedLabel="Draf Tersalin"
                    variant="light"
                  />
                </div>
                <pre className="whitespace-pre-wrap font-mono text-[12.5px] sm:text-[13px] leading-relaxed text-navy-900 bg-ivory-50 rounded-2xl p-5 sm:p-7 border border-navy-950/10 max-h-[540px] overflow-y-auto custom-scrollbar">
                  {activeTemplate.draftText}
                </pre>
                <p className="mt-3 text-[12px] text-slate-500 leading-relaxed">
                  Ganti seluruh bagian di dalam tanda kurung siku <code className="px-1.5 py-0.5 rounded bg-ivory-100 text-navy-800">[...]</code> sesuai data faktual Anda. Untuk perjanjian bernilai besar atau sengketa aktif, konsultasikan draf final dengan advokat atau notaris.
                </p>
              </div>
            </div>

            <LegalDisclaimer variant="full" context="templates" />
          </main>
        </div>
      </div>
    </div>
  );
};

export default LegalTemplatesPage;
