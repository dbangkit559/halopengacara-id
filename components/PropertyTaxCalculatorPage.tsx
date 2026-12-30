import React, { useMemo, useState } from 'react';
import { ArrowLeft, Home, Calculator, FileText, Info } from 'lucide-react';
import { openOfficialPdfReport } from '../utils/pdfReport';
import LegalDisclaimer from './LegalDisclaimer';

interface PropertyTaxCalculatorPageProps {
  onBack: () => void;
}

const formatRupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
    Math.max(0, Math.round(n))
  );

const PropertyTaxCalculatorPage: React.FC<PropertyTaxCalculatorPageProps> = ({ onBack }) => {
  const [price, setPrice] = useState<string>('500000000');
  const [npoptkp, setNpoptkp] = useState<string>('80000000');
  const [bphtbRate, setBphtbRate] = useState<string>('5');
  const [pphRate, setPphRate] = useState<string>('2.5');
  const [notaryFeePercent, setNotaryFeePercent] = useState<string>('1');

  const calc = useMemo(() => {
    const harga = Number(price.replace(/\D/g, '')) || 0;
    const bebas = Number(npoptkp.replace(/\D/g, '')) || 0;
    const rateBphtb = parseFloat(bphtbRate) || 5;
    const ratePph = parseFloat(pphRate) || 2.5;
    const rateNotaris = parseFloat(notaryFeePercent) || 0;

    const pphPenjual = harga * (ratePph / 100);
    const dasarBphtb = Math.max(0, harga - bebas);
    const bphtbPembeli = dasarBphtb * (rateBphtb / 100);
    const estimasiPpat = harga * (rateNotaris / 100);
    const totalPembeli = harga + bphtbPembeli + estimasiPpat;

    return { harga, bebas, pphPenjual, dasarBphtb, bphtbPembeli, estimasiPpat, totalPembeli };
  }, [price, npoptkp, bphtbRate, pphRate, notaryFeePercent]);

  const handlePdf = () => {
    openOfficialPdfReport({
      title: 'Estimasi Pajak & Biaya Transaksi Properti',
      subtitle: 'Simulasi edukatif PPh Final (penjual), BPHTB (pembeli), dan estimasi biaya PPAT/AJB',
      totalLabel: 'Estimasi Total Dana Pembeli',
      totalValue: formatRupiah(calc.totalPembeli),
      sections: [
        {
          heading: 'Data Simulasi',
          items: [
            `Nilai Transaksi / NJOP: ${formatRupiah(calc.harga)}`,
            `NPOPTKP (sesuai Perda daerah): ${formatRupiah(calc.bebas)}`,
            `Tarif PPh Final Penjual: ${pphRate}%`,
            `Tarif BPHTB Pembeli: ${bphtbRate}%`,
          ],
        },
        {
          heading: 'Hasil Perhitungan Estimasi',
          items: [
            `PPh Final (Kewajiban Penjual): ${formatRupiah(calc.pphPenjual)}`,
            `Dasar Pengenaan BPHTB: ${formatRupiah(calc.dasarBphtb)}`,
            `BPHTB (Kewajiban Pembeli): ${formatRupiah(calc.bphtbPembeli)}`,
            `Estimasi Biaya PPAT/AJB: ${formatRupiah(calc.estimasiPpat)}`,
            `Estimasi Total Dana Pembeli: ${formatRupiah(calc.totalPembeli)}`,
          ],
        },
      ],
      notes: [
        'Simulasi bersifat edukatif. Tarif BPHTB dan besaran NPOPTKP mengikuti Peraturan Daerah (Perda) kabupaten/kota masing-masing (maksimal 5% menurut UU HKPD).',
      ],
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
            <Home className="w-3.5 h-3.5" />
            Simulasi Pajak &amp; Biaya Properti
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Kalkulator PPh Final &amp; BPHTB Properti
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Hitung estimasi pajak penjual (PPh Final), pajak pembeli (BPHTB sesuai UU HKPD), dan biaya akta jual beli (PPAT/AJB) sebelum melakukan transaksi rumah atau tanah.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#071936] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#C9A15A]" />
              Input Nilai Transaksi
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Harga Transaksi / Nilai Pasar (Rp)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                NPOPTKP Daerah (Rp)
              </label>
              <input
                type="number"
                value={npoptkp}
                onChange={(e) => setNpoptkp(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Besarannya ditetapkan Perda masing-masing kabupaten/kota (minimal Rp80 juta untuk perolehan hak pertama menurut UU HKPD).
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  PPh Final (%)
                </label>
                <select
                  value={pphRate}
                  onChange={(e) => setPphRate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="2.5">2,5% (Umum)</option>
                  <option value="1">1% (RS/RSS)</option>
                  <option value="0">0% (Khusus)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  BPHTB (%)
                </label>
                <input
                  type="number"
                  step="0.5"
                  max="5"
                  min="0"
                  value={bphtbRate}
                  onChange={(e) => setBphtbRate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Est. PPAT (%)
                </label>
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  value={notaryFeePercent}
                  onChange={(e) => setNotaryFeePercent(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#071936] text-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#C9A15A]">Ringkasan Estimasi</h2>
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 flex justify-between items-center">
                <span className="text-sm text-slate-200">PPh Final (Penjual)</span>
                <span className="text-lg font-bold text-white">{formatRupiah(calc.pphPenjual)}</span>
              </div>
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 flex justify-between items-center">
                <span className="text-sm text-slate-200">BPHTB (Pembeli)</span>
                <span className="text-lg font-bold text-[#C9A15A]">{formatRupiah(calc.bphtbPembeli)}</span>
              </div>
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 flex justify-between items-center">
                <span className="text-sm text-slate-200">Estimasi Biaya PPAT/AJB</span>
                <span className="text-base font-semibold text-white">{formatRupiah(calc.estimasiPpat)}</span>
              </div>
              <div className="pt-3 border-t border-white/15 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-200">Est. Total Dana Pembeli</span>
                <span className="text-xl font-extrabold text-[#C9A15A]">{formatRupiah(calc.totalPembeli)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePdf}
              className="w-full py-3 rounded-xl bg-[#C9A15A] text-[#071936] font-bold text-sm hover:brightness-95 transition inline-flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Unduh Ringkasan PDF
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-3">
          <h3 className="font-bold text-[#071936] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#C9A15A]" />
            Dasar Hukum &amp; Catatan
          </h3>
          <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
            <li>PPh Final pengalihan hak atas tanah/bangunan adalah kewajiban <strong>penjual</strong> (PP No. 34 Tahun 2016: umumnya 2,5%).</li>
            <li>BPHTB adalah kewajiban <strong>pembeli</strong> (UU No. 1 Tahun 2022 tentang HKPD: tarif maksimal 5%, NPOPTKP ditetapkan Perda).</li>
            <li>Pastikan keabsahan sertifikat di ATR/BPN dan konfirmasi nilai final pajak melalui PPAT setempat sebelum tanda tangan AJB.</li>
          </ul>
        </div>

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default PropertyTaxCalculatorPage;
