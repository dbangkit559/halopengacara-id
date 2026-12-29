import React, { useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Languages,
  ListOrdered,
  Loader2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { simplifyLegalText, buildCaseChronology, describeAIError } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';
import { openOfficialPdfReport } from '../utils/pdfReport';
import Markdown from './Markdown';
import CopyButton from './CopyButton';
import LegalDisclaimer from './LegalDisclaimer';

interface AIToolsPageProps {
  onBack: () => void;
}

type ToolTab = 'simplify' | 'chronology';

const AIToolsPage: React.FC<AIToolsPageProps> = ({ onBack }) => {
  const { language } = useLanguage();
  const [tab, setTab] = useState<ToolTab>('simplify');

  const [simplifyInput, setSimplifyInput] = useState('');
  const [simplifyResult, setSimplifyResult] = useState('');
  const [simplifyLoading, setSimplifyLoading] = useState(false);
  const [simplifyError, setSimplifyError] = useState('');

  const [chronoInput, setChronoInput] = useState('');
  const [chronoResult, setChronoResult] = useState('');
  const [chronoLoading, setChronoLoading] = useState(false);
  const [chronoError, setChronoError] = useState('');

  const handleSimplify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simplifyInput.trim()) return;
    setSimplifyError('');
    setSimplifyLoading(true);
    try {
      const out = await simplifyLegalText(simplifyInput.trim(), language);
      setSimplifyResult(out);
    } catch (err) {
      setSimplifyError(describeAIError(err, language));
    } finally {
      setSimplifyLoading(false);
    }
  };

  const handleChronology = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chronoInput.trim()) return;
    setChronoError('');
    setChronoLoading(true);
    try {
      const out = await buildCaseChronology(chronoInput.trim(), language);
      setChronoResult(out);
    } catch (err) {
      setChronoError(describeAIError(err, language));
    } finally {
      setChronoLoading(false);
    }
  };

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
            <Sparkles size={13} /> Alat AI Praktis
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Penyederhana Hukum &amp; Penyusun Kronologi
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Ubah bahasa hukum yang rumit menjadi penjelasan sederhana, atau rapikan cerita bebas Anda menjadi kronologi perkara yang runtut.
          </p>

          <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-white/10 border border-white/15 gap-1">
            <button
              type="button"
              onClick={() => setTab('simplify')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                tab === 'simplify'
                  ? 'bg-gold-500 text-navy-950 shadow-md'
                  : 'text-ivory-100/80 hover:text-white'
              }`}
            >
              <Languages size={15} /> Penyederhana Bahasa
            </button>
            <button
              type="button"
              onClick={() => setTab('chronology')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                tab === 'chronology'
                  ? 'bg-gold-500 text-navy-950 shadow-md'
                  : 'text-ivory-100/80 hover:text-white'
              }`}
            >
              <ListOrdered size={15} /> Penyusun Kronologi
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <LegalDisclaimer context="ai" className="mb-8" />

        {tab === 'simplify' ? (
          <div className="space-y-6">
            <form onSubmit={handleSimplify} className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
                  Tempel Teks Hukum / Klausul Kontrak
                </h2>
                {simplifyInput && (
                  <button
                    type="button"
                    onClick={() => { setSimplifyInput(''); setSimplifyResult(''); setSimplifyError(''); }}
                    className="inline-flex items-center gap-1 text-xs text-navy-600 hover:text-navy-950"
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                )}
              </div>
              <textarea
                rows={6}
                value={simplifyInput}
                onChange={(e) => setSimplifyInput(e.target.value)}
                placeholder="Tempelkan paragraf pasal UU, isi surat somasi, atau klausul kontrak yang ingin Anda pahami dengan bahasa sederhana... (jangan cantumkan NIK/data pribadi rahasia)"
                className="w-full p-4 rounded-2xl bg-ivory-50 border border-navy-950/15 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50 resize-y"
                required
              />
              {simplifyError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{simplifyError}</p>
              )}
              <button
                type="submit"
                disabled={simplifyLoading || !simplifyInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-950 text-white text-sm font-semibold hover:bg-navy-900 transition-colors disabled:opacity-60"
              >
                {simplifyLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {simplifyLoading ? 'Menyederhanakan...' : 'Sederhanakan Sekarang'}
              </button>
            </form>

            {simplifyResult && (
              <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-navy-950/10">
                  <h3 className="font-serif text-xl font-semibold text-navy-950">Hasil Penyederhanaan</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openOfficialPdfReport({
                          title: 'Ringkasan Penyederhanaan Bahasa Hukum',
                          subtitle: 'Diterjemahkan ke bahasa awam oleh Asisten Halopengacara',
                          totalLabel: 'Status Dokumen',
                          totalValue: 'Edukasi Awal',
                          sections: [{ heading: 'Penjelasan Sederhana', body: simplifyResult }],
                          sourceUrl: 'https://www.halopengacara.id/ai-tools',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy-950/15 bg-white text-navy-900 hover:border-gold-500 text-xs font-semibold transition-colors"
                    >
                      <Printer size={13} /> Unduh PDF Resmi
                    </button>
                    <CopyButton variant="light" label="Salin Hasil" text={simplifyResult} />
                  </div>
                </div>
                <div className="text-sm sm:text-[15px] text-navy-900 leading-relaxed">
                  <Markdown content={simplifyResult} />
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <form onSubmit={handleChronology} className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
                  Ceritakan Kejadian Secara Bebas
                </h2>
                {chronoInput && (
                  <button
                    type="button"
                    onClick={() => { setChronoInput(''); setChronoResult(''); setChronoError(''); }}
                    className="inline-flex items-center gap-1 text-xs text-navy-600 hover:text-navy-950"
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                )}
              </div>
              <textarea
                rows={6}
                value={chronoInput}
                onChange={(e) => setChronoInput(e.target.value)}
                placeholder="Ceritakan kronologi masalah Anda (siapa saja yang terlibat, kapan kejadiannya, apa yang terjadi, dan bukti apa yang Anda punya). Jangan cantumkan NIK atau nomor rekening..."
                className="w-full p-4 rounded-2xl bg-ivory-50 border border-navy-950/15 text-navy-950 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/50 resize-y"
                required
              />
              {chronoError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{chronoError}</p>
              )}
              <button
                type="submit"
                disabled={chronoLoading || !chronoInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-950 text-white text-sm font-semibold hover:bg-navy-900 transition-colors disabled:opacity-60"
              >
                {chronoLoading ? <Loader2 size={16} className="animate-spin" /> : <ListOrdered size={16} />}
                {chronoLoading ? 'Menyusun kronologi...' : 'Susun Kronologi Rapi'}
              </button>
            </form>

            {chronoResult && (
              <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-navy-950/10">
                  <h3 className="font-serif text-xl font-semibold text-navy-950">Draf Kronologi Perkara</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openOfficialPdfReport({
                          title: 'Draf Kronologi Perkara',
                          subtitle: 'Disusun secara runtut oleh Asisten Halopengacara sebagai catatan awal',
                          totalLabel: 'Jenis Dokumen',
                          totalValue: 'Catatan Awal',
                          sections: [{ heading: 'Kronologi & Poin Perkara', body: chronoResult }],
                          sourceUrl: 'https://www.halopengacara.id/ai-tools',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy-950/15 bg-white text-navy-900 hover:border-gold-500 text-xs font-semibold transition-colors"
                    >
                      <Printer size={13} /> Unduh PDF Resmi
                    </button>
                    <CopyButton variant="light" label="Salin Kronologi" text={chronoResult} />
                  </div>
                </div>
                <div className="text-sm sm:text-[15px] text-navy-900 leading-relaxed">
                  <Markdown content={chronoResult} />
                </div>
              </section>
            )}
          </div>
        )}

        <LegalDisclaimer variant="full" context="ai" className="mt-10" />
      </main>
    </div>
  );
};

export default AIToolsPage;
