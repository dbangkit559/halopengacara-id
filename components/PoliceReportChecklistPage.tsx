import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, CheckSquare, Square, RotateCcw, FileText, ArrowRight } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface PoliceReportChecklistPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const CHECKLIST_ITEMS = [
  { id: 'id', title: 'Kartu Identitas Asli (KTP / SIM / Paspor)', desc: 'Wajib dibawa pelapor untuk verifikasi data pada Surat Tanda Penerimaan Laporan (STPL).' },
  { id: 'kronologi', title: 'Uraian Kronologi Tertulis yang Runtut', desc: 'Catat kapan, di mana, siapa saja yang terlibat, serta bagaimana peristiwa terjadi.' },
  { id: 'bukti-transaksi', title: 'Bukti Transaksi / Kerugian', desc: 'Bukti transfer, mutasi rekening, kuitansi, nota, atau kontrak (bawa cetakan + file asli).' },
  { id: 'bukti-digital', title: 'Tangkapan Layar Chat / Akun / Nomor Pelaku', desc: 'Simpan tanpa diedit agar keaslian informasi tetap terjaga saat diperiksa penyidik.' },
  { id: 'saksi', title: 'Data & Kontak Saksi (jika ada)', desc: 'Nama lengkap dan nomor telepon pihak yang mengetahui atau menyaksikan kejadian.' },
  { id: 'medis', title: 'Surat Keterangan Medis / Foto Luka (jika ada kekerasan/kecelakaan)', desc: 'Minta surat pengantar visum et repertum dari kepolisian bila dibutuhkan untuk pembuktian.' },
];

const STAGES = [
  { step: '1. Pengaduan / Laporan (SPKT)', desc: 'Datangi Sentra Pelayanan Kepolisian Terpadu (Polsek/Polres/Polda). Minta dan simpan STPL (Surat Tanda Penerimaan Laporan) resmi.' },
  { step: '2. Penyelidikan', desc: 'Petugas memastikan apakah peristiwa yang dilaporkan mengandung unsur tindak pidana atau bukan.' },
  { step: '3. Penyidikan', desc: 'Jika cukup bukti awal, penyidik mengumpulkan alat bukti sah untuk membuat terang tindak pidana dan menetapkan tersangka.' },
  { step: '4. Hak Memantau Perkembangan (SP2HP)', desc: 'Pelapor berhak menerima Surat Pemberitahuan Perkembangan Hasil Penyidikan (SP2HP) secara berkala dari penyidik.' },
];

const PoliceReportChecklistPage: React.FC<PoliceReportChecklistPageProps> = ({ onBack, onNavigate }) => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const doneCount = Object.values(checked).filter(Boolean).length;
  const percent = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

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
            <ShieldCheck className="w-3.5 h-3.5" />
            Persiapan Laporan Polisi &amp; Hak Pelapor
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Checklist Bukti &amp; Tahapan Laporan Polisi
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pastikan bukti dan dokumen Anda sudah lengkap sebelum mendatangi SPKT agar proses pelaporan lebih cepat, runtut, dan terdokumentasi dengan baik.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#071936]">Checklist Kesiapan Bukti</h2>
              <p className="text-xs text-slate-500">
                {doneCount} dari {CHECKLIST_ITEMS.length} item siap ({percent}%)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#C9A15A] transition-all" style={{ width: `${percent}%` }} />
              </div>
              <button
                type="button"
                onClick={() => setChecked({})}
                className="text-xs font-semibold text-slate-500 hover:text-[#071936] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {CHECKLIST_ITEMS.map((item) => {
              const active = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`w-full text-left p-4 rounded-xl border flex items-start gap-3 transition-all ${
                    active ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50/60 border-slate-200 hover:border-[#C9A15A]'
                  }`}
                >
                  {active ? (
                    <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className={`text-sm font-semibold ${active ? 'text-emerald-950' : 'text-[#071936]'}`}>
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {onNavigate && (
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('ai-tools')}
                className="px-4 py-2.5 rounded-xl bg-[#071936] text-white text-sm font-semibold hover:bg-[#0B2D6B] inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#C9A15A]" />
                Susun Kronologi dengan AI
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bantuan-hukum')}
                className="px-4 py-2.5 rounded-xl border border-[#071936] text-[#071936] text-sm font-semibold hover:bg-[#071936] hover:text-white inline-flex items-center gap-2"
              >
                Cek Bantuan Hukum Gratis
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-[#071936]">Tahapan Umum Laporan Polisi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STAGES.map((st) => (
              <div key={st.step} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-sm font-bold text-[#071936] mb-1">{st.step}</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default PoliceReportChecklistPage;
