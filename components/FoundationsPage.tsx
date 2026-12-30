import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Scale,
  FileSignature,
  Briefcase,
  Gavel,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import LegalDisclaimer from './LegalDisclaimer';

interface FoundationsPageProps {
  onBack: () => void;
}

interface ModuleQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface LearningModule {
  id: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  keyPoints: string[];
  example: string;
  quiz: ModuleQuiz;
}

const MODULES: LearningModule[] = [
  {
    id: 'perdata',
    title: 'Hukum Perdata Dasar',
    icon: <Scale className="w-5 h-5" />,
    summary:
      'Hukum perdata mengatur hubungan hukum antar individu atau badan hukum mengenai hak, kewajiban, harta kekayaan, keluarga, dan warisan.',
    keyPoints: [
      'Bersifat privat: pihak yang merasa dirugikan berinisiatif mengajukan gugatan.',
      'Umumnya berujung pada ganti rugi, pemenuhan prestasi, atau pembatalan perjanjian.',
      'Mengacu pada KUHPerdata (BW) dan berbagai undang-undang sektoral terkait.',
    ],
    example:
      'Sengketa sewa-menyewa rumah, utang-piutang yang tidak dibayar (wanprestasi), atau pembagian harta warisan.',
    quiz: {
      question: 'Siapa yang biasanya berinisiatif mengajukan gugatan dalam perkara perdata?',
      options: [
        'Jaksa Penuntut Umum atas nama negara',
        'Pihak yang merasa hak perdatanya dirugikan (Penggugat)',
        'Hakim tanpa adanya permohonan',
      ],
      correctIndex: 1,
      explanation:
        'Dalam hukum perdata, gugatan bersifat inisiatif privat dari pihak yang merasa dirugikan (Penggugat).',
    },
  },
  {
    id: 'pidana',
    title: 'Hukum Pidana Dasar',
    icon: <Gavel className="w-5 h-5" />,
    summary:
      'Hukum pidana mengatur perbuatan yang dilarang negara karena mengganggu ketertiban umum dan mengancam sanksi pidana bagi pelakunya.',
    keyPoints: [
      'Mengutamakan kepentingan umum; penuntutan dilakukan oleh Jaksa Penuntut Umum.',
      'Berlaku asas legalitas: tidak ada perbuatan pidana tanpa aturan tertulis sebelumnya.',
      'Berlaku asas praduga tak bersalah hingga ada putusan pengadilan yang berkekuatan hukum tetap.',
    ],
    example:
      'Penipuan, penggelapan, pencurian, penganiayaan, serta tindak pidana siber tertentu.',
    quiz: {
      question: 'Apa makna dari asas praduga tak bersalah?',
      options: [
        'Seseorang langsung dianggap bersalah saat dilaporkan',
        'Seseorang dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap',
        'Pelaku tidak perlu menghadiri persidangan',
      ],
      correctIndex: 1,
      explanation:
        'Setiap orang wajib dianggap tidak bersalah hingga kesalahannya dibuktikan dan diputus secara sah oleh pengadilan.',
    },
  },
  {
    id: 'kontrak',
    title: 'Dasar Kontrak & Perjanjian',
    icon: <FileSignature className="w-5 h-5" />,
    summary:
      'Pasal 1320 KUHPerdata menetapkan 4 syarat sah perjanjian agar mengikat para pihak secara hukum.',
    keyPoints: [
      'Syarat subjektif: sepakat dan cakap hukum (pelanggarannya membuat perjanjian dapat dibatalkan).',
      'Syarat objektif: hal tertentu dan sebab yang halal (pelanggarannya membuat perjanjian batal demi hukum).',
      'Prinsip pacta sunt servanda: perjanjian yang sah berlaku seperti undang-undang bagi para pembuatnya.',
    ],
    example:
      'Perjanjian kerja sama usaha, kontrak jual beli barang, atau perjanjian kerahasiaan (NDA).',
    quiz: {
      question: 'Apa akibat hukum jika perjanjian melanggar syarat objektif (misalnya objeknya melanggar hukum)?',
      options: [
        'Tetap sah dan wajib dilaksanakan',
        'Batal demi hukum (dianggap tidak pernah ada)',
        'Hanya perlu ditandatangani ulang',
      ],
      correctIndex: 1,
      explanation:
        'Tidak terpenuhinya syarat objektif (hal tertentu atau sebab yang halal) mengakibatkan perjanjian batal demi hukum.',
    },
  },
  {
    id: 'ketenagakerjaan',
    title: 'Dasar Ketenagakerjaan',
    icon: <Briefcase className="w-5 h-5" />,
    summary:
      'Hubungan kerja lahir dari perjanjian kerja antara pengusaha dan pekerja yang memuat unsur pekerjaan, upah, dan perintah.',
    keyPoints: [
      'Dua jenis kontrak utama: PKWT (waktu tertentu/kontrak) dan PKWTT (waktu tidak tertentu/tetap).',
      'Pekerja berhak atas upah sesuai kesepakatan dan ketentuan upah minimum, istirahat, serta jaminan sosial.',
      'Jika terjadi PHK, penyelesaian wajib mengikuti mekanisme dialog bipartit, tripartit, hingga PHI bila perlu.',
    ],
    example:
      'Kontrak kerja karyawan toko selama 1 tahun (PKWT) dan perhitungan uang kompensasi saat kontrak berakhir.',
    quiz: {
      question: 'Tiga unsur utama yang menandai adanya hubungan kerja adalah...',
      options: [
        'Pekerjaan, upah, dan perintah',
        'Modal, saham, dan dividen',
        'Sewa tempat, listrik, dan keamanan',
      ],
      correctIndex: 0,
      explanation:
        'UU Ketenagakerjaan menegaskan hubungan kerja terdiri dari unsur pekerjaan, upah, dan perintah.',
    },
  },
];

