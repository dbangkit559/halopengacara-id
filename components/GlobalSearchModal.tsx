import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  Library,
  FileSearch,
  ListChecks,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { Article } from '../types';
import { GLOSSARY_TERMS } from '../constants/glossary';
import { CURATED_LAW_ARTICLES } from '../constants/legalArticles';
import { LEGAL_GUIDES } from '../constants/legalGuides';
import { LEGAL_TEMPLATES } from '../constants/legalTemplates';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: string) => void;
}

const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  onSelectArticle,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        articles: articles.slice(0, 3),
        glossary: GLOSSARY_TERMS.slice(0, 3),
        pasal: CURATED_LAW_ARTICLES.slice(0, 2),
        guides: LEGAL_GUIDES.slice(0, 2),
        templates: LEGAL_TEMPLATES.slice(0, 2),
      };
    }
    return {
      articles: articles
        .filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.excerpt.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q)
        )
        .slice(0, 4),
      glossary: GLOSSARY_TERMS.filter(
        (g) =>
          g.term.toLowerCase().includes(q) ||
          g.definition.toLowerCase().includes(q) ||
          (g.legalBasis || '').toLowerCase().includes(q)
      ).slice(0, 5),
      pasal: CURATED_LAW_ARTICLES.filter(
        (p) =>
          p.pasal.toLowerCase().includes(q) ||
          p.lawName.toLowerCase().includes(q) ||
          p.lawShort.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q)
      ).slice(0, 4),
      guides: LEGAL_GUIDES.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q)
      ).slice(0, 3),
      templates: LEGAL_TEMPLATES.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.whenToUse.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [q, articles]);

  const totalCount =
    results.articles.length +
    results.glossary.length +
    results.pasal.length +
    results.guides.length +
    results.templates.length;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian global Halopengacara.id"
    >
      <div
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-3xl border border-navy-950/10 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-navy-950/[0.08]">
          <Search size={19} className="text-gold-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel, istilah (mis. mens rea), pasal UU, panduan, atau contoh surat..."
            className="flex-1 bg-transparent outline-none text-[14.5px] text-navy-950 placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-navy-950"
              aria-label="Hapus pencarian"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-ivory-100 text-[10px] font-semibold uppercase tracking-wider text-navy-600 hover:bg-navy-950 hover:text-white transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-5 space-y-5">
          {totalCount === 0 ? (
            <div className="py-14 text-center text-slate-500 text-sm">
              Tidak ditemukan hasil untuk <strong className="text-navy-950">&ldquo;{query}&rdquo;</strong>. Coba kata kunci lain seperti <em>PHK</em>, <em>wanprestasi</em>, <em>Pasal 1320</em>, atau <em>somasi</em>.
            </div>
          ) : (
            <>
              {results.articles.length > 0 && (
                <section>
                  <p className="kicker text-gold-700 mb-2 px-2 flex items-center gap-1.5">
                    <BookOpen size={12} /> Artikel Literasi
                  </p>
                  <div className="space-y-1">
                    {results.articles.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => {
                          onSelectArticle(art);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-navy-950 truncate">{art.title}</p>
                          <p className="text-[11.5px] text-slate-500 truncate">{art.category} · {art.readTime}</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.pasal.length > 0 && (
                <section>
                  <p className="kicker text-gold-700 mb-2 px-2 flex items-center gap-1.5">
                    <FileSearch size={12} /> Pasal Undang-Undang
                  </p>
                  <div className="space-y-1">
                    {results.pasal.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onNavigate('pasal');
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-navy-950 truncate">
                            {p.pasal}: {p.topic}
                          </p>
                          <p className="text-[11.5px] text-slate-500 truncate">{p.lawShort} ({p.year})</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.glossary.length > 0 && (
                <section>
                  <p className="kicker text-gold-700 mb-2 px-2 flex items-center gap-1.5">
                    <Library size={12} /> Pustaka Istilah
                  </p>
                  <div className="space-y-1">
                    {results.glossary.map((g) => (
                      <button
                        key={g.term}
                        type="button"
                        onClick={() => {
                          onNavigate('glossary');
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-navy-950 truncate">{g.term}</p>
                          <p className="text-[11.5px] text-slate-500 line-clamp-1">{g.definition}</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.guides.length > 0 && (
                <section>
                  <p className="kicker text-gold-700 mb-2 px-2 flex items-center gap-1.5">
                    <ListChecks size={12} /> Panduan Alur &amp; Checklist
                  </p>
                  <div className="space-y-1">
                    {results.guides.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          onNavigate('guides');
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-navy-950 truncate">{g.title}</p>
                          <p className="text-[11.5px] text-slate-500 truncate">{g.category}</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.templates.length > 0 && (
                <section>
                  <p className="kicker text-gold-700 mb-2 px-2 flex items-center gap-1.5">
                    <FileText size={12} /> Bedah Contoh Surat
                  </p>
                  <div className="space-y-1">
                    {results.templates.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          onNavigate('templates');
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-navy-950 truncate">{tpl.title}</p>
                          <p className="text-[11.5px] text-slate-500 truncate">{tpl.category}</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalSearchModal;
