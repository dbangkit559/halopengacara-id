import React, { useMemo, useState } from 'react';
import { Clock, FileSignature, Printer, RotateCcw, Trash2, BookmarkCheck, History } from 'lucide-react';
import { openOfficialPdfReport } from '../utils/pdfReport';

interface HistoryItem {
  id: string;
  type: 'PKWT' | 'Lembur';
  summary: string;
  totalLabel: string;
  totalValue: string;
  savedAt: string;
}

const HISTORY_KEY = 'hp_calc_history';

function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(items: HistoryItem[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 10)));
  } catch {
    // ignore storage errors
  }
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

function parseNumberInput(raw: string): number {
  const cleaned = raw.replace(/[^\d]/g, '');
  return cleaned ? Number(cleaned) : 0;
}

const PkwtOvertimePanel: React.FC = () => {
  // --- PKWT State ---
  const [pkwtUpahRaw, setPkwtUpahRaw] = useState('5000000');
  const [pkwtBulan, setPkwtBulan] = useState(12);

  // --- Lembur State ---
  const [lemburUpahRaw, setLemburUpahRaw] = useState('5000000');
  const [lemburJam, setLemburJam] = useState(3);

  // --- Local History ---
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());

  const pkwtTotal = useMemo(() => {
    const upah = parseNumberInput(pkwtUpahRaw);
    if (pkwtBulan < 1 || upah <= 0) return 0;
    return (pkwtBulan / 12) * upah;
  }, [pkwtUpahRaw, pkwtBulan]);

  const lemburResult = useMemo(() => {
    const upah = parseNumberInput(lemburUpahRaw);
    const tarifPerJam = upah / 173;
    const jamPertama = lemburJam >= 1 ? 1.5 * tarifPerJam : 0;
    const jamBerikutnya = lemburJam > 1 ? (lemburJam - 1) * 2 * tarifPerJam : 0;
    return {
      tarifPerJam,
      jamPertama,
      jamBerikutnya,
      total: jamPertama + jamBerikutnya,
    };
  }, [lemburUpahRaw, lemburJam]);

  const addToHistory = (item: Omit<HistoryItem, 'id' | 'savedAt'>) => {
    const next: HistoryItem[] = [
      {
        ...item,
        id: `${Date.now()}`,
        savedAt: new Date().toLocaleString('id-ID', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...history,
    ].slice(0, 10);
    setHistory(next);
    saveHistory(next);
  };

  const clearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* === KALKULATOR KOMPENSASI PKWT === */}
        <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-300 flex items-center justify-center">
                <FileSignature size={20} />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-950">Kompensasi PKWT</h2>
                <p className="text-[11px] text-navy-700/70">Pasal 15 &amp; 16 PP No. 35 Tahun 2021</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setPkwtUpahRaw('5000000'); setPkwtBulan(12); }}
              className="text-xs text-navy-600 hover:text-navy-950 inline-flex items-center gap-1"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                Upah / Bulan (Rp)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={parseNumberInput(pkwtUpahRaw).toLocaleString('id-ID')}
                onChange={(e) => setPkwtUpahRaw(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                Masa Kerja (Bulan)
              </label>
              <input
                type="number"
                min={0}
                max={60}
                value={pkwtBulan}
                onChange={(e) => setPkwtBulan(Math.max(0, Math.min(60, Number(e.target.value) || 0)))}
                className="w-full px-4 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-navy-950 text-ivory-50 p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold-300 font-semibold mb-1">
              Estimasi Uang Kompensasi PKWT
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
              {formatRupiah(pkwtTotal)}
            </p>
            <p className="text-[11px] text-ivory-200/75">
              Rumus: ({pkwtBulan} / 12) × {formatRupiah(parseNumberInput(pkwtUpahRaw))}
              {pkwtBulan < 1 ? ' (minimal masa kerja 1 bulan berturut-turut)' : ''}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-auto">
            <button
              type="button"
              onClick={() =>
                addToHistory({
                  type: 'PKWT',
                  summary: `Upah ${formatRupiah(parseNumberInput(pkwtUpahRaw))} · ${pkwtBulan} bulan`,
                  totalLabel: 'Kompensasi PKWT',
                  totalValue: formatRupiah(pkwtTotal),
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ivory-100 border border-navy-950/15 text-navy-900 text-xs font-semibold hover:border-gold-500 transition-colors"
            >
              <BookmarkCheck size={13} /> Simpan ke Riwayat
            </button>
            <button
              type="button"
              onClick={() =>
                openOfficialPdfReport({
                  title: 'Laporan Estimasi Uang Kompensasi PKWT',
                  subtitle: 'Berdasarkan Pasal 15 & Pasal 16 PP No. 35 Tahun 2021',
                  totalLabel: 'Estimasi Uang Kompensasi',
                  totalValue: formatRupiah(pkwtTotal),
                  inputs: [
                    { label: 'Upah Sebulan (Pokok + Tunjangan Tetap)', value: formatRupiah(parseNumberInput(pkwtUpahRaw)) },
                    { label: 'Masa Kerja PKWT', value: `${pkwtBulan} bulan` },
                  ],
                  rows: [
                    {
                      label: 'Uang Kompensasi PKWT',
                      detail: `(${pkwtBulan} / 12) × ${formatRupiah(parseNumberInput(pkwtUpahRaw))}`,
                      value: formatRupiah(pkwtTotal),
                    },
                  ],
                  basis: 'PP No. 35 Tahun 2021 Pasal 15–16 (berlaku bagi pekerja PKWT dengan masa kerja paling sedikit 1 bulan terus-menerus).',
                  sourceUrl: 'https://www.halopengacara.id/kalkulator-hukum',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900 transition-colors"
            >
              <Printer size={13} /> Unduh PDF Resmi
            </button>
          </div>
        </section>

        {/* === KALKULATOR UPAH LEMBUR === */}
        <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-300 flex items-center justify-center">
                <Clock size={20} />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-950">Upah Lembur (Hari Kerja)</h2>
                <p className="text-[11px] text-navy-700/70">Pasal 31 &amp; 32 PP No. 35 Tahun 2021</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setLemburUpahRaw('5000000'); setLemburJam(3); }}
              className="text-xs text-navy-600 hover:text-navy-950 inline-flex items-center gap-1"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                Upah / Bulan (Rp)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={parseNumberInput(lemburUpahRaw).toLocaleString('id-ID')}
                onChange={(e) => setLemburUpahRaw(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1.5">
                Durasi Lembur (Jam)
              </label>
              <input
                type="number"
                min={0}
                max={12}
                value={lemburJam}
                onChange={(e) => setLemburJam(Math.max(0, Math.min(12, Number(e.target.value) || 0)))}
                className="w-full px-4 py-2.5 rounded-xl border border-navy-950/15 bg-ivory-50 text-navy-950 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-navy-950 text-ivory-50 p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold-300 font-semibold mb-1">
              Estimasi Upah Lembur
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
              {formatRupiah(lemburResult.total)}
            </p>
            <p className="text-[11px] text-ivory-200/75">
              Upah sejam (1/173): {formatRupiah(lemburResult.tarifPerJam)} · Jam ke-1: 1,5× · Jam berikutnya: 2×
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-auto">
            <button
              type="button"
              onClick={() =>
                addToHistory({
                  type: 'Lembur',
                  summary: `Upah ${formatRupiah(parseNumberInput(lemburUpahRaw))} · ${lemburJam} jam`,
                  totalLabel: 'Upah Lembur',
                  totalValue: formatRupiah(lemburResult.total),
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ivory-100 border border-navy-950/15 text-navy-900 text-xs font-semibold hover:border-gold-500 transition-colors"
            >
              <BookmarkCheck size={13} /> Simpan ke Riwayat
            </button>
            <button
              type="button"
              onClick={() =>
                openOfficialPdfReport({
                  title: 'Laporan Estimasi Upah Lembur (Hari Kerja)',
                  subtitle: 'Berdasarkan Pasal 31 & Pasal 32 PP No. 35 Tahun 2021',
                  totalLabel: 'Estimasi Total Upah Lembur',
                  totalValue: formatRupiah(lemburResult.total),
                  inputs: [
                    { label: 'Upah Sebulan', value: formatRupiah(parseNumberInput(lemburUpahRaw)) },
                    { label: 'Upah Sejam (1/173)', value: formatRupiah(lemburResult.tarifPerJam) },
                    { label: 'Durasi Lembur', value: `${lemburJam} jam` },
                  ],
                  rows: [
                    { label: 'Jam Lembur Pertama', detail: '1,5 × upah sejam', value: formatRupiah(lemburResult.jamPertama) },
                    { label: 'Jam Lembur Berikutnya', detail: `${Math.max(0, lemburJam - 1)} jam × 2 × upah sejam`, value: formatRupiah(lemburResult.jamBerikutnya) },
                  ],
                  basis: 'PP No. 35 Tahun 2021 Pasal 31–32 tentang Perhitungan Upah Kerja Lembur pada Hari Kerja.',
                  sourceUrl: 'https://www.halopengacara.id/kalkulator-hukum',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900 transition-colors"
            >
              <Printer size={13} /> Unduh PDF Resmi
            </button>
          </div>
        </section>
      </div>

      {/* === RIWAYAT SIMULASI LOKAL === */}
      <section className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-navy-950 font-serif text-lg sm:text-xl font-semibold">
            <History size={18} className="text-gold-600" /> Riwayat Simulasi Tersimpan (Perangkat Ini)
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-900"
            >
              <Trash2 size={13} /> Hapus Riwayat
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-xs sm:text-sm text-navy-700/70">
            Belum ada simulasi yang disimpan. Klik tombol <strong>Simpan ke Riwayat</strong> pada kalkulator PKWT atau Lembur untuk membandingkan hasil perhitungan.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-ivory-50 border border-navy-950/10 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-navy-950 text-gold-300 text-[10px] font-semibold uppercase tracking-wider mb-1">
                    {item.type}
                  </span>
                  <p className="text-xs text-navy-800 truncate">{item.summary}</p>
                  <p className="text-[10px] text-navy-600/70 mt-0.5">{item.savedAt}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-navy-950">{item.totalValue}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default PkwtOvertimePanel;
