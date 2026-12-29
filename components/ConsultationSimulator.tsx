import React, { useState } from 'react';
import {
    Calculator, ArrowRight, ArrowLeft, CheckCircle, AlertCircle,
    Scale, Clock, DollarSign, FileText, Briefcase, Zap, Sparkles, UserCheck,
    ShieldAlert, Activity, ChevronRight, LayoutList, MessageSquareText, Loader2, RefreshCw,
    ClipboardCheck
} from 'lucide-react';
import { Specialization } from '../types';
import { getLegalSimulation } from '../services/geminiService';
import Markdown from './Markdown';
import CopyButton from './CopyButton';
import { openOfficialPdfReport } from '../utils/pdfReport';
import { Printer } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LegalDisclaimer from './LegalDisclaimer';

interface SimulatorProps {
    onBack: () => void;
    onFindLawyer: (specialization: string) => void;
}

const CATEGORIES = [
    { id: Specialization.FAMILY, icon: <UserCheck size={28} />, color: 'blue' },
    { id: Specialization.CRIMINAL, icon: <Scale size={28} />, color: 'red' },
    { id: Specialization.PROPERTY, icon: <Briefcase size={28} />, color: 'gold' },
    { id: Specialization.CORPORATE, icon: <FileText size={28} />, color: 'navy' },
];

