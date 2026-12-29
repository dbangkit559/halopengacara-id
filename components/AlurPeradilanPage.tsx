import React from 'react';
import { ArrowLeft, Landmark, ArrowRight, Scale, Shield, Users, Building } from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface AlurPeradilanPageProps {
  onBack: () => void;
}

const COURTS = [
  {
    name: 'Peradilan Umum',
    icon: <Scale size={20} />,
    handles: 'Perkara pidana umum dan perdata umum (wanprestasi, PMH, sengketa tanah, utang piutang, perceraian non-Muslim).',
    first: 'Pengadilan Negeri (PN)',
    appeal: 'Pengadilan Tinggi (PT)',
  },
  {
    name: 'Peradilan Agama',
    icon: <Users size={20} />,
    handles: 'Perkara perdata khusus bagi warga beragama Islam: perkawinan, perceraian, hak asuh, harta bersama, waris, hibah, dan ekonomi syariah.',
    first: 'Pengadilan Agama (PA)',
    appeal: 'Pengadilan Tinggi Agama (PTA)',
  },
  {
    name: 'Peradilan Tata Usaha Negara (TUN)',
    icon: <Building size={20} />,
    handles: 'Sengketa antara masyarakat atau badan hukum terhadap Keputusan Pejabat/Badan Tata Usaha Negara (KTUN).',
    first: 'Pengadilan TUN (PTUN)',
    appeal: 'Pengadilan Tinggi TUN (PTTUN)',
  },
  {
    name: 'Peradilan Militer',
    icon: <Shield size={20} />,
    handles: 'Tindak pidana yang dilakukan oleh prajurit TNI atau pihak lain yang menurut undang-undang tunduk pada peradilan militer.',
    first: 'Pengadilan Militer (Dilmil)',
    appeal: 'Pengadilan Militer Tinggi (Dilmilti)',
  },
];

const STAGES = [
  {
    step: '1',
    title: 'Tingkat Pertama',
    desc: 'Pemeriksaan pokok perkara, pembuktian, saksi, hingga putusan pertama di PN / PA / PTUN / Dilmil.',
  },
  {
    step: '2',
    title: 'Banding (Upaya Hukum Biasa)',
    desc: 'Jika tidak puas dengan putusan tingkat pertama, salah satu pihak dapat mengajukan banding ke Pengadilan Tinggi (PT / PTA / PTTUN / Dilmilti).',
  },
  {
    step: '3',
    title: 'Kasasi (Mahkamah Agung)',
    desc: 'Pemeriksaan penerapan hukum di Mahkamah Agung (MA) untuk memastikan tidak ada salah penerapan hukum atau pelampauan wewenang.',
  },
  {
    step: '4',
    title: 'Peninjauan Kembali (PK)',
    desc: 'Upaya hukum luar biasa di Mahkamah Agung apabila ditemukan bukti baru (novum) atau kekhilafan hakim yang nyata.',
  },
];

const AlurPeradilanPage: React.FC<AlurPeradilanPageProps> = ({ onBack }) => {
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
            <Landmark size={13} /> Pasal 24 ayat (2) UUD 1945 &amp; UU No. 48 Tahun 2009
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4">
            Peta &amp; Alur Peradilan di Indonesia
          </h1>
          <p className="text-ivory-200/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            Kenali 4 lingkungan peradilan di bawah Mahkamah Agung beserta tahapan upaya hukum dari tingkat pertama hingga Peninjauan Kembali (PK).
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-12">
        {/* 4 Lingkungan Peradilan */}
        <section>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 mb-5">
            4 Lingkungan Peradilan di Bawah Mahkamah Agung
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COURTS.map((c) => (
              <div
                key={c.name}
                className="bg-white border border-navy-950/10 rounded-3xl p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-2xl bg-navy-950 text-gold-300 flex items-center justify-center mb-4">
                  {c.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-950 mb-2">
                  {c.name}
                </h3>
                <p className="text-sm text-navy-800/85 leading-relaxed mb-4">
                  {c.handles}
                </p>
                <div className="text-xs text-navy-700 bg-ivory-50 rounded-xl p-3 border border-navy-950/5 space-y-1">
                  <div><strong>Tingkat I:</strong> {c.first}</div>
                  <div><strong>Banding:</strong> {c.appeal}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Alur Upaya Hukum */}
        <section>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-950 mb-5">
            Alur Pemeriksaan &amp; Upaya Hukum
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STAGES.map((s, idx) => (
              <div
                key={s.step}
                className="relative bg-white border border-navy-950/10 rounded-2xl p-5 shadow-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-full bg-gold-500 text-navy-950 text-sm font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                  {idx < STAGES.length - 1 && (
                    <ArrowRight size={16} className="text-gold-600 hidden lg:block" />
                  )}
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-950 mb-1.5">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-navy-800/85 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <LegalDisclaimer variant="full" context="guides" />
      </main>
    </div>
  );
};

export default AlurPeradilanPage;
