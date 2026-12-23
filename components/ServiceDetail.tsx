import React, { useState, useRef } from 'react';
import LegalDisclaimer from './LegalDisclaimer';
import { ServicePackage } from '../types';
import { auditContract, auditContractFile } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';
import {
    ArrowLeft, CheckCircle, Clock, ShieldCheck, FileText, Upload,
    User, Phone, Loader2, Zap, Scale, Award, Sparkles, AlertCircle,
    ClipboardCheck, Building2, Gavel, Globe, MessageSquare, ShieldAlert,
    AlertTriangle, Check, RefreshCw, BarChart3, ChevronDown, HelpCircle,
    FileWarning, Lightbulb, Trash2, FileUp
} from 'lucide-react';
import Markdown from './Markdown';

interface ServiceDetailProps {
    service: ServicePackage;
    onBack: () => void;
}

// Dynamic FAQ Data mapping
const SERVICE_FAQS: Record<string, { q: string, a: string }[]> = {
    'BUSINESS': [
        { q: "Apakah biaya sudah termasuk PNBP dan Notaris?", a: "Ya, paket PT/CV kami adalah paket 'All-in' yang sudah mencakup biaya jasa Notaris, biaya resmi Kemenkumham (PNBP), dan biaya administrasi platform." },
        { q: "Berapa lama NIB akan terbit?", a: "NIB (Nomor Induk Berusaha) akan diproses segera setelah SK Pengesahan Kemenkumham terbit. Biasanya memakan waktu 1-2 hari kerja melalui sistem OSS-RBA." },
        { q: "Apa yang terjadi jika nama PT ditolak?", a: "Tim kami akan melakukan pengecekan awal secara gratis. Jika pada tahap booking nama ditolak oleh sistem, Anda dapat mengajukan opsi nama lain tanpa biaya tambahan." }
    ],
    'CONTRACT': [
        { q: "Apa perbedaan AI Audit dengan Review Advokat?", a: "AI Audit memberikan pemindaian risiko instan (identifikasi klausul berbahaya). Sementara Review Advokat memberikan opini hukum mendalam, perbaikan draf secara langsung, dan diskusi strategi operasional." },
        { q: "Apakah saya bisa meminta revisi?", a: "Tentu. Setiap paket review kontrak mencakup 1 kali revisi minor dalam kurun waktu 7 hari setelah dokumen hasil review dikirimkan." },
        { q: "Format dokumen apa yang harus saya unggah?", a: "Kami sangat menyarankan format Microsoft Word (.docx) agar Advokat kami dapat menggunakan fitur 'Track Changes' untuk mempermudah Anda melihat perubahan." }
    ],
    'LITIGATION': [
        { q: "Apakah sesi video call ini direkam?", a: "Privasi adalah prioritas kami. Sesi tidak direkam secara default kecuali Anda meminta untuk keperluan dokumentasi hukum pribadi. Transkrip hanya tersedia untuk Anda dan Advokat terkait." },
        { q: "Bagaimana jika Advokat tidak hadir tepat waktu?", a: "Kami menjamin kehadiran Advokat mitra. Jika terjadi kendala teknis dari sisi Advokat, Anda berhak menjadwalkan ulang sesi secara gratis atau mendapatkan refund platform fee 100%." },
        { q: "Apakah asisten AI ikut dalam sesi konsultasi?", a: "AI bekerja di latar belakang untuk merangkum poin-poin hukum penting dari pembicaraan Anda agar Anda mendapatkan ringkasan tertulis yang rapi setelah sesi berakhir." }
    ],
    'DEFAULT': [
        { q: "Bagaimana cara melakukan pembayaran?", a: "Kami mendukung berbagai metode pembayaran mulai dari Virtual Account BCA/Mandiri hingga dompet digital seperti GoPay dan ShopeePay melalui sistem Escrow yang aman." },
        { q: "Apakah identitas saya aman?", a: "Seluruh data Anda dienkripsi dengan standar AES-256 bit. Identitas dan detail kasus Anda hanya akan dibagikan kepada Advokat yang telah terverifikasi menangani layanan Anda." }
    ]
};

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({ name: '', phone: '', notes: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    // FAQ State
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    // AI Audit State
    const [isAuditing, setIsAuditing] = useState(false);
    const [auditResult, setAuditResult] = useState<any>(null);
    const [contractText, setContractText] = useState('');
    const [uploadedFile, setUploadedFile] = useState<{ name: string, data: string, mime: string } | null>(null);
    const [isInputActive, setIsInputActive] = useState(false);
    const [inputType, setInputType] = useState<'text' | 'file'>('text');

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Data = (event.target?.result as string).split(',')[1];
                setUploadedFile({
                    name: file.name,
                    data: base64Data,
                    mime: file.type
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleStartAudit = async () => {
        setIsAuditing(true);
        try {
            let result;
            if (inputType === 'file' && uploadedFile) {
                result = await auditContractFile(uploadedFile.data, uploadedFile.mime);
            } else if (contractText.trim()) {
                result = await auditContract(contractText);
            }
            setAuditResult(result);
        } catch (error) {
            console.error("AI Audit Error:", error);
        } finally {
            setIsAuditing(false);
        }
    };

    const resetAudit = () => {
        setAuditResult(null);
        setContractText('');
        setUploadedFile(null);
        setIsInputActive(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setOrderSuccess(true);
        }, 1500);
    };

    const faqs = SERVICE_FAQS[service.category] || SERVICE_FAQS['DEFAULT'];

    return (
        <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-32 font-sans selection:bg-gold-500/30">
            <div className="max-w-5xl mx-auto px-6">

                {/* Top Minimalist Navigation */}
                <div className="mb-8 flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="w-9 h-9 bg-slate-200/50 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-all active:scale-90"
                    >
                        <ArrowLeft size={16} />
                    </button>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">{t('service.catKatalog')}</span>
                </div>

                <div className="space-y-12">
                    {/* Main Immersive Card */}
                    <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(15,23,42,0.08)] border border-slate-100">
                        <div className="relative min-h-[420px] flex flex-col justify-end">
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={service.category === 'CONTRACT' ? 'https://images.unsplash.com/photo-1573164060897-4259418d77b8?auto=format&fit=crop&q=80&w=1200' : 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'}
                                    className="w-full h-full object-cover"
                                    alt="Service Background"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/40 to-transparent"></div>
                            </div>

                            <div className="relative z-10 p-10 md:p-14 text-white">
                                <div className="flex flex-wrap items-center gap-5 mb-6">
                                    <span className="bg-[#D97706] text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg">
                                        {service.category}
                                    </span>
                                    <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
                                        <Clock size={14} className="text-gold-500" /> {service.processingTime}
                                    </div>
                                </div>

                                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-tight max-w-3xl">
                                    {service.title}
                                </h1>

                                <p className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed italic font-medium opacity-95 border-l-2 border-gold-500/50 pl-5">
                                    "{service.description}"
                                </p>
                            </div>
                        </div>

                        <div className="p-10 md:p-16 bg-white">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                {/* Features Column */}
                                <div className="space-y-8">
                                    <h3 className="text-xs font-black text-navy-900 uppercase tracking-[0.3em] flex items-center gap-3">
                                        <span className="w-1 h-5 bg-gold-500 rounded-full"></span> {t('common.features')}
                                    </h3>
                                    <div className="space-y-3">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:bg-slate-50 transition-colors">
                                                <CheckCircle size={18} className="text-gold-500 mt-0.5 shrink-0" />
                                                <span className="text-xs font-bold text-slate-700 leading-snug uppercase tracking-tight">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Requirements Column */}
                                <div className="space-y-8">
                                    <h3 className="text-xs font-black text-navy-900 uppercase tracking-[0.3em] flex items-center gap-3">
                                        <span className="w-1 h-5 bg-blue-500 rounded-full"></span> {t('common.requirements')}
                                    </h3>
                                    <div className="space-y-2.5">
                                        {service.requirements?.map((req, idx) => (
                                            <div key={idx} className="flex items-center gap-4 p-4 rounded-xl border-2 border-slate-50 group hover:border-gold-500/20 transition-all">
                                                <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black text-navy-900 group-hover:bg-gold-500 group-hover:text-white transition-all">
                                                    0{idx + 1}
                                                </div>
                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{req}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* AI Feature Integration */}
                            {service.category === 'CONTRACT' && (
                                <div className="mt-16 border-t border-slate-100 pt-16">
                                    {!auditResult && !isAuditing ? (
                                        <div className="space-y-8 animate-fade-in-up">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-black text-navy-900 uppercase tracking-tight">{t('hub.auditTitle')}</h3>
                                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">{t('hub.auditSubtitle')}</p>
                                                </div>
                                                <div className="p-3 bg-gold-50 rounded-2xl text-gold-500 animate-pulse">
                                                    <Sparkles size={24} />
                                                </div>
                                            </div>

                                            {!isInputActive ? (
                                                <div
                                                    onClick={() => setIsInputActive(true)}
                                                    className="bg-navy-900 rounded-[2.5rem] p-12 text-center group cursor-pointer hover:shadow-2xl hover:shadow-navy-900/10 transition-all relative overflow-hidden"
                                                >
                                                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                                                    <div className="relative z-10">
                                                        <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-gold-400 group-hover:scale-110 transition-transform">
                                                            <Upload size={32} />
                                                        </div>
                                                        <h4 className="text-2xl font-black text-white mb-2 tracking-tight uppercase leading-none">{t('hub.mulaiAudit')}</h4>
                                                        <p className="text-slate-400 text-sm max-w-sm mx-auto font-medium leading-relaxed opacity-80">{t('hub.placeholder')}</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-6 animate-fade-in">
                                                    <div className="flex bg-slate-50 p-1.5 rounded-2xl">
                                                        <button
                                                            onClick={() => setInputType('text')}
                                                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${inputType === 'text' ? 'bg-navy-900 text-white shadow-lg' : 'text-slate-400'}`}
                                                        >
                                                            {t('hub.salinTeks')}
                                                        </button>
                                                        <button
                                                            onClick={() => setInputType('file')}
                                                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${inputType === 'file' ? 'bg-navy-900 text-white shadow-lg' : 'text-slate-400'}`}
                                                        >
                                                            {t('hub.unggahFile')}
                                                        </button>
                                                    </div>

                                                    {inputType === 'text' ? (
                                                        <div className="relative group">
                                                            <textarea
                                                                value={contractText}
                                                                onChange={(e) => setContractText(e.target.value)}
                                                                placeholder={t('hub.placeholder')}
                                                                className="w-full h-80 p-8 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] outline-none focus:bg-white focus:border-gold-500 transition-all font-medium text-slate-700 resize-none custom-scrollbar"
                                                            />
                                                            {contractText && (
                                                                <button onClick={() => setContractText('')} className="absolute top-6 right-6 p-2 bg-white text-slate-400 hover:text-red-500 rounded-xl shadow-sm transition-all">
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <div className="h-80">
                                                            {!uploadedFile ? (
                                                                <div
                                                                    onClick={() => fileInputRef.current?.click()}
                                                                    className="w-full h-full border-4 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all group"
                                                                >
                                                                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-gold-500 group-hover:text-white transition-all mb-4">
                                                                        <FileUp size={32} />
                                                                    </div>
                                                                    <p className="font-black text-navy-900 uppercase tracking-widest text-[10px]">{t('hub.pilihFile')}</p>
                                                                    <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".png,.jpg,.jpeg,.pdf" />
                                                                </div>
                                                            ) : (
                                                                <div className="w-full h-full bg-navy-900 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
                                                                    <CheckCircle size={40} className="text-green-500 mb-4" />
                                                                    <h4 className="text-lg font-black text-white mb-1 tracking-tight uppercase">{uploadedFile.name}</h4>
                                                                    <button
                                                                        onClick={() => setUploadedFile(null)}
                                                                        className="mt-6 text-red-400 hover:text-red-300 text-[10px] font-black uppercase tracking-widest"
                                                                    >
                                                                        {t('hub.hapusFile')}
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="flex gap-4">
                                                        <button onClick={() => setIsInputActive(false)} className="px-8 py-5 bg-slate-100 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">{t('common.cancel')}</button>
                                                        <button
                                                            onClick={handleStartAudit}
                                                            disabled={inputType === 'text' ? !contractText.trim() : !uploadedFile}
                                                            className="flex-1 bg-navy-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-xl hover:bg-gold-500 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                                                        >
                                                            <Zap size={16} fill="currentColor" /> {t('hub.mulaiAudit')}
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : isAuditing ? (
                                        <div className="bg-slate-50 rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_2s_infinite]"></div>
                                            <div className="relative z-10">
                                                <Loader2 size={48} className="animate-spin mx-auto text-gold-500 mb-6" />
                                                <h4 className="text-xl font-black text-navy-900 uppercase tracking-widest mb-2">{t('hub.menganalisis')}</h4>
                                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em]">{t('chat.footnote')}</p>
                                            </div>
                                        </div>
                                    ) : auditResult && (
                                        <div className="space-y-10 animate-fade-in-up">
                                            <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-navy-900 p-10 rounded-[3rem] text-white shadow-3xl">
                                                <div className="text-center md:text-left">
                                                    <p className="text-[10px] font-black text-gold-500 uppercase tracking-[0.5em] mb-3">{t('hub.riskScore')}</p>
                                                    <div className="flex items-baseline gap-3">
                                                        <h4 className="text-7xl font-black">{auditResult.riskScore}</h4>
                                                        <span className="text-2xl font-black text-slate-500 opacity-50">/100</span>
                                                    </div>
                                                </div>

                                                <div className="flex-1 max-w-md">
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <ShieldAlert size={20} className={auditResult.riskScore > 40 ? 'text-red-500' : 'text-green-500'} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest">{t('hub.analisisEksekutif')}</span>
                                                    </div>
                                                    <div className="text-sm italic text-slate-300 leading-relaxed font-medium">
                                                        <Markdown content={auditResult.summary} className="prose-invert" />
                                                    </div>
                                                </div>

                                                <button onClick={resetAudit} className="px-6 py-6 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-all"><RefreshCw size={20} /></button>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="space-y-6">
                                                    <h4 className="text-xs font-black text-navy-900 uppercase tracking-[0.3em] flex items-center gap-3">
                                                        <FileWarning size={18} className="text-red-500" /> {t('hub.klausulBerbahaya')}
                                                    </h4>
                                                    <div className="space-y-3">
                                                        {auditResult.traps?.map((trap: string, i: number) => (
                                                            <div key={i} className="bg-red-50/50 border border-red-100 p-5 rounded-2xl flex items-start gap-4">
                                                                <AlertCircle size={16} className="text-red-500 mt-1 shrink-0" />
                                                                <p className="text-[11px] font-bold text-red-900 leading-relaxed uppercase tracking-tight italic">{trap}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="space-y-6">
                                                    <h4 className="text-xs font-black text-navy-900 uppercase tracking-[0.3em] flex items-center gap-3">
                                                        <Lightbulb size={18} className="text-green-500" /> {t('hub.rekomendasi')}
                                                    </h4>
                                                    <div className="space-y-3">
                                                        {auditResult.recommendations?.map((rec: string, i: number) => (
                                                            <div key={i} className="bg-green-50/50 border border-green-100 p-5 rounded-2xl flex items-start gap-4">
                                                                <CheckCircle size={16} className="text-green-500 mt-1 shrink-0" />
                                                                <p className="text-[11px] font-bold text-green-900 leading-relaxed uppercase tracking-tight">{rec}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <LegalDisclaimer />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-premium border border-slate-100 animate-fade-in-up">
                        <div className="mb-12">
                            <h3 className="text-xs font-black text-navy-900 uppercase tracking-[0.4em] flex items-center gap-3 mb-4">
                                <HelpCircle size={18} className="text-gold-500" /> FAQ
                            </h3>
                            <h4 className="text-3xl font-black text-navy-900 tracking-tight">{t('service.faqHeading')}</h4>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="group">
                                    <button
                                        onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                                        className={`w-full flex items-center justify-between p-6 rounded-2xl text-left transition-all duration-300 ${openFaqIndex === index ? 'bg-navy-900 text-white shadow-xl' : 'bg-slate-50 text-navy-900 hover:bg-slate-100'}`}
                                    >
                                        <span className="font-bold text-sm uppercase tracking-tight pr-8">{faq.q}</span>
                                        <ChevronDown className={`shrink-0 transition-transform duration-500 ${openFaqIndex === index ? 'rotate-180 text-gold-400' : 'text-slate-400'}`} size={20} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="p-8 text-sm text-slate-500 leading-relaxed font-medium">
                                            {faq.a}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-navy-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-3xl">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-[120px] -mr-40 -mt-40"></div>

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                            <div>
                                <p className="text-gold-500 font-black text-[9px] uppercase tracking-[0.6em] mb-6">{t('service.investTitle')}</p>
                                <div className="flex items-baseline gap-3 mb-8">
                                    <span className="text-xl font-black text-slate-500">IDR</span>
                                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter">{service.price.toLocaleString('id-ID')}</h2>
                                </div>
                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-slate-300">
                                        <ShieldCheck size={18} className="text-green-500" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{t('service.transparency')}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-300">
                                        <Zap size={18} className="text-gold-500" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest">{t('service.lightningResponse')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10">
                                {orderSuccess ? (
                                    <div className="text-center py-8 animate-fade-in">
                                        <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-5 text-white shadow-2xl">
                                            <CheckCircle size={28} />
                                        </div>
                                        <h4 className="text-xl font-black mb-2 uppercase tracking-tight">{t('service.requestSent')}</h4>
                                        <p className="text-slate-400 text-xs mb-6">{t('service.requestSentDesc')}</p>
                                        <button onClick={onBack} className="w-full py-4 bg-white text-navy-900 rounded-xl font-black uppercase text-[10px] tracking-widest">{t('common.close')}</button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="space-y-1.5">
                                            <label className="text-[8px] font-black text-slate-500 uppercase tracking-[0.4em] ml-3">{t('auth.nameLabel')}</label>
                                            <input
                                                type="text" required placeholder="BUDI SANTOSO"
                                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-[11px] font-black outline-none focus:border-gold-500 transition-all uppercase placeholder:text-white/20"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[8px] font-black text-slate-500 uppercase tracking-[0.4em] ml-3">WhatsApp</label>
                                            <input
                                                type="tel" required placeholder="0812..."
                                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-[11px] font-black outline-none focus:border-gold-500 transition-all placeholder:text-white/20"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-gold-500 hover:bg-white text-navy-900 py-5 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                                        >
                                            {isSubmitting ? <Loader2 className="animate-spin" size={16} /> : <><MessageSquare size={16} /> {t('common.connectLawyer')}</>}
                                        </button>
                                        <p className="text-[8px] text-center text-slate-500 font-bold uppercase tracking-[0.3em]">AES-256 Enabled • 24/7 Support</p>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;