import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  Scale,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Loader2,
  Sparkles,
  FileSearch,
  Briefcase,
} from 'lucide-react';
import { CURATED_LAW_ARTICLES, CuratedLawArticle } from '../constants/legalArticles';
import { OFFICIAL_SOURCES } from '../constants/legalContent';
import {
  lookupLegalArticle,
  LegalArticleLookupResult,
  describeAIError,
  AILanguage,
} from '../services/geminiService';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';
import CopyButton from './CopyButton';
import FeedbackModal from './FeedbackModal';

interface LegalArticleLookupPageProps {
  onBack: () => void;
}

const QUICK_EXAMPLES = [
  { pasal: 'Pasal 1320', law: 'KUHPerdata', year: '1847' },
  { pasal: 'Pasal 54 ayat (2)', law: 'UU No. 1 Tahun 2023 (KUHP Baru)', year: '2023' },
  { pasal: 'Pasal 27A', law: 'UU No. 1 Tahun 2024 (UU ITE)', year: '2024' },
  { pasal: 'Pasal 40', law: 'PP No. 35 Tahun 2021', year: '2021' },
  { pasal: 'Pasal 67', law: 'UU No. 27 Tahun 2022 (UU PDP)', year: '2022' },
];

const LegalArticleLookupPage: React.FC<LegalArticleLookupPageProps> = ({ onBack }) => {
  const { t, language } = useLanguage();

  const [pasalInput, setPasalInput] = useState('');
  const [lawInput, setLawInput] = useState('');
  const [yearInput, setYearInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const [selectedCurated, setSelectedCurated] = useState<CuratedLawArticle | null>(
    CURATED_LAW_ARTICLES[0]
  );
  const [aiResult, setAiResult] = useState<LegalArticleLookupResult | null>(null);
  const [isSearchingAI, setIsSearchingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(CURATED_LAW_ARTICLES.map((a) => a.category))),
    []
  );

  const filteredCurated = useMemo(() => {
    const p = pasalInput.trim().toLowerCase();
    const l = lawInput.trim().toLowerCase();
    const y = yearInput.trim().toLowerCase();
    return CURATED_LAW_ARTICLES.filter((item) => {
      const matchCat = categoryFilter === 'ALL' || item.category === categoryFilter;
      const matchP =
        !p ||
        item.pasal.toLowerCase().includes(p) ||
        item.topic.toLowerCase().includes(p) ||
        item.officialTextSummary.toLowerCase().includes(p);
      const matchL =
        !l ||
        item.lawName.toLowerCase().includes(l) ||
        item.lawShort.toLowerCase().includes(l);
      const matchY = !y || String(item.year).includes(y);
      return matchCat && matchP && matchL && matchY;
    });
  }, [pasalInput, lawInput, yearInput, categoryFilter]);

  const handleSearchAI = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pasalInput.trim() && !lawInput.trim()) return;

    // Jika ada kecocokan persis di database terkurasi, tampilkan dulu yang terverifikasi
    const exactLocal = CURATED_LAW_ARTICLES.find((item) => {
      const pMatch =
        !pasalInput.trim() ||
        item.pasal.toLowerCase().includes(pasalInput.trim().toLowerCase());
      const lMatch =
        !lawInput.trim() ||
        item.lawName.toLowerCase().includes(lawInput.trim().toLowerCase()) ||
        item.lawShort.toLowerCase().includes(lawInput.trim().toLowerCase());
      const yMatch = !yearInput.trim() || String(item.year) === yearInput.trim();
      return pMatch && lMatch && yMatch;
    });

    if (exactLocal && !aiResult) {
      setSelectedCurated(exactLocal);
    }

    setIsSearchingAI(true);
    setAiError(null);
    setAiResult(null);
    try {
      const aiLang: AILanguage = language === 'en' || language === 'zh' ? language : 'id';
      const res = await lookupLegalArticle(pasalInput, lawInput, yearInput, aiLang);
      setAiResult(res);
      setSelectedCurated(null);
    } catch (err) {
      setAiError(describeAIError(err, language === 'en' || language === 'zh' ? language : 'id'));
    } finally {
      setIsSearchingAI(false);
    }
  };

  const applyQuickExample = (ex: { pasal: string; law: string; year: string }) => {
    setPasalInput(ex.pasal);
    setLawInput(ex.law);
    setYearInput(ex.year);
    setAiResult(null);
    setAiError(null);
    const match = CURATED_LAW_ARTICLES.find(
      (c) =>
        c.pasal.toLowerCase().includes(ex.pasal.toLowerCase()) &&
        String(c.year) === ex.year
    );
    if (match) setSelectedCurated(match);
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
            <FileSearch size={13} /> Riset Perundang-Undangan
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">
            Cari Pasal Undang-Undang Indonesia
          </h1>
          <p className="text-ivory-200/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Telusuri isi pasal lengkap beserta nama undang-undang, tahun pengundangan, penjelasan makna, contoh kasus penerapan, dan rujukan resmi.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="pasal" className="mb-8" />

        {/* Form Cari Pasal */}
        <form
          onSubmit={handleSearchAI}
          className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-5">
            <div className="md:col-span-3">
              <label htmlFor="cari-pasal" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-500 mb-2">
                Nomor Pasal / Ayat
              </label>
              <input
                id="cari-pasal"
                type="text"
                value={pasalInput}
                onChange={(e) => setPasalInput(e.target.value)}
                placeholder="Mis. Pasal 378"
                className="w-full px-4 py-3.5 rounded-xl border border-navy-950/10 bg-white text-navy-950 text-[14px] outline-none focus:border-gold-500"
              />
            </div>
            <div className="md:col-span-6">
              <label htmlFor="cari-uu" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-500 mb-2">
                Nama / Nomor Undang-Undang
              </label>
              <input
                id="cari-uu"
                type="text"
                value={lawInput}
                onChange={(e) => setLawInput(e.target.value)}
                placeholder="Mis. UU No. 1 Tahun 2023, KUHPerdata, UU ITE, UU Cipta Kerja"
                className="w-full px-4 py-3.5 rounded-xl border border-navy-950/10 bg-white text-navy-950 text-[14px] outline-none focus:border-gold-500"
              />
            </div>
            <div className="md:col-span-3">
              <label htmlFor="cari-tahun" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-500 mb-2">
                Tahun (Opsional)
              </label>
              <input
                id="cari-tahun"
                type="text"
                inputMode="numeric"
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                placeholder="Mis. 2023"
                className="w-full px-4 py-3.5 rounded-xl border border-navy-950/10 bg-white text-navy-950 text-[14px] outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              type="submit"
              disabled={isSearchingAI || (!pasalInput.trim() && !lawInput.trim())}
              className="btn btn-ink rounded-full w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearchingAI ? (
                <><Loader2 size={16} className="animate-spin" /> Mencari pasal resmi…</>
              ) : (
                <><Search size={16} /> Cari Pasal &amp; Contoh Kasus</>
              )}
            </button>
            <p className="text-[12px] text-slate-500 leading-relaxed">
              Pencarian AI menggunakan penelusuran web resmi dan dilarang mengarang bunyi pasal. Selalu bandingkan dengan naskah asli di{' '}
              <a href="https://peraturan.go.id" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-navy-700">
                peraturan.go.id
              </a>.
            </p>
          </div>

          {/* Contoh cepat */}
          <div className="mt-5 pt-5 border-t border-navy-950/[0.07]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-400 mb-2.5">
              Contoh Pencarian Cepat
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_EXAMPLES.map((ex) => (
                <button
                  key={`${ex.pasal}-${ex.year}`}
                  type="button"
                  onClick={() => applyQuickExample(ex)}
                  className="px-3.5 py-1.5 rounded-full bg-ivory-100 border border-navy-950/10 text-[12px] text-navy-800 hover:border-gold-500 hover:text-gold-700 transition-colors"
                >
                  {ex.pasal} · {ex.law}
                </button>
              ))}
            </div>
          </div>
        </form>

        {aiError && (
          <div className="mb-8 flex items-start gap-3 p-5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm leading-relaxed">
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <span>{aiError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kolom Kiri: Daftar Pasal Terkurasi */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-navy-950/[0.07] p-5">
              <p className="kicker text-gold-700 mb-3">
                Pasal Populer Terverifikasi ({filteredCurated.length})
              </p>
              <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-2 mb-3">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full text-[9.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap border ${
                    categoryFilter === 'ALL'
                      ? 'bg-navy-950 text-ivory-50 border-navy-950'
                      : 'bg-ivory-50 text-navy-700 border-navy-950/10'
                  }`}
                >
                  Semua
                </button>
                {categories.map((cat: Specialization) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-[9.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap border ${
                      categoryFilter === cat
                        ? 'bg-navy-950 text-ivory-50 border-navy-950'
                        : 'bg-ivory-50 text-navy-700 border-navy-950/10'
                    }`}
                  >
                    {t('spec.' + cat)}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5 max-h-[560px] overflow-y-auto custom-scrollbar pr-1">
                {filteredCurated.map((item) => {
                  const active = !aiResult && selectedCurated?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedCurated(item);
                        setAiResult(null);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        active
                          ? 'bg-navy-950 text-ivory-50 border-navy-950 shadow-sm'
                          : 'bg-ivory-50/70 text-navy-950 border-navy-950/[0.06] hover:border-gold-500/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${active ? 'text-gold-300' : 'text-gold-700'}`}>
                          {item.pasal}
                        </span>
                        <span className={`text-[10px] font-medium ${active ? 'text-ivory-200/70' : 'text-slate-500'}`}>
                          {item.lawShort}
                        </span>
                      </div>
                      <p className="font-display font-bold text-[14px] leading-snug">
                        {item.topic}
                      </p>
                    </button>
                  );
                })}
                {filteredCurated.length === 0 && (
                  <p className="text-[13px] text-slate-500 text-center py-8 leading-relaxed">
                    Tidak ada di daftar cepat. Klik tombol <strong>Cari Pasal &amp; Contoh Kasus</strong> di atas untuk menelusuri lewat pencarian AI bersumber.
                  </p>
                )}
              </div>
            </div>
          </aside>

          {/* Kolom Kanan: Detail Pasal + Contoh Kasus */}
          <main className="lg:col-span-7 space-y-6">
            {aiResult ? (
              <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {aiResult.status}
                    </span>
                    {aiResult.grounded && aiResult.exactTextAvailable ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-[10px] font-semibold uppercase tracking-[0.14em]">
                        <ShieldCheck size={12} /> Terverifikasi Pencarian Web
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold uppercase tracking-[0.14em]">
                        <AlertTriangle size={12} /> Wajib Cek Teks Resmi
                      </span>
                    )}
                  </div>
                  <CopyButton
                    variant="light"
                    label="Salin Detail"
                    text={[
                      `${aiResult.pasal} | ${aiResult.lawName} (${aiResult.year})`,
                      `Status: ${aiResult.status}`,
                      '',
                      `Isi Pasal:\n${aiResult.articleText}`,
                      '',
                      `Penjelasan:\n${aiResult.explanation}`,
                      '',
                      `Contoh Kasus:\n${aiResult.caseExample}`,
                    ].join('\n')}
                  />
                </div>

                <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 leading-tight mb-1.5">
                  {aiResult.pasal}
                </h2>
                <p className="text-[14px] font-semibold text-gold-700 mb-6">
                  {aiResult.lawName} {aiResult.year && aiResult.year !== '-' ? `(Tahun ${aiResult.year})` : ''}
                </p>

                {(!aiResult.grounded || !aiResult.exactTextAvailable) && (
                  <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-[12.5px] text-amber-800 leading-relaxed flex items-start gap-2.5">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>
                      Pencarian web langsung tidak sepenuhnya memastikan redaksi kata demi kata pasal ini. Pastikan membaca naskah resmi pada portal{' '}
                      <a href="https://peraturan.go.id" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                        peraturan.go.id
                      </a>{' '}
                      atau{' '}
                      <a href="https://jdihn.go.id" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                        jdihn.go.id
                      </a>.
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  <div className="rounded-2xl bg-ivory-50 border border-navy-950/[0.08] p-5 sm:p-6">
                    <p className="kicker text-gold-700 mb-2 flex items-center gap-1.5">
                      <BookOpen size={13} /> Isi / Ketentuan Pasal
                    </p>
                    <p className="text-[14.5px] text-navy-950 leading-relaxed whitespace-pre-line">
                      {aiResult.articleText}
                    </p>
                  </div>

                  <div>
                    <p className="kicker text-navy-500 mb-2 flex items-center gap-1.5">
                      <Scale size={13} className="text-gold-600" /> Penjelasan Makna &amp; Unsur Penting
                    </p>
                    <p className="text-[14px] text-slate-700 leading-relaxed whitespace-pre-line">
                      {aiResult.explanation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-navy-950 text-ivory-100 p-5 sm:p-6">
                    <p className="kicker text-gold-300 mb-2 flex items-center gap-1.5">
                      <Briefcase size={13} /> Contoh Kasus Penerapan
                    </p>
                    <p className="text-[14px] text-ivory-100/90 leading-relaxed whitespace-pre-line">
                      {aiResult.caseExample}
                    </p>
                  </div>

                  {aiResult.relatedArticles.length > 0 && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-400 mb-2">
                        Pasal Terkait
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {aiResult.relatedArticles.map((rel) => (
                          <span key={rel} className="px-3 py-1 rounded-full bg-ivory-100 border border-navy-950/10 text-[12px] text-navy-800">
                            {rel}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {aiResult.sources.length > 0 && (
                    <div className="pt-5 border-t border-navy-950/[0.08]">
                      <p className="kicker text-gold-700 mb-3">Sumber Penelusuran ({aiResult.sources.length})</p>
                      <ul className="space-y-2">
                        {aiResult.sources.map((src) => (
                          <li key={src.url}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-navy-800 hover:text-gold-700"
                            >
                              <ExternalLink size={12} className="text-gold-600 shrink-0" />
                              <span>{src.title}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ) : selectedCurated ? (
              <div className="bg-white rounded-3xl border border-navy-950/[0.07] p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-gold-500/15 text-gold-700 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {t('spec.' + selectedCurated.category)}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      <ShieldCheck size={12} /> Terverifikasi Redaksi · {selectedCurated.status}
                    </span>
                  </div>
                  <CopyButton
                    variant="light"
                    label="Salin Pasal"
                    text={[
                      `${selectedCurated.pasal} | ${selectedCurated.lawName} (${selectedCurated.year})`,
                      `Topik: ${selectedCurated.topic}`,
                      '',
                      `Isi / Ketentuan Pasal:\n${selectedCurated.officialTextSummary}`,
                      '',
                      `Penjelasan:\n${selectedCurated.explanation}`,
                      '',
                      `Contoh Kasus:\n${selectedCurated.caseExample}`,
                      '',
                      `Sumber Resmi: ${selectedCurated.officialUrl}`,
                    ].join('\n')}
                  />
                </div>

                <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 leading-tight mb-1.5">
                  {selectedCurated.pasal}: {selectedCurated.topic}
                </h2>
                <p className="text-[14px] font-semibold text-gold-700 mb-6">
                  {selectedCurated.lawName} (Tahun {selectedCurated.year})
                </p>

                <div className="space-y-6">
                  <div className="rounded-2xl bg-ivory-50 border border-navy-950/[0.08] p-5 sm:p-6">
                    <p className="kicker text-gold-700 mb-2 flex items-center gap-1.5">
                      <BookOpen size={13} /> Isi / Ringkasan Resmi Pasal
                    </p>
                    <p className="text-[14.5px] text-navy-950 leading-relaxed">
                      {selectedCurated.officialTextSummary}
                    </p>
                  </div>

                  <div>
                    <p className="kicker text-navy-500 mb-2 flex items-center gap-1.5">
                      <Scale size={13} className="text-gold-600" /> Penjelasan Makna &amp; Penerapan
                    </p>
                    <p className="text-[14px] text-slate-700 leading-relaxed">
                      {selectedCurated.explanation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-navy-950 text-ivory-100 p-5 sm:p-6">
                    <p className="kicker text-gold-300 mb-2 flex items-center gap-1.5">
                      <Briefcase size={13} /> Contoh Kasus Penerapan
                    </p>
                    <p className="text-[14px] text-ivory-100/90 leading-relaxed">
                      {selectedCurated.caseExample}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-navy-950/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={selectedCurated.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-700 hover:text-navy-950"
                    >
                      Cek Naskah Resmi ({selectedCurated.officialUrl.replace(/^https?:\/\//, '')}) <ExternalLink size={12} />
                    </a>
                    <div className="flex flex-wrap gap-2">
                      {OFFICIAL_SOURCES.map((os) => (
                        <a
                          key={os.href}
                          href={os.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-slate-500 hover:text-navy-950 underline"
                        >
                          {os.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-dashed border-navy-950/15 p-12 text-center">
                <Sparkles size={32} className="mx-auto text-gold-500 mb-3" />
                <p className="text-navy-700 text-sm">
                  Pilih pasal dari daftar di sebelah kiri atau masukkan nomor pasal dan undang-undang di atas.
                </p>
              </div>
            )}

            <LegalDisclaimer variant="full" context="pasal" />

            <div className="flex justify-end">
              <FeedbackModal
                contextTitle={
                  aiResult
                    ? `${aiResult.pasal} ${aiResult.lawName}`
                    : selectedCurated
                    ? `${selectedCurated.pasal} ${selectedCurated.lawShort}`
                    : 'Cari Pasal UU'
                }
                contextType="pasal"
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default LegalArticleLookupPage;