const FoundationsPage: React.FC<FoundationsPageProps> = ({ onBack }) => {
  const [selectedId, setSelectedId] = useState(MODULES[0].id);
  const [pickedOptions, setPickedOptions] = useState<Record<string, number>>({});

  const mod = MODULES.find((m) => m.id === selectedId) || MODULES[0];
  const picked = pickedOptions[mod.id];
  const isAnswered = picked !== undefined;
  const isCorrect = picked === mod.quiz.correctIndex;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#071936] overflow-x-hidden">
      <div className="bg-[#071936] text-white pt-28 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-[#C9A15A] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A15A]/20 border border-[#C9A15A]/40 text-[#C9A15A] text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Jalur Belajar Hukum Dasar
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Belajar Hukum untuk Pemula
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Pelajari 4 fondasi utama hukum Indonesia secara ringkas lengkap dengan contoh nyata dan kuis pemahaman singkat di setiap modul.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULES.map((m, idx) => {
            const active = m.id === selectedId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-[#071936] text-white border-[#071936] shadow-sm'
                    : 'bg-white text-[#071936] border-slate-200 hover:border-[#C9A15A]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C9A15A]">
                    Modul {idx + 1}
                  </span>
                  <span className={active ? 'text-[#C9A15A]' : 'text-slate-400'}>
                    {m.icon}
                  </span>
                </div>
                <p className="font-bold text-sm">{m.title}</p>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#071936] mb-2">{mod.title}</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{mod.summary}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#C9A15A] mb-3">
              Poin Kunci
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {mod.keyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Contoh Nyata
            </p>
            <p className="text-sm text-[#071936]">{mod.example}</p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-bold text-[#071936] mb-3">Kuis Pemahaman Singkat</h3>
            <p className="text-sm font-medium text-slate-800 mb-3">{mod.quiz.question}</p>
            <div className="space-y-2.5">
              {mod.quiz.options.map((opt, idx) => {
                const chosen = picked === idx;
                let style = 'bg-white border-slate-200 text-slate-700 hover:border-[#C9A15A]';
                if (isAnswered) {
                  if (idx === mod.quiz.correctIndex) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (chosen) {
                    style = 'bg-red-50 border-red-400 text-red-900';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPickedOptions((prev) => ({ ...prev, [mod.id]: idx }))}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div
                className={`mt-4 p-4 rounded-xl border text-sm flex items-start gap-2.5 ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold mb-0.5">
                    {isCorrect ? 'Jawaban tepat.' : 'Belum tepat.'}
                  </p>
                  <p>{mod.quiz.explanation}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <LegalDisclaimer />
      </div>
    </div>
  );
};

export default FoundationsPage;