const ConsultationSimulator: React.FC<SimulatorProps> = ({ onBack, onFindLawyer }) => {
    const { t, language } = useLanguage();
    const [step, setStep] = useState(1);
    const [category, setCategory] = useState<string>('');
    const [description, setDescription] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [simulationResult, setSimulationResult] = useState<any>(null);

    const handleStartAnalysis = async () => {
        if (!description.trim() || !category) return;

        setIsAnalyzing(true);
        try {
            const result = await getLegalSimulation(category, description, {});
            setSimulationResult(result);
            setStep(3);
        } catch (err) {
            console.error(err);
            alert(language === 'id' ? "Maaf, terjadi gangguan pada AI Engine. Silakan coba lagi." : language === 'zh' ? "抱歉，AI 引擎出现故障。请再试一次。" : "Sorry, the AI Engine is experiencing issues. Please try again.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const resetSimulator = () => {
        setStep(1);
        setCategory('');
        setDescription('');
        setSimulationResult(null);
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-24 font-sans selection:bg-gold-500/30">
            <div className="max-w-5xl mx-auto px-6">
                <div className="bg-white rounded-3xl sm:rounded-[3rem] shadow-3xl overflow-hidden border border-slate-100 flex flex-col min-h-[600px]">

                    {/* Header Section */}
                    <div className="bg-navy-950 px-6 py-8 sm:px-10 sm:py-10 text-ivory-50 relative shrink-0 overflow-hidden">
                        <div className="absolute inset-0 bg-law-lines opacity-25 pointer-events-none" />
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center gap-5">
                                <div className="p-4 bg-gold-500/15 rounded-2xl border border-gold-400/30">
                                    <Calculator size={30} className="text-gold-300" />
                                </div>
                                <div>
                                    <h1 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight leading-tight mb-1">{t('sim.title')}</h1>
                                    <p className="text-ivory-200/75 text-xs sm:text-sm">{t('sim.subtitle')}</p>
                                </div>
                            </div>
                            {step < 3 && (
                                <div className="flex items-center gap-2.5">
                                    {[1, 2].map(s => (
                                        <div key={s} className={`h-2 rounded-full transition-all duration-500 ${step === s ? 'w-14 bg-gold-500' : 'w-4 bg-white/20'}`}></div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 sm:p-10 md:p-12 overflow-y-auto custom-scrollbar bg-ivory-50">

                        {/* STEP 1: CATEGORY SELECTION */}
                        {step === 1 && (
                            <div className="animate-fade-in-up space-y-8">
                                <div className="text-center max-w-xl mx-auto">
                                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 mb-2">{t('sim.chooseDomain')}</h2>
                                    <p className="text-navy-700/75 text-sm leading-relaxed">{t('sim.chooseDomainSub')}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {CATEGORIES.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setCategory(cat.id)}
                                            className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 group relative overflow-hidden ${category === cat.id
                                                ? 'border-navy-950 bg-navy-950 text-ivory-50 shadow-lg'
                                                : 'border-navy-950/10 bg-white hover:border-gold-500/60 hover:shadow-sm'
                                                }`}
                                        >
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${category === cat.id
                                                ? 'bg-gold-500 text-navy-950'
                                                : 'bg-ivory-100 text-navy-700 group-hover:bg-gold-500/15 group-hover:text-gold-700'
                                                }`}>
                                                {cat.icon}
                                            </div>
                                            <span className={`text-2xl font-black block tracking-tight ${category === cat.id ? 'text-white' : 'text-navy-900'}`}>{t('spec.' + cat.id)}</span>
                                            <p className={`mt-3 text-xs font-bold uppercase tracking-widest ${category === cat.id ? 'text-slate-400' : 'text-slate-400'}`}>{t('sim.probActive')}</p>

                                            {category === cat.id && (
                                                <div className="absolute top-6 right-8">
                                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: CASE DESCRIPTION */}
                        {step === 2 && !isAnalyzing && (
                            <div className="animate-fade-in-up space-y-12">
                                <div className="flex flex-col md:flex-row items-start gap-12">
                                    <div className="flex-1 space-y-8">
                                        <div className="space-y-4">
                                            <h2 className="text-3xl font-black text-navy-900 tracking-tight uppercase">{t('sim.describeCase')}</h2>
                                            <p className="text-slate-500 font-medium leading-relaxed">{t('sim.describeCaseSub')}</p>
                                        </div>

                                        <div className="relative group">
                                            <textarea
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                placeholder={t('sim.placeholder')}
                                                className="w-full h-56 sm:h-80 p-5 sm:p-8 bg-slate-50 border-2 border-slate-200 rounded-2xl sm:rounded-3xl outline-none focus:bg-white focus:border-navy-900 transition-all font-medium text-base sm:text-lg text-slate-700 resize-none custom-scrollbar shadow-inner"
                                            />
                                            <div className="absolute bottom-10 right-10 flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
                                                <div className={`w-1.5 h-1.5 rounded-full ${description.length > 20 ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{description.length} {t('booking.character')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full md:w-80 space-y-6 shrink-0">
                                        <div className="bg-navy-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldAlert size={60} /></div>
                                            <h4 className="text-[10px] font-black text-gold-400 uppercase tracking-[0.4em] mb-4">{t('sim.privacyBadge')}</h4>
                                            <p className="text-xs text-slate-400 leading-relaxed font-bold uppercase">{t('sim.privacyDesc')}</p>
                                        </div>
                                        <div className="p-8 bg-blue-50 border-2 border-blue-100 rounded-[2.5rem]">
                                            <h4 className="text-[10px] font-black text-blue-900 uppercase tracking-[0.4em] mb-4 flex items-center gap-2"><Sparkles size={14} /> AI Processing</h4>
                                            <ul className="space-y-3">
                                                {['Estimasi Biaya Jasa', 'Roadmap Strategis', 'Analisis Risiko'].map((item, i) => (
                                                    <li key={i} className="flex items-center gap-3 text-[10px] font-black text-blue-700 uppercase tracking-widest">
                                                        <CheckCircle size={14} /> {language === 'zh' ? (i === 0 ? '预计服务费用' : i === 1 ? '战略路线图' : '风险分析') : language === 'en' ? (i === 0 ? 'Estimated Service Fee' : i === 1 ? 'Strategic Roadmap' : 'Risk Analysis') : item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* LOADING STATE */}
                        {isAnalyzing && (
                            <div className="flex flex-col items-center justify-center py-20 animate-fade-in space-y-10 h-full">
                                <div className="relative">
                                    <div className="w-40 h-40 border-[12px] border-slate-100 border-t-gold-500 rounded-[3rem] animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center text-gold-500 animate-pulse">
                                        <Zap size={48} />
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-3xl font-black text-navy-900 tracking-tighter uppercase mb-2">{t('sim.calculating')}</h3>
                                    <p className="text-slate-400 font-black tracking-[0.5em] text-[10px] uppercase">{t('sim.roadmapText')}</p>
                                </div>
                                <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-navy-900 animate-[loading_3s_ease-in-out_infinite]"></div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: RESULTS REPORT */}
                        {step === 3 && simulationResult && (
                            <div className="animate-fade-in-up space-y-12">
                                <LegalDisclaimer context="simulation" />

                                <header className="flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-inner">
                                    <div className="flex items-center gap-8">
                                        <div className="w-24 h-24 bg-navy-900 text-gold-500 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-navy-900/20">
                                            <ClipboardCheck size={44} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-navy-900 tracking-tighter uppercase">{t('sim.resultReady')}</h2>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-2">{t('sim.reportId')}: SIM-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="px-6 py-4 bg-white rounded-2xl text-center border border-slate-200">
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('sim.classification')}</p>
                                            <p className="text-xs font-black text-blue-600 uppercase">{simulationResult.caseType}</p>
                                        </div>
                                        <div className="px-6 py-4 bg-white rounded-2xl text-center border border-slate-200">
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('sim.riskLevel')}</p>
                                            <p className={`text-xs font-black uppercase ${simulationResult.riskLevel === 'Tinggi' || simulationResult.riskLevel === 'High' || simulationResult.riskLevel === '高' ? 'text-red-500' : 'text-green-500'}`}>{simulationResult.riskLevel}</p>
                                        </div>
                                        <div className="px-6 py-4 bg-white rounded-2xl text-center border border-slate-200">
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('sim.complexity')}</p>
                                            <p className="text-xs font-black text-navy-900 uppercase">{simulationResult.complexity}</p>
                                        </div>
                                    </div>
                                </header>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl flex flex-col items-center text-center group hover:border-gold-500/30 transition-all">
                                        <div className="w-14 h-14 bg-gold-50 text-gold-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <DollarSign size={28} />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t('sim.estCost')}</p>
                                        <p className="text-2xl font-black text-navy-900 tracking-tighter">Rp {(simulationResult.costMin / 1000000).toFixed(1)}jt - {(simulationResult.costMax / 1000000).toFixed(1)}jt</p>
                                        <p className="text-[10px] text-slate-400 mt-2 leading-snug">Kisaran simulasi edukatif, bukan tarif resmi.</p>
                                    </div>
                                    <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl flex flex-col items-center text-center group hover:border-blue-500/30 transition-all">
                                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <Clock size={28} />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t('sim.duration')}</p>
                                        <p className="text-2xl font-black text-navy-900 tracking-tighter">{simulationResult.timeframe}</p>
                                    </div>
                                    <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl flex flex-col items-center text-center group hover:border-purple-500/30 transition-all">
                                        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <LayoutList size={28} />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t('sim.totalSteps')}</p>
                                        <p className="text-2xl font-black text-navy-900 tracking-tighter">{simulationResult.roadmap.length} {t('sim.steps')}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                    <div className="space-y-8">
                                        <h3 className="text-xl font-black text-navy-900 tracking-tight uppercase flex items-center gap-3">
                                            <div className="w-1.5 h-6 bg-gold-500 rounded-full"></div> {t('sim.strategyTitle')}
                                        </h3>
                                        <div className="space-y-4">
                                            {simulationResult.roadmap.map((stepItem: string, i: number) => (
                                                <div key={i} className="flex gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all">
                                                    <div className="w-10 h-10 bg-navy-900 text-white rounded-xl flex items-center justify-center text-xs font-black shrink-0 shadow-lg">0{i + 1}</div>
                                                    <p className="text-sm font-bold text-slate-700 leading-relaxed uppercase tracking-tight italic">{stepItem}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <h3 className="text-xl font-black text-navy-900 tracking-tight uppercase flex items-center gap-3">
                                            <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div> {t('sim.strategicAnalysis')}
                                        </h3>
                                        <div className="bg-navy-900 p-5 sm:p-8 rounded-2xl sm:rounded-3xl text-white relative overflow-hidden shadow-2xl group">
                                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Zap size={100} /></div>
                                            <div className="relative z-10">
                                                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                                                    <div className="flex items-center gap-3">
                                                        <Sparkles size={20} className="text-gold-500 animate-pulse" />
                                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Analisis AI</span>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openOfficialPdfReport({
                                                                    title: 'Laporan Simulasi Alur & Langkah Hukum',
                                                                    subtitle: `Kategori perkara: ${category}`,
                                                                    totalLabel: 'Estimasi Rentang Biaya',
                                                                    totalValue: `Rp ${(simulationResult.costMin / 1000000).toFixed(1)} jt – ${(simulationResult.costMax / 1000000).toFixed(1)} jt`,
                                                                    inputs: [
                                                                        { label: 'Kategori Hukum', value: category },
                                                                        { label: 'Estimasi Durasi', value: simulationResult.timeframe || '-' },
                                                                        { label: 'Ringkasan Kronologi', value: description || '-' },
                                                                    ],
                                                                    sections: [
                                                                        {
                                                                            heading: 'Langkah Strategis',
                                                                            items: simulationResult.roadmap || [],
                                                                        },
                                                                        {
                                                                            heading: 'Analisis Edukatif',
                                                                            body: simulationResult.aiAdvice || '-',
                                                                        },
                                                                    ],
                                                                    sourceUrl: 'https://www.halopengacara.id/simulasi',
                                                                    disclaimer:
                                                                        'Hasil simulasi ini hanya berupa gambaran umum edukatif untuk membantu pemetaan awal langkah hukum, bukan prediksi putusan pengadilan atau nasihat hukum resmi.',
                                                                })
                                                            }
                                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 text-ivory-100 hover:bg-white/20 text-xs font-semibold transition-colors"
                                                        >
                                                            <Printer size={13} /> Unduh PDF Resmi
                                                        </button>
                                                        <CopyButton
                                                            variant="dark"
                                                            label="Salin Jawaban"
                                                            text={[
                                                                `Kategori: ${category}`,
                                                                `Estimasi Biaya: Rp ${(simulationResult.costMin / 1000000).toFixed(1)}jt - ${(simulationResult.costMax / 1000000).toFixed(1)}jt`,
                                                                `Estimasi Durasi: ${simulationResult.timeframe}`,
                                                                '',
                                                                `Langkah Strategis:\n${(simulationResult.roadmap || []).map((s: string, i: number) => `${i + 1}. ${s}`).join('\n')}`,
                                                                '',
                                                                `Analisis:\n${simulationResult.aiAdvice || ''}`,
                                                            ].join('\n')}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="bg-ivory-50 text-navy-950 rounded-2xl p-5 sm:p-6 border-l-4 border-gold-500 shadow-inner">
                                                    <Markdown content={simulationResult.aiAdvice} className="max-w-none text-sm sm:text-[15px] leading-relaxed" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <LegalDisclaimer context="simulation" />

                                <div className="flex flex-col md:flex-row gap-6 pt-8 border-t border-slate-100">
                                    <button
                                        onClick={() => onFindLawyer(category)}
                                        className="flex-1 bg-navy-900 text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl hover:bg-gold-500 transition-all transform active:scale-95 flex items-center justify-center gap-4"
                                    >
                                        <Briefcase size={20} /> {t('sim.connectLawyer')}
                                    </button>
                                    <button
                                        onClick={resetSimulator}
                                        className="px-10 py-6 bg-slate-100 text-slate-500 font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3"
                                    >
                                        <RefreshCw size={18} /> {t('sim.repeatSim')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Navigation */}
                    {step < 3 && !isAnalyzing && (
                        <div className="p-5 sm:p-8 border-t bg-slate-50/30 flex justify-between gap-3 shrink-0 sm:px-12">
                            <button onClick={onBack} className="flex items-center gap-3 text-slate-400 font-black uppercase tracking-widest text-[10px] hover:text-navy-900 transition-colors">
                                <ArrowLeft size={18} /> {t('sim.cancelExit')}
                            </button>
                            <button
                                onClick={() => step === 1 ? setStep(2) : handleStartAnalysis()}
                                disabled={step === 1 && !category}
                                className="bg-navy-900 text-white px-12 py-5 rounded-[1.5rem] font-black uppercase tracking-[0.3em] text-[11px] hover:bg-gold-500 disabled:opacity-30 transition-all shadow-xl active:scale-95 flex items-center gap-3"
                            >
                                {step === 2 ? t('sim.analyze') : t('sim.next')} <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
        }
      `}</style>
        </div>
    );
};

// Internal icon dependency fix
const BrainCircuit = ({ size, className }: { size: number, className: string }) => (
    <div className={className}>
        <Zap size={size} />
    </div>
);

export default ConsultationSimulator;