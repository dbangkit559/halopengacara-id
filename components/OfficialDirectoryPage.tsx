import React, { useMemo, useState } from 'react';
import { ArrowLeft, Building2, ExternalLink, Search, Scale } from 'lucide-react';
import { DIRECTORY_CATEGORIES, OFFICIAL_DIRECTORY_ENTRIES } from '../constants/officialDirectory';
import LegalDisclaimer from './LegalDisclaimer';

interface OfficialDirectoryPageProps {
  onBack: () => void;
}

const OfficialDirectoryPage: React.FC<OfficialDirectoryPageProps> = ({ onBack }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_DIRECTORY_ENTRIES.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.whenToUse.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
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
            <Building2 size={13} /> Direktori Lembaga &amp; Kanal Resmi
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Direktori Lembaga Hukum &amp; Layanan Publik
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Kumpulan tautan resmi lembaga negara, layanan bantuan hukum, pengaduan masyarakat, serta portal peraturan dan putusan di Indonesia.
          </p>

          <div className="relative max-w-2xl">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory-200/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari lembaga atau kebutuhan (mis. OJK, BPN, DJKI, penipuan, JDIH)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-ivory-200/55 focus:outline-none focus:ring-2 focus:ring-gold-400/60 backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {['Semua', ...DIRECTORY_CATEGORIES].map((cat) => (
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

        {filtered.length === 0 ? (
          <div className="bg-white border border-navy-950/10 rounded-3xl p-10 text-center">
            <Scale size={28} className="mx-auto text-gold-600 mb-3" />
            <p className="font-serif text-lg font-semibold text-navy-950 mb-1">
              Lembaga tidak ditemukan
            </p>
            <p className="text-sm text-navy-700/75">
              Coba kata kunci lain atau pilih kategori Semua.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-navy-950/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <span className="inline-block w-fit px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[10px] font-semibold uppercase tracking-wider mb-3">
                  {item.category}
                </span>
                <h2 className="font-serif text-lg sm:text-xl font-semibold text-navy-950 mb-2 leading-snug">
                  {item.name}
                </h2>
                <p className="text-sm text-navy-800/85 leading-relaxed mb-3">
                  {item.description}
                </p>
                <p className="text-xs text-navy-700/80 bg-ivory-50 border border-navy-950/5 rounded-xl p-3 mb-4 leading-relaxed">
                  <strong className="text-navy-950">Kapan digunakan:</strong> {item.whenToUse}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950 hover:text-gold-700 underline underline-offset-4"
                >
                  Kunjungi {item.urlLabel} <ExternalLink size={12} />
                </a>
              </article>
            ))}
          </div>
        )}

        <LegalDisclaimer variant="full" context="guides" className="mt-10" />
      </main>
    </div>
  );
};

export default OfficialDirectoryPage;
