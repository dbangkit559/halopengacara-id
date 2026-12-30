import React, { useMemo, useState } from 'react';
import { ArrowLeft, ShieldCheck, CheckCircle2, AlertCircle, ExternalLink, FileText, RotateCcw } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface LegalAidCheckerPageProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const LegalAidCheckerPage: React.FC<LegalAidCheckerPageProps> = ({ onBack, onNavigate }) => {
  const [isCitizen, setIsCitizen] = useState<boolean | null>(null);
  const [caseType, setCaseType] = useState<'pidana' | 'perdata' | 'tun' | 'keluarga' | ''>('');
  const [hasSktm, setHasSktm] = useState<'ya' | 'belum' | 'tidak' | ''>('');
  const [lowIncome, setLowIncome] = useState<boolean | null>(null);

  const isComplete = isCitizen !== null && caseType !== '' && hasSktm !== '' && lowIncome !== null;

  const assessment = useMemo(() => {
    if (!isComplete) return null;
    if (!isCitizen) {
      return {
        status: 'limited' as const,
        title: 'Bantuan Hukum Negara Diprioritaskan untuk WNI',
        desc: 'Program bantuan hukum gratis berdasarkan UU No. 16 Tahun 2011 ditujukan bagi warga negara atau kelompok orang miskin di Indonesia. Anda tetap dapat menghubungi kedutaan/konsulat atau advokat berlisensi.',
        steps: [
          'Hubungi perwakilan negara (kedutaan/konsulat) terkait bila Anda WNA.',
          'Gunakan Direktori Resmi untuk mencari kanal pengaduan yang sesuai.',
        ],
      };
    }
    if (hasSktm === 'ya' || lowIncome) {
      return {
        status: 'eligible' as const,
        title: 'Berpeluang Besar Memenuhi Syarat Bantuan Hukum Gratis',
        desc: 'Berdasarkan UU No. 16 Tahun 2011 tentang Bantuan Hukum, Anda berhak mengajukan permohonan bantuan hukum secara cuma-cuma melalui Organisasi Bantuan Hukum (OBH/LBH) terakreditasi atau Posbakum di pengadilan.',
        steps: [
          'Siapkan KTP dan/atau Kartu Keluarga.',
          hasSktm === 'ya'
            ? 'Bawa Surat Keterangan Tidak Mampu (SKTM) asli yang sudah Anda miliki.'
            : 'Urus Surat Keterangan Tidak Mampu (SKTM) di kelurahan/desa setempat, atau bawa dokumen bukti kondisi sosial (KKS/PKH/KIS bila ada).',
          'Susun kronologi singkat perkara dan kumpulkan fotokopi bukti pendukung.',
          'Datangi Posbakum Pengadilan Negeri/Agama setempat atau OBH/LBH terakreditasi BPHN.',
        ],
      };
    }
    return {
      status: 'partial' as const,
      title: 'Pertimbangkan Konsultasi Awal atau Mekanisme Mediasi',
      desc: 'Program bantuan hukum gratis negara umumnya mensyaratkan kriteria tidak mampu secara ekonomi. Namun, Anda tetap bisa memanfaatkan layanan informasi gratis di Posbakum atau lembaga pengaduan sektoral (Disnaker, OJK, BPSK, Ombudsman).',
      steps: [
        'Cek apakah masalah Anda dapat diadukan gratis melalui lembaga sektoral di Direktori Resmi.',
        'Gunakan Penyusun Kronologi AI dan Kalkulator Hukum sebelum berkonsultasi dengan advokat berlisensi.',
      ],
    };
  }, [isComplete, isCitizen, hasSktm, lowIncome]);

  const reset = () => {
    setIsCitizen(null);
    setCaseType('');
    setHasSktm('');
    setLowIncome(null);
  };

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950">
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-6">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory-200/75 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft size={14} /> Kembali ke Beranda
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/30 text-gold-300 text-[11px] font-semibold uppercase tracking-[0.18em] mb-5">
            <ShieldCheck size={13} /> UU No. 16 Tahun 2011 tentang Bantuan Hukum
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Cek Kelayakan Bantuan Hukum Gratis
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Jawab 4 pertanyaan singkat untuk mengetahui gambaran awal peluang mengakses bantuan hukum cuma-cuma melalui Posbakum atau OBH/LBH terakreditasi.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-6">
        <div className="bg-white border border-navy-950/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-7">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950">
              Pertanyaan Diagnostik Singkat
            </h2>
            <button onClick={reset} className="inline-flex items-center gap-1 text-xs text-navy-600 hover:text-navy-950 font-semibold">
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          {/* Q1 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-3">1. Apakah Anda Warga Negara Indonesia (WNI)?</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsCitizen(true)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  isCitizen === true ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                }`}
              >
                Ya, WNI
              </button>
              <button
                type="button"
                onClick={() => setIsCitizen(false)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  isCitizen === false ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                }`}
              >
                Bukan WNI
              </button>
            </div>
          </div>

          {/* Q2 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-3">2. Jenis perkara apa yang sedang dihadapi?</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'pidana', label: 'Pidana' },
                { id: 'perdata', label: 'Perdata' },
                { id: 'keluarga', label: 'Keluarga / Waris' },
                { id: 'tun', label: 'TUN / Publik' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCaseType(opt.id as any)}
                  className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                    caseType === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-3">3. Apakah Anda merasa tidak mampu membayar jasa advokat?</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLowIncome(true)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  lowIncome === true ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                }`}
              >
                Ya, tidak mampu
              </button>
              <button
                type="button"
                onClick={() => setLowIncome(false)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  lowIncome === false ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                }`}
              >
                Tidak / Mampu
              </button>
            </div>
          </div>

          {/* Q4 */}
          <div>
            <p className="text-sm font-semibold text-navy-950 mb-3">4. Apakah Anda memiliki SKTM (Surat Keterangan Tidak Mampu)?</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'ya', label: 'Ya, sudah punya' },
                { id: 'belum', label: 'Belum, tapi bisa urus' },
                { id: 'tidak', label: 'Tidak memiliki' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setHasSktm(opt.id as any)}
                  className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                    hasSktm === opt.id ? 'bg-navy-950 text-white border-navy-950' : 'bg-ivory-50 text-navy-800 border-navy-950/15 hover:border-gold-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        {assessment && (
          <section
            className={`rounded-3xl p-6 sm:p-8 border-2 shadow-md ${
              assessment.status === 'eligible'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-3 mb-4">
              {assessment.status === 'eligible' ? (
                <CheckCircle2 size={24} className="text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={24} className="text-amber-700 shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold">{assessment.title}</h3>
                <p className="text-sm mt-1.5 leading-relaxed opacity-90">{assessment.desc}</p>
              </div>
            </div>

            <div className="bg-white/80 rounded-2xl p-5 border border-black/5 mb-5">
              <p className="text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <FileText size={14} /> Langkah &amp; Dokumen yang Disarankan
              </p>
              <ul className="space-y-2 text-sm">
                {assessment.steps.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.bphn.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900"
              >
                Cek OBH/LBH di BPHN <ExternalLink size={12} />
              </a>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('direktori-resmi')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-navy-950/15 text-navy-900 text-xs font-semibold hover:border-gold-500"
                >
                  Buka Direktori Resmi
                </button>
              )}
            </div>
          </section>
        )}

        <LegalDisclaimer variant="full" context="guides" />
      </main>
    </div>
  );
};

export default LegalAidCheckerPage;
