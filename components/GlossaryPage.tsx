import React, { useEffect, useMemo, useState } from 'react';
import { Search, BookOpen, Scale, ArrowLeft, Library, X, RotateCcw, ExternalLink } from 'lucide-react';
import { GLOSSARY_TERMS, GLOSSARY_SOURCES, GlossaryTerm } from '../constants/glossary';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../services/supabase';
import LegalDisclaimer from './LegalDisclaimer';

interface GlossaryPageProps {
  onBack: () => void;
  onExploreArticles?: (category: string) => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const getInitial = (term: string): string => {
  const first = term.trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(first) ? first : '#';
};

const GlossaryPage: React.FC<GlossaryPageProps> = ({ onBack, onExploreArticles }) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');
  const [letter, setLetter] = useState<string>('ALL');
  const [dynamicTerms, setDynamicTerms] = useState<GlossaryTerm[]>([]);

  // Ambil istilah tambahan harian dari Supabase (bila tabel sudah aktif)
  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('glossary_terms')
      .select('term, category, definition, example, legalBasis')
      .order('created_at', { ascending: false })
      .limit(1000)
      .then(({ data, error }) => {
        if (error || !Array.isArray(data)) return;
        setDynamicTerms(
          data
            .filter((r: any) => r?.term && r?.definition)
            .map((r: any) => ({
              term: String(r.term),
              category: r.category as Specialization,
              definition: String(r.definition),
              example: r.example ? String(r.example) : undefined,
              legalBasis: r.legalBasis ? String(r.legalBasis) : undefined,
            }))
        );
      })
      .catch(() => {});
  }, []);

  const allTerms = useMemo(() => {
    const seen = new Set(GLOSSARY_TERMS.map((g) => g.term.toLowerCase()));
    const merged = [...GLOSSARY_TERMS];
    for (const dt of dynamicTerms) {
      if (!seen.has(dt.term.toLowerCase())) {
        seen.add(dt.term.toLowerCase());
        merged.push(dt);
      }
    }
    return merged;
  }, [dynamicTerms]);

  const categories = useMemo(() => Object.values(Specialization), []);

  // Urutkan seluruh istilah berdasarkan abjad Bahasa Indonesia
  const sortedTerms = useMemo(
    () => [...allTerms].sort((a, b) => a.term.localeCompare(b.term, 'id', { sensitivity: 'base' })),
    [allTerms]
  );

  // Hitung istilah per huruf berdasarkan pencarian & kategori aktif (agar tombol abjad akurat)
  const letterCounts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const counts: Record<string, number> = {};
    for (const item of sortedTerms) {
      const matchCat = category === 'ALL' || item.category === category;
      const matchQ =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        (item.legalBasis || '').toLowerCase().includes(q);
      if (matchCat && matchQ) {
        const ch = getInitial(item.term);
        counts[ch] = (counts[ch] || 0) + 1;
      }
    }
    return counts;
  }, [sortedTerms, query, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedTerms.filter((item) => {
      const matchCat = category === 'ALL' || item.category === category;
      const matchLetter = letter === 'ALL' || getInitial(item.term) === letter;
      const matchQ =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        (item.legalBasis || '').toLowerCase().includes(q);
      return matchCat && matchLetter && matchQ;
    });
  }, [sortedTerms, query, category, letter]);

  // Kelompokkan per huruf awal agar mudah dijelajahi secara alfabetis
  const grouped = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const item of filtered) {
      const ch = getInitial(item.term);
      if (!map.has(ch)) map.set(ch, []);
      map.get(ch)!.push(item);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const hasActiveFilter = query.trim() !== '' || category !== 'ALL' || letter !== 'ALL';

  const resetFilters = () => {
    setQuery('');
    setCategory('ALL');
    setLetter('ALL');
  };

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Page header */}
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
            <Library size={13} /> {t('nav.literasi')}
          </div>
          <h1 className="serif-display text-3xl sm:text-4xl md:text-5xl text-ivory-50 mb-4 leading-[1.1]">{t('glossary.title')}</h1>
          <p className="text-ivory-200/70 text-base sm:text-lg max-w-2xl leading-relaxed">{t('glossary.subtitle')}</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <LegalDisclaimer context="glossary" className="mb-6" />

        {/* Search + filter kategori & abjad */}
        <div className="bg-white rounded-2xl border border-navy-950/[0.07] p-4 sm:p-6 mb-6 space-y-4">
          {/* Pencarian */}
          <div className="flex items-center gap-3 px-2 sm:px-3 pb-3 border-b border-navy-950/[0.07]">
            <Search size={18} className="text-navy-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('glossary.searchPlaceholder')}
              className="w-full py-2 bg-transparent outline-none text-navy-950 text-sm placeholder:text-navy-400/70"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-navy-400 hover:text-navy-900 p-1" aria-label="Hapus pencarian">
                <X size={15} />
              </button>
            )}
          </div>

          {/* Filter Kategori Hukum */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-400 mb-2.5 px-1">
              Kategori Hukum
            </p>
            <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1 -mx-1 px-1">
              <button
                onClick={() => setCategory('ALL')}
                className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
                  category === 'ALL'
                    ? 'bg-navy-950 text-ivory-50 border-navy-950'
                    : 'bg-transparent text-navy-600 border-navy-950/10 hover:border-gold-500'
                }`}
              >
                {t('glossary.all')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
                    category === cat
                      ? 'bg-navy-950 text-ivory-50 border-navy-950'
                      : 'bg-transparent text-navy-600 border-navy-950/10 hover:border-gold-500'
                  }`}
                >
                  {t('spec.' + cat)}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Abjad A-Z */}
          <div className="pt-3 border-t border-navy-950/[0.06]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-400 mb-2.5 px-1">
              Indeks Abjad (A–Z)
            </p>
            <div className="flex flex-wrap items-center gap-1.5 px-1">
              <button
                onClick={() => setLetter('ALL')}
                className={`px-3 h-8 rounded-lg text-[10px] font-semibold uppercase tracking-[0.14em] transition-all border ${
                  letter === 'ALL'
                    ? 'bg-gold-500 text-navy-950 border-gold-500'
                    : 'bg-ivory-50 text-navy-700 border-navy-950/10 hover:border-gold-500'
                }`}
              >
                Semua
              </button>
              {ALPHABET.map((ch) => {
                const count = letterCounts[ch] || 0;
                const active = letter === ch;
                const disabled = count === 0 && !active;
                return (
                  <button
                    key={ch}
                    type="button"
                    disabled={disabled}
                    onClick={() => setLetter(active ? 'ALL' : ch)}
                    title={count > 0 ? `${count} istilah berawalan ${ch}` : `Belum ada istilah berawalan ${ch}`}
                    className={`w-8 h-8 rounded-lg text-[11px] font-semibold transition-all border ${
                      active
                        ? 'bg-gold-500 text-navy-950 border-gold-500'
                        : disabled
                        ? 'bg-transparent text-slate-300 border-navy-950/[0.04] cursor-not-allowed'
                        : 'bg-ivory-50 text-navy-800 border-navy-950/10 hover:border-gold-500 hover:text-gold-700'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Status jumlah & reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-[10px] font-semibold text-navy-500 uppercase tracking-[0.2em]">
            {t('glossary.showing')} <span className="text-navy-950">{filtered.length}</span> / {allTerms.length} istilah
            {letter !== 'ALL' && <span> · Huruf <span className="text-navy-950">{letter}</span></span>}
            {category !== 'ALL' && <span> · <span className="text-navy-950">{t('spec.' + category)}</span></span>}
          </p>
          {hasActiveFilter && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-700 hover:text-navy-950 transition-colors"
            >
              <RotateCcw size={12} /> Reset filter
            </button>
          )}
        </div>

        {grouped.length > 0 ? (
          <div className="space-y-10">
            {grouped.map(([groupLetter, items]) => (
              <section key={groupLetter} id={`glossary-${groupLetter}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-9 h-9 rounded-xl bg-navy-950 text-gold-400 font-display font-bold text-lg flex items-center justify-center shrink-0">
                    {groupLetter}
                  </span>
                  <div className="h-px flex-1 bg-navy-950/[0.08]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-400">
                    {items.length} istilah
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {items.map((item: GlossaryTerm) => (
                    <article
                      key={item.term}
                      className="bg-white rounded-2xl border border-navy-950/[0.07] p-6 sm:p-7 flex flex-col gap-3 transition-all duration-500 hover:border-gold-500/50 hover:shadow-premium"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-display font-bold text-lg sm:text-xl text-navy-950 leading-snug">{item.term}</h2>
                        <span className="shrink-0 px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-700 text-[9px] font-semibold uppercase tracking-[0.16em]">
                          {t('spec.' + item.category)}
                        </span>
                      </div>
                      <p className="text-[14px] text-navy-700 leading-relaxed font-normal">{item.definition}</p>
                      {item.example && (
                        <p className="text-[13px] text-navy-600 leading-relaxed italic font-normal border-l-2 border-gold-500 pl-3">
                          {item.example}
                        </p>
                      )}
                      {item.legalBasis && (
                        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                          <Scale size={11} className="text-gold-600 shrink-0" />
                          <span>Rujukan: {item.legalBasis}</span>
                        </p>
                      )}
                      {onExploreArticles && (
                        <button
                          onClick={() => onExploreArticles(item.category)}
                          className="mt-auto pt-1 self-start inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700 hover:text-navy-950 transition-colors"
                        >
                          <BookOpen size={12} /> {t('glossary.related')}
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-navy-950/15">
            <Scale size={36} className="mx-auto text-navy-950/15 mb-4" strokeWidth={1.2} />
            <p className="text-navy-500 text-sm font-normal mb-4">{t('glossary.empty')}</p>
            {hasActiveFilter && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-navy-950/15 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-800 hover:border-gold-500 transition-colors"
              >
                <RotateCcw size={12} /> Reset filter
              </button>
            )}
          </div>
        )}

        {/* Daftar Sumber Pustaka Istilah (bagian paling bawah) */}
        <section className="mt-14 rounded-2xl border border-navy-950/[0.08] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 kicker text-gold-700 mb-2">
            <Scale size={13} /> Daftar Sumber
          </div>
          <p className="text-[13px] text-slate-600 leading-relaxed mb-5">
            Istilah-istilah dalam Pustaka Istilah disusun untuk tujuan edukasi hukum dengan merujuk pada peraturan perundang-undangan Indonesia, portal resmi lembaga negara, serta literatur dan kamus hukum berikut:
          </p>
          <ol className="space-y-3">
            {GLOSSARY_SOURCES.map((src, idx) => (
              <li key={src.title} className="flex items-start gap-3">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center text-[11px] font-semibold shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-medium text-navy-950 leading-snug">{src.title}</p>
                  <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">{src.note}</p>
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 hover:text-navy-950 mt-1 transition-colors"
                    >
                      {src.url.replace(/^https?:\/\//, '')} <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
};

export default GlossaryPage;
