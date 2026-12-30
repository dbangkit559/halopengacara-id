import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  ScrollText,
  ExternalLink,
  Users,
  CheckCircle2,
  CalendarDays,
  Scale,
} from 'lucide-react';
import {
  REGULASI_BRIEFS,
  REGULASI_CATEGORIES,
  RegulasiBrief,
  RegulasiStatus,
} from '../constants/regulasiBrief';
import { supabase } from '../services/supabase';
import BookmarkButton from './BookmarkButton';
import LegalDisclaimer from './LegalDisclaimer';

interface RegulasiBriefPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const STATUS_STYLE: Record<RegulasiStatus, string> = {
  Berlaku: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Masih Berlaku': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Sebagian Diubah': 'bg-amber-50 text-amber-800 border-amber-200',
  'Masa Transisi / Berlaku': 'bg-sky-50 text-sky-800 border-sky-200',
};

const RegulasiBriefPage: React.FC<RegulasiBriefPageProps> = ({ onBack, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [liveBriefs, setLiveBriefs] = useState<RegulasiBrief[]>([]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase
      .from('regulasi_briefs')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error || !Array.isArray(data) || !active) return;
        const mapped: RegulasiBrief[] = data.map((row: any) => ({
          id: String(row.id),
          title: String(row.title),
          number: String(row.number),
          category: (row.category || 'Bisnis & Korporasi') as RegulasiBrief['category'],
          status: (row.status || 'Masih Berlaku') as RegulasiStatus,
          enactedDate: String(row.enacted_date || '-'),
          effectiveDate: String(row.effective_date || '-'),
          summary: String(row.summary || ''),
          whoIsAffected: Array.isArray(row.who_is_affected) ? row.who_is_affected : [],
          keyPoints: Array.isArray(row.key_points) ? row.key_points : [],
          officialSourceUrl: String(row.official_source_url || 'https://peraturan.bpk.go.id/'),
          officialSourceLabel: String(row.official_source_label || 'JDIH BPK RI'),
        }));
        setLiveBriefs(mapped);
      });
    return () => {
      active = false;
    };
  }, []);

  const allBriefs = useMemo(() => {
    const seen = new Set(liveBriefs.map((b) => b.number.toLowerCase().trim()));
    return [
      ...liveBriefs,
      ...REGULASI_BRIEFS.filter((b) => !seen.has(b.number.toLowerCase().trim())),
    ];
  }, [liveBriefs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allBriefs.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyPoints.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, allBriefs]);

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
            <ScrollText size={13} /> Ringkasan Regulasi Halopengacara
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Intisari Peraturan Penting Indonesia
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Ringkasan singkat undang-undang dan peraturan pokok beserta status keberlakuan, pihak yang terdampak, poin kunci, dan tautan resmi JDIH BPK RI.
          </p>

          <div className="relative max-w-2xl">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory-200/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama peraturan atau nomor UU (mis. KUHP, PDP, ITE, Cipta Kerja, PP 35)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-ivory-200/55 focus:outline-none focus:ring-2 focus:ring-gold-400/60 backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <LegalDisclaimer context="pasal" className="mb-8" />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {REGULASI_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                  : 'bg-white text-navy-800 border-navy-950/15 hover:border-gold-500/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-navy-950/10 rounded-3xl p-10 text-center">
            <Scale size={28} className="mx-auto text-gold-600 mb-3" />
            <p className="font-serif text-lg font-semibold text-navy-950 mb-1">
              Regulasi tidak ditemukan
            </p>
            <p className="text-sm text-navy-700/75">
              Coba kata kunci lain atau pilih kategori Semua.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((reg) => (
              <article
                key={reg.id}
                className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-navy-950 text-gold-300 text-[11px] font-semibold">
                      {reg.number}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-ivory-100 text-navy-800 border border-navy-950/10 text-[11px] font-semibold">
                      {reg.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold ${STATUS_STYLE[reg.status]}`}>
                      {reg.status}
                    </span>
                  </div>
                  <BookmarkButton
                    id={`regulasi-${reg.id}`}
                    type="regulasi"
                    title={`${reg.number} - ${reg.title}`}
                    subtitle={reg.category}
                    url="/?halaman=regulasi"
                  />
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 leading-snug mb-2">
                  {reg.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-navy-800/85 leading-relaxed mb-5">
                  {reg.summary}
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-navy-700 mb-5 pb-4 border-b border-navy-950/10">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} className="text-gold-600" />
                    Diundangkan: <strong className="text-navy-950">{reg.enactedDate}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} className="text-gold-600" />
                    Berlaku: <strong className="text-navy-950">{reg.effectiveDate}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div className="bg-ivory-50 rounded-2xl p-4 border border-navy-950/5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 mb-2.5">
                      <CheckCircle2 size={14} className="text-gold-600" /> Poin Kunci
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-navy-800/90 leading-relaxed">
                      {reg.keyPoints.map((pt, i) => (
                        <li key={i}>• {pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-ivory-50 rounded-2xl p-4 border border-navy-950/5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 mb-2.5">
                      <Users size={14} className="text-gold-600" /> Siapa yang Terdampak
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-navy-800/90 leading-relaxed">
                      {reg.whoIsAffected.map((who, i) => (
                        <li key={i}>• {who}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={reg.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-gold-700 underline underline-offset-4"
                  >
                    Lihat Teks Resmi di {reg.officialSourceLabel} <ExternalLink size={12} />
                  </a>
                  {onNavigate && (
                    <button
                      onClick={() => onNavigate('pasal')}
                      className="text-xs font-semibold text-gold-700 hover:text-navy-950"
                    >
                      Telusuri pasal terkait →
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <LegalDisclaimer variant="full" context="pasal" className="mt-10" />
      </main>
    </div>
  );
};

export default RegulasiBriefPage;
