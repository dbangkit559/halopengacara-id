import React, { useState } from 'react';
import { ArrowLeft, GitCompare, Sparkles, Loader2, FileText, Copy, Check } from 'lucide-react';
import { compareContractDrafts } from '../services/geminiService';
import Markdown from './Markdown';
import LegalDisclaimer from './LegalDisclaimer';

interface ContractComparePageProps {
  onBack: () => void;
}

const SAMPLE_A = `Pasal 4 - Pembayaran
Pihak Kedua wajib membayar penuh dalam waktu 30 hari setelah invoice diterima.
Pasal 5 - Pengakhiran
Salah satu pihak dapat mengakhiri perjanjian dengan pemberitahuan tertulis 30 hari sebelumnya.`;

const SAMPLE_B = `Pasal 4 - Pembayaran
Pihak Kedua wajib membayar penuh dalam waktu 7 hari setelah invoice diterima, dengan denda keterlambatan 2% per hari.
Pasal 5 - Pengakhiran
Pihak Pertama dapat mengakhiri perjanjian sewaktu-waktu secara sepihak tanpa ganti rugi.`;

const ContractComparePage: React.FC<ContractComparePageProps> = ({ onBack }) => {
  const [draftA, setDraftA] = useState('');
  const [draftB, setDraftB] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCompare = async () => {
    if (!draftA.trim() || !draftB.trim()) {
      setError('Mohon isi kedua draf kontrak (Versi Awal dan Versi Revisi) terlebih dahulu.');
      return;
    }
    setError('');
    setLoading(true);
    setResult('');
    try {
      const output = await compareContractDrafts(draftA, draftB, 'id');
      setResult(output);
    } catch (err: any) {
      setError(err?.message || 'Gagal membandingkan kontrak. Silakan coba beberapa saat lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(result).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#071936] overflow-x-hidden">
      <div className="bg-[#071936] text-white pt-28 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm text-[#C9A15A] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A15A]/20 border border-[#C9A15A]/40 text-[#C9A15A] text-xs font-semibold mb-4">
            <GitCompare className="w-3.5 h-3.5" />
            Analisis Perbandingan Klausul AI
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Pembanding Klausul Kontrak
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Bandingkan draf kontrak lama dan draf revisi untuk langsung menyoroti klausul yang berubah, ditambah, dihapus, serta potensi risiko hukum barunya.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#071936]">Tempel Dua Versi Draf</h2>
            <button
              type="button"
              onClick={() => {
                setDraftA(SAMPLE_A);
                setDraftB(SAMPLE_B);
                setError('');
              }}
              className="text-xs font-semibold text-[#0B2D6B] hover:text-[#C9A15A] inline-flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              Gunakan Contoh Draf
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Draf A (Versi Awal)
              </label>
              <textarea
                value={draftA}
                onChange={(e) => setDraftA(e.target.value)}
                rows={8}
                placeholder="Tempel teks klausul versi awal di sini..."
                className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A15A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Draf B (Versi Revisi)
              </label>
              <textarea
                value={draftB}
                onChange={(e) => setDraftB(e.target.value)}
                rows={8}
                placeholder="Tempel teks klausul versi revisi di sini..."
                className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A15A]"
              />
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={handleCompare}
            className="px-6 py-3 rounded-xl bg-[#071936] text-white font-semibold text-sm hover:bg-[#0B2D6B] disabled:opacity-50 inline-flex items-center gap-2 transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-[#C9A15A]" />}
            {loading ? 'Menganalisis Perubahan...' : 'Bandingkan Klausul Sekarang'}
          </button>
        </div>

        {result && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#071936]">Hasil Perbandingan Klausul</h3>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Tersalin' : 'Salin Hasil'}
              </button>
            </div>
            <div className="prose prose-sm sm:prose max-w-none text-slate-800">
              <Markdown content={result} />
            </div>
          </div>
        )}

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default ContractComparePage;
