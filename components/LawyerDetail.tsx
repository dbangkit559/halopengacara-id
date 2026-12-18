
import React, { useState, useEffect, useCallback } from 'react';
import { Lawyer, Booking } from '../types';
import { generateLawyerSummary } from '../services/geminiService';
import {
    ArrowLeft, MapPin, Star, ShieldCheck, Briefcase,
    Clock, CheckCircle, Loader2, Sparkles,
    ChevronLeft, ChevronRight, Video, User,
    X, Zap, ShieldAlert, Award, MessageCircle, CreditCard, Lock, AlertCircle,
    ChevronRight as ChevronRightIcon, Calendar as CalendarIcon, Wallet, MessageSquare,
    CreditCard as PaymentIcon, Smartphone, Building2, Check, RefreshCw, Info,
    Receipt, ArrowUpRight, Download, ExternalLink, ShieldQuestion, ShieldEllipsis,
    Mail, FileDown, Map, Languages, GraduationCap, Gavel, Bot
} from 'lucide-react';
import Markdown from './Markdown';
import { useLanguage } from '../contexts/LanguageContext';

interface LawyerDetailProps {
    lawyer: Lawyer;
    searchCriteria?: { term: string, location: string, spec: string };
    onBack: () => void;
    onBook: (booking: Booking) => void;
    onOpenChat?: (lawyer?: Lawyer) => void;
}

const PAYMENT_METHODS = [
    { id: 'gopay', name: 'GoPay', icon: <Smartphone className="text-teal-500" />, desc: 'E-Wallet • Instan' },
    { id: 'shopeepay', name: 'ShopeePay', icon: <Smartphone className="text-orange-500" />, desc: 'E-Wallet • Instan' },
    { id: 'bca', name: 'BCA Virtual Account', icon: <Building2 className="text-blue-600" />, desc: 'Bank Transfer • 24/7' },
    { id: 'mandiri', name: 'Mandiri VA', icon: <Building2 className="text-yellow-600" />, desc: 'Bank Transfer • 24/7' },
];

const SPEC_COLORS: Record<string, string> = {
    'Pidana': 'bg-red-50 text-red-700 border-red-100 ring-red-500/10',
    'Perdata': 'bg-blue-50 text-blue-700 border-blue-100 ring-blue-500/10',
    'Hukum Keluarga': 'bg-purple-50 text-purple-700 border-purple-100 ring-purple-500/10',
    'Bisnis & Korporasi': 'bg-indigo-50 text-indigo-700 border-indigo-100 ring-indigo-500/10',
    'Ketenagakerjaan': 'bg-orange-50 text-orange-700 border-orange-100 ring-orange-500/10',
    'Properti': 'bg-amber-50 text-amber-700 border-amber-100 ring-amber-500/10',
    'Hak Kekayaan Intelektual': 'bg-emerald-50 text-emerald-700 border-emerald-100 ring-emerald-500/10',
    'Hukum Pajak': 'bg-green-50 text-green-700 border-green-100 ring-green-500/10',
    'Umum': 'bg-slate-50 text-slate-700 border-slate-100 ring-slate-500/10',
};

const LawyerDetail: React.FC<LawyerDetailProps> = ({ lawyer, searchCriteria, onBack, onBook, onOpenChat }) => {
    const { language, t } = useLanguage();
    const [dynamicSummary, setDynamicSummary] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const [showBookingModal, setShowBookingModal] = useState(false);
    const [bookingStep, setBookingStep] = useState(1);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState('');
    const [bookingSuccess, setBookingSuccess] = useState(false);

    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientPhone, setClientPhone] = useState('');
    const [bookingNote, setBookingNote] = useState('');
    const [selectedPayment, setSelectedPayment] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [generatedBookingId, setGeneratedBookingId] = useState('');
    const [viewDate, setViewDate] = useState(new Date());

    const lawyerFee = lawyer.hourlyRate;
    const platformFee = 25000;
    const taxAmount = Math.round((lawyerFee + platformFee) * 0.11);
    const totalAmount = lawyerFee + platformFee + taxAmount;

    const handleFetchSummary = useCallback(async () => {
        setIsGenerating(true);
        try {
            const summary = await generateLawyerSummary(lawyer, searchCriteria);
            setDynamicSummary(summary);
        } catch (err) {
            console.error("AI Insight error:", err);
            if (!dynamicSummary) setDynamicSummary(lawyer.summary);
        } finally {
            setIsGenerating(false);
        }
    }, [lawyer, searchCriteria, dynamicSummary]);

    useEffect(() => {
        handleFetchSummary();
    }, [lawyer.id, searchCriteria?.term, handleFetchSummary]);

    const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

    const validateField = (name: string, value: string) => {
        let error = '';
        if (name === 'clientName') {
            if (!value.trim()) error = t('auth.nameLabel') + ' ' + (language === 'zh' ? '是必需的' : language === 'en' ? 'is required' : 'wajib diisi');
            else if (value.trim().length < 3) error = language === 'zh' ? '使用至少 3 个字符的全名' : language === 'en' ? 'Use full name at least 3 characters' : 'Gunakan nama lengkap minimal 3 karakter';
            else if (!/^[a-zA-Z\s,.]+$/.test(value)) error = language === 'zh' ? '姓名只能包含字母' : language === 'en' ? 'Name can only contain letters' : 'Nama hanya boleh berisi huruf';
        }
        if (name === 'clientEmail') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value.trim()) error = t('auth.emailLabel') + ' ' + (language === 'zh' ? '发票交付所需' : language === 'en' ? 'is required for invoice delivery' : 'wajib diisi untuk pengiriman invoice');
            else if (!emailRegex.test(value)) error = language === 'zh' ? '无效的电子邮件格式' : language === 'en' ? 'Invalid email format' : 'Format email tidak valid';
        }
        if (name === 'clientPhone') {
            const phoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/;
            if (!value.trim()) error = t('auth.phoneLabel') + ' ' + (language === 'zh' ? '会话链接所需' : language === 'en' ? 'required for session link' : 'diperlukan untuk link sesi');
            else if (!phoneRegex.test(value.replace(/[\s-]/g, ''))) error = language === 'zh' ? 'WhatsApp 格式无效' : language === 'en' ? 'Invalid WhatsApp format' : 'Format WhatsApp tidak valid';
        }
        if (name === 'bookingNote') {
            if (!value.trim()) error = t('booking.noteLabel') + ' ' + (language === 'zh' ? '是必需的' : language === 'en' ? 'is required' : 'wajib diisi');
            else if (value.trim().length < 15) error = language === 'zh' ? '更详细地解释（至少 15 个字符）' : language === 'en' ? 'Explain in more detail (Min. 15 characters)' : 'Jelaskan lebih detail (Min. 15 karakter)';
        }
        setFormErrors(prev => ({ ...prev, [name]: error }));
        return error === '';
    };

    const handleInputChange = (name: string, value: string) => {
        if (name === 'clientName') setClientName(value.toUpperCase());
        else if (name === 'clientEmail') setClientEmail(value.toLowerCase());
        else if (name === 'clientPhone') setClientPhone(value);
        else if (name === 'bookingNote') setBookingNote(value);
        validateField(name, value);
    };

    const handleBlur = (name: string, value: string) => {
        setTouched(prev => ({ ...prev, [name]: true }));
        validateField(name, value);
    };

    const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const isStep2Valid = () => {
        return (
            clientName.length >= 3 &&
            /^[a-zA-Z\s,.]+$/.test(clientName) &&
            isEmailValid(clientEmail) &&
            /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/.test(clientPhone.replace(/[\s-]/g, '')) &&
            bookingNote.trim().length >= 15 &&
            !formErrors.clientName && !formErrors.clientEmail && !formErrors.clientPhone && !formErrors.bookingNote
        );
    };

    const handleBookingSubmit = () => {
        if (!selectedPayment || !agreedToTerms) return;

        setIsProcessingPayment(true);
        setPaymentStatus('Menghubungkan ke Secure Gateway...');

        const trxId = `TRX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        setGeneratedBookingId(trxId);

        // Simulated Fintech Payment Sequence
        setTimeout(() => setPaymentStatus(language === 'id' ? 'Melakukan Enkripsi AES-256...' : language === 'zh' ? '正在执行 AES-256 加密...' : 'Performing AES-256 Encryption...'), 800);
        setTimeout(() => setPaymentStatus(language === 'id' ? 'Menunggu Konfirmasi Bank...' : language === 'zh' ? '等待银行确认...' : 'Waiting for Bank Confirmation...'), 1600);
        setTimeout(() => setPaymentStatus(language === 'id' ? 'Verifikasi Pembayaran Berhasil...' : language === 'zh' ? '付款验证成功...' : 'Payment Verification Successful...'), 2400);

        setTimeout(() => {
            const newBooking: Booking = {
                id: trxId,
                clientName,
                clientEmail,
                clientPhone,
                lawyerId: lawyer.id,
                lawyerName: lawyer.name,
                date: bookingDate,
                time: bookingTime,
                status: 'CONFIRMED',
                note: bookingNote,
                createdAt: new Date().toISOString().split('T')[0],
                amount: totalAmount
            };

            onBook(newBooking);
            setIsProcessingPayment(false);
            setBookingSuccess(true);
        }, 3200);
    };

    const closeBookingModal = () => {
        setShowBookingModal(false);
        setBookingStep(1);
        setBookingSuccess(false);
        setBookingDate('');
        setBookingTime('');
        setClientName('');
        setClientEmail('');
        setClientPhone('');
        setBookingNote('');
        setSelectedPayment('');
        setAgreedToTerms(false);
        setFormErrors({});
        setTouched({});
    };

    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    const renderCalendar = () => {
        const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
        const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="h-10 w-10"></div>);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            const currentDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), i);
            const isSelected = bookingDate === currentDate.toISOString().split('T')[0];
            const isDisabled = currentDate < today || currentDate.getDay() === 0 || currentDate.getDay() === 6;

            days.push(
                <button
                    key={i}
                    disabled={isDisabled}
                    onClick={() => {
                        setBookingDate(currentDate.toISOString().split('T')[0]);
                        setBookingTime('');
                    }}
                    className={`h-10 w-10 rounded-xl flex items-center justify-center text-[10px] font-black transition-all
            ${isSelected ? 'bg-gold-500 text-white shadow-lg scale-110' : isDisabled ? 'text-slate-200 cursor-not-allowed' : 'text-navy-900 hover:bg-gold-50 hover:text-gold-600'}
            ${currentDate.getTime() === today.getTime() && !isSelected ? 'border border-gold-400' : ''}`}
                >
                    {i}
                </button>
            );
        }
        return days;
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-28 pb-24 relative font-sans selection:bg-gold-500/30">
            <div className="max-w-5xl mx-auto px-6">
                <div className="mb-8">
                    <button onClick={onBack} className="flex items-center text-slate-400 hover:text-navy-900 font-bold transition-all group">
                        <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 mr-3 group-hover:bg-navy-900 group-hover:text-white transition-all"><ArrowLeft size={16} /></div>
                        <span className="text-[10px] uppercase tracking-widest">{t('lawyer.backToCatalog')}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-10">
                        {/* Profile Header */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-premium border border-slate-100 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/5 rounded-full blur-[80px] -mr-24 -mt-24"></div>
                            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                                <div className="relative shrink-0">
                                    <img src={lawyer.imageUrl} alt={lawyer.name} className="relative w-32 h-32 rounded-[2rem] object-cover border-4 border-white shadow-xl transition-all duration-700 group-hover:scale-105" />
                                    {lawyer.isVerified && (
                                        <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-2 rounded-xl border-4 border-white shadow-lg z-20">
                                            <ShieldCheck size={16} fill="currentColor" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 pt-1">
                                    <h1 className="text-3xl font-black text-navy-900 tracking-tight leading-none mb-2">{lawyer.name}</h1>
                                    <p className="text-[11px] text-gold-600 font-black mb-6 tracking-widest uppercase">{lawyer.title}</p>
                                    <div className="flex flex-wrap gap-2.5">
                                        <div className="flex items-center text-slate-500 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100 text-[9px] font-black uppercase tracking-widest">
                                            <MapPin size={12} className="text-gold-500 mr-2" /> {t('loc.' + lawyer.location)}
                                        </div>
                                        <div className="flex items-center text-slate-500 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100 text-[9px] font-black uppercase tracking-widest">
                                            <Clock size={12} className="text-gold-500 mr-2" /> {lawyer.experienceYears}Y EXP
                                        </div>
                                        <div className="flex items-center gap-2 bg-gold-50 px-3.5 py-2 rounded-xl border border-gold-100 text-gold-700 text-[9px] font-black uppercase tracking-widest">
                                            <Star size={12} className="fill-gold-500 text-gold-500" /> {lawyer.rating}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Executive Insight */}
                        <div className="bg-navy-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white/10 rounded-lg backdrop-blur-xl border border-white/10">
                                            <Sparkles size={14} className="text-gold-400" />
                                        </div>
                                        <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300">
                                            {searchCriteria?.term ? t('lawyer.personalizedMatch') : t('lawyer.aiInsight')}
                                        </h3>
                                    </div>
                                    <button onClick={handleFetchSummary} disabled={isGenerating} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all">
                                        <RefreshCw size={14} className={`text-slate-400 ${isGenerating ? 'animate-spin' : ''}`} />
                                    </button>
                                </div>
                                {isGenerating ? (
                                    <div className="space-y-3 animate-pulse">
                                        <div className="h-3 bg-white/10 rounded-lg w-full"></div>
                                        <div className="h-3 bg-white/10 rounded-lg w-3/4"></div>
                                        <p className="text-[8px] font-black text-gold-500 uppercase tracking-widest mt-4">
                                            {searchCriteria?.term ? `${t('lawyer.syncIntent')} "${searchCriteria.term}"...` : t('lawyer.analyzingRecord')}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="text-lg font-medium leading-relaxed italic text-slate-200">
                                        <Markdown content={dynamicSummary || lawyer.summary} className="text-white prose-invert" />
                                    </div>
                                )}
                                {!isGenerating && searchCriteria?.term && (
                                    <div className="mt-6 flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/10 w-fit">
                                        <div className="w-1 h-1 bg-green-500 rounded-full animate-ping"></div>
                                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">{t('lawyer.contextualMatch')}: "{searchCriteria.term}"</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Specialization Section */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-lg font-black text-navy-900 tracking-tight uppercase mb-8 flex items-center gap-3">
                                <div className="w-1 h-5 bg-gold-500 rounded-full"></div> {t('lawyer.expertise')}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {lawyer.specialization.map((spec) => (
                                    <div
                                        key={spec}
                                        className={`flex items-center gap-3 px-6 py-3 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest transition-all hover:scale-105 ring-1 ${SPEC_COLORS[spec] || SPEC_COLORS['Umum']}`}
                                    >
                                        <Gavel size={14} />
                                        {t('spec.' + spec)}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Biography */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
                            <h3 className="text-lg font-black text-navy-900 tracking-tight uppercase mb-8 flex items-center gap-3">
                                <div className="w-1 h-5 bg-gold-500 rounded-full"></div> {t('lawyer.biography')}
                            </h3>
                            <div className="prose-legal text-slate-600 text-sm leading-relaxed">
                                <Markdown content={lawyer.about} />
                            </div>
                        </div>

                        {/* Education & Languages */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-sm font-black text-navy-900 tracking-tight uppercase mb-6 flex items-center gap-3">
                                    <GraduationCap size={18} className="text-gold-500" /> {t('lawyer.education')}
                                </h3>
                                <div className="space-y-3">
                                    {lawyer.education.map((edu, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                                            <div className="w-1 h-1 bg-navy-900 rounded-full"></div> {edu}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
                                <h3 className="text-sm font-black text-navy-900 tracking-tight uppercase mb-6 flex items-center gap-3">
                                    <Languages size={18} className="text-gold-500" /> {t('lawyer.languages')}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {lawyer.languages.map((lang, i) => (
                                        <span key={i} className="px-4 py-2 bg-navy-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar Booking Widget */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-navy-900/5 border border-slate-100 sticky top-28 space-y-8 text-center">
                            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl border border-green-100 inline-flex items-center gap-2.5">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-[9px] font-black uppercase tracking-widest">{t('lawyer.readyForSession')}</span>
                            </div>

                            <div className="space-y-0.5">
                                <p className="text-slate-400 text-[8px] font-black uppercase tracking-[0.4em]">{t('lawyer.investmentFee')}</p>
                                <div className="flex items-baseline justify-center gap-1.5">
                                    <span className="text-base font-black text-slate-400">IDR</span>
                                    <span className="text-4xl font-black text-navy-900 tracking-tighter">{lawyer.hourlyRate.toLocaleString('id-ID')}</span>
                                    <span className="text-[10px] text-slate-400 font-bold uppercase">/hr</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={() => setShowBookingModal(true)}
                                    className="w-full bg-navy-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-gold-500 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group uppercase text-[10px] tracking-widest"
                                >
                                    <Zap size={16} fill="currentColor" className="text-gold-400 group-hover:text-white" /> {t('lawyer.bookMeeting')}
                                </button>

                                <button
                                    onClick={() => onOpenChat && onOpenChat(lawyer)}
                                    className="w-full bg-white border-2 border-slate-200 text-navy-900 font-black py-5 rounded-2xl shadow-sm hover:border-navy-900 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group uppercase text-[10px] tracking-widest"
                                >
                                    <Bot size={16} className="text-gold-500" /> {t('lawyer.chatAI')}
                                </button>
                            </div>

                            <div className="pt-8 border-t border-slate-50 space-y-5 text-left">
                                <div className="flex items-center gap-4">
                                    <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600"><Lock size={14} /></div>
                                    <div>
                                        <p className="text-[9px] font-black text-navy-900 uppercase tracking-widest leading-none">AES-256</p>
                                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">{t('lawyer.securityAES')}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-2.5 bg-green-50 rounded-xl text-green-600"><CreditCard size={14} /></div>
                                    <div>
                                        <p className="text-[9px] font-black text-navy-900 uppercase tracking-widest leading-none">Escrow Hold</p>
                                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-1">{t('lawyer.escrowHold')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* DETAILED BOOKING MODAL */}
            {showBookingModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-900/95 backdrop-blur-2xl">
                    <div className="bg-white rounded-[3.5rem] w-full max-w-2xl shadow-3xl overflow-hidden animate-fade-in-up flex flex-col max-h-[95vh] border border-white/10">
                        {/* Modal Header */}
                        <div className="bg-navy-900 p-8 flex justify-between items-center text-white shrink-0 relative">
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5">
                                <div className="h-full bg-gold-500 transition-all duration-700 ease-out" style={{ width: `${bookingSuccess ? 100 : (bookingStep / 3) * 100}%` }}></div>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-xl font-black tracking-tighter uppercase leading-none">{t('booking.reservation')}</h3>
                                <p className="text-gold-400 text-[10px] font-black uppercase mt-2 tracking-[0.3em] opacity-80">
                                    {bookingSuccess ? (language === 'zh' ? '预订成功' : language === 'en' ? 'Reservation Successful' : 'Reservasi Berhasil') : t('booking.stepOf').replace('{step}', bookingStep.toString())}
                                </p>
                            </div>
                            <button onClick={closeBookingModal} className="relative z-10 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all"><X size={20} /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-slate-50/30">
                            {bookingSuccess ? (
                                <div className="p-4 animate-fade-in-up">
                                    <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden mb-10">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16"></div>
                                        <div className="flex flex-col items-center text-center mb-10">
                                            <div className="w-20 h-20 bg-green-100 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner animate-bounce">
                                                <Check className="text-green-600" size={40} strokeWidth={3} />
                                            </div>
                                            <h4 className="text-3xl font-black text-navy-900 mb-2 tracking-tighter uppercase italic">{t('booking.successTitle')}</h4>
                                            <div className="flex items-center gap-2 text-slate-400 text-[9px] font-black uppercase tracking-widest">
                                                <ShieldCheck size={14} className="text-green-500" /> {t('booking.verifyVerified')}
                                            </div>
                                        </div>

                                        <div className="space-y-6 border-t border-dashed border-slate-200 pt-10">
                                            {/* Lawyer Summary */}
                                            <div className="bg-navy-950 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
                                                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                                                    <div className="relative">
                                                        <img src={lawyer.imageUrl} className="w-24 h-24 rounded-[2rem] object-cover border-4 border-white/20 shadow-2xl" />
                                                        <div className="absolute -bottom-2 -right-2 bg-blue-500 p-1.5 rounded-xl border-4 border-navy-950 shadow-lg"><ShieldCheck size={14} className="text-white" /></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-[9px] font-black text-gold-500 uppercase tracking-[0.4em] mb-2">{t('booking.partnerSelected')}</p>
                                                        <h5 className="text-white font-black text-2xl tracking-tighter leading-none mb-1">{lawyer.name}</h5>
                                                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{lawyer.title}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Booking Details Grid */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl group hover:border-gold-500/20 transition-all">
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div className="p-2 bg-slate-50 rounded-lg text-gold-600"><CalendarIcon size={14} /></div>
                                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{t('booking.sessionSchedule')}</p>
                                                    </div>
                                                    <p className="text-sm font-black text-navy-900 uppercase tracking-widest">{new Date(bookingDate).toLocaleDateString(language === 'id' ? 'id-ID' : language === 'zh' ? 'zh-CN' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                    <p className="text-xs font-black text-gold-600 mt-1 uppercase tracking-widest">{bookingTime} WIB • 60 {t('booking.min')}</p>
                                                </div>
                                                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl group hover:border-gold-500/20 transition-all">
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div className="p-2 bg-slate-50 rounded-lg text-blue-600"><Receipt size={14} /></div>
                                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{t('booking.paymentRincian')}</p>
                                                    </div>
                                                    <p className="text-sm font-black text-navy-900 uppercase tracking-tighter">ID: {generatedBookingId}</p>
                                                    <p className="text-xs font-black text-navy-950 mt-1 uppercase tracking-widest">{t('booking.paid')}: Rp {totalAmount.toLocaleString('id-ID')}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-10 p-8 bg-gold-50 rounded-[2.5rem] border border-gold-100 flex items-start gap-6">
                                            <div className="p-3 bg-white rounded-2xl shadow-sm text-gold-600 shrink-0"><Info size={24} /></div>
                                            <div className="text-left">
                                                <p className="text-[10px] font-black text-gold-900 uppercase tracking-widest mb-1">{t('booking.systemNotice')}</p>
                                                <p className="text-[10px] text-gold-700 leading-relaxed font-bold uppercase">{t('booking.noticeDesc').replace('{clientPhone}', clientPhone)}</p>
                                            </div>
                                        </div>

                                        <div className="mt-8 flex gap-3">
                                            <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-[9px] font-black text-slate-400 uppercase tracking-widest hover:bg-navy-900 hover:text-white transition-all shadow-sm">
                                                <FileDown size={14} /> {t('booking.downloadInvoice')}
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-[9px] font-black text-slate-400 uppercase tracking-widest hover:bg-navy-900 hover:text-white transition-all shadow-sm">
                                                <Smartphone size={14} /> {t('booking.resendWA')}
                                            </button>
                                        </div>
                                    </div>
                                    <button onClick={onBack} className="w-full bg-navy-900 text-white py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] shadow-xl hover:bg-gold-500 transition-all flex items-center justify-center gap-3 active:scale-95">
                                        <CheckCircle size={18} /> {t('booking.confirmClose')}
                                    </button>
                                </div>
                            ) : isProcessingPayment ? (
                                <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                                    <div className="relative mb-12">
                                        <div className="w-24 h-24 border-[10px] border-slate-100 border-t-gold-500 rounded-full animate-spin"></div>
                                        <ShieldEllipsis className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-500" size={32} />
                                    </div>
                                    <h3 className="text-2xl font-black text-navy-900 mb-2 tracking-tighter uppercase">{t('booking.processing')}</h3>
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] text-center max-w-xs leading-relaxed">{paymentStatus}</p>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    {/* STEP 1: DATE & TIME */}
                                    {bookingStep === 1 && (
                                        <div className="space-y-8 animate-fade-in">
                                            <div className="bg-white rounded-[3rem] p-8 shadow-xl border border-slate-100">
                                                <div className="flex items-center justify-between mb-8 px-4">
                                                    <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} className="p-3 hover:bg-slate-50 rounded-2xl transition-colors"><ChevronLeft size={20} /></button>
                                                    <h4 className="font-black text-navy-900 text-sm tracking-[0.3em] uppercase">{t('months.' + viewDate.getMonth())} {viewDate.getFullYear()}</h4>
                                                    <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} className="p-3 hover:bg-slate-50 rounded-2xl transition-colors"><ChevronRight size={20} /></button>
                                                </div>
                                                <div className="grid grid-cols-7 gap-2 place-items-center mb-4">
                                                    {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map(d => <span key={d} className="text-[9px] font-black text-slate-300 uppercase">{d}</span>)}
                                                    {renderCalendar()}
                                                </div>
                                            </div>
                                            <div className="space-y-4">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('booking.slotWaktu')}</p>
                                                <div className="grid grid-cols-4 gap-3">
                                                    {timeSlots.map(time => (
                                                        <button key={time} onClick={() => setBookingTime(time)} className={`py-3.5 rounded-2xl text-[10px] font-black border-2 transition-all ${bookingTime === time ? 'bg-navy-900 text-white border-navy-900 shadow-lg scale-105' : 'bg-white text-slate-500 border-slate-100 hover:border-gold-500'}`}>{time}</button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 2: CLIENT INFO */}
                                    {bookingStep === 2 && (
                                        <div className="space-y-6 animate-fade-in">
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('booking.nameLabel')}</label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                                        <User size={16} className="text-slate-300" />
                                                    </div>
                                                    <input
                                                        type="text" value={clientName}
                                                        onChange={(e) => handleInputChange('clientName', e.target.value)}
                                                        onBlur={(e) => handleBlur('clientName', e.target.value)}
                                                        placeholder="MISAL: BUDI SANTOSO"
                                                        className={`w-full pl-14 pr-8 py-5 bg-white border-2 rounded-[1.75rem] font-black text-xs text-navy-900 outline-none transition-all ${touched.clientName && formErrors.clientName ? 'border-red-500 bg-red-50/10' : (clientName.length >= 3 && /^[a-zA-Z\s,.]+$/.test(clientName)) ? 'border-gold-500 shadow-inner' : 'border-slate-100 focus:border-navy-900'}`}
                                                    />
                                                    {clientName.length >= 3 && /^[a-zA-Z\s,.]+$/.test(clientName) && <CheckCircle size={18} className="absolute right-6 top-5 text-gold-600" />}
                                                </div>
                                                {touched.clientName && formErrors.clientName && <p className="text-[9px] text-red-500 font-black uppercase tracking-wider mt-2 ml-4">{formErrors.clientName}</p>}
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('booking.emailLabel')}</label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                                        <Mail size={16} className="text-slate-300" />
                                                    </div>
                                                    <input
                                                        type="email" value={clientEmail}
                                                        onChange={(e) => handleInputChange('clientEmail', e.target.value)}
                                                        onBlur={(e) => handleBlur('clientEmail', e.target.value)}
                                                        placeholder="BUDI@EMAIL.COM"
                                                        className={`w-full pl-14 pr-8 py-5 bg-white border-2 rounded-[1.75rem] font-black text-xs text-navy-900 outline-none transition-all ${touched.clientEmail && formErrors.clientEmail ? 'border-red-500 bg-red-50/10' : isEmailValid(clientEmail) ? 'border-gold-500 shadow-inner' : 'border-slate-100 focus:border-navy-900'}`}
                                                    />
                                                    {isEmailValid(clientEmail) && <CheckCircle size={18} className="absolute right-6 top-5 text-gold-600" />}
                                                </div>
                                                {touched.clientEmail && formErrors.clientEmail && <p className="text-[9px] text-red-500 font-black uppercase tracking-wider mt-2 ml-4">{formErrors.clientEmail}</p>}
                                            </div>

                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('booking.waLabel')}</label>
                                                <div className="relative">
                                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                                        <Smartphone size={16} className="text-slate-300" />
                                                    </div>
                                                    <input
                                                        type="tel" value={clientPhone}
                                                        onChange={(e) => handleInputChange('clientPhone', e.target.value)}
                                                        onBlur={(e) => handleBlur('clientPhone', e.target.value)}
                                                        placeholder="081234567890"
                                                        className={`w-full pl-14 pr-8 py-5 bg-white border-2 rounded-[1.75rem] font-black text-xs text-navy-900 outline-none transition-all ${touched.clientPhone && formErrors.clientPhone ? 'border-red-500 bg-red-50/10' : /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/.test(clientPhone.replace(/[\s-]/g, '')) ? 'border-gold-500 shadow-inner' : 'border-slate-100 focus:border-navy-900'}`}
                                                    />
                                                    {/^(?:\+62|62|0)8[1-9][0-9]{7,10}$/.test(clientPhone.replace(/[\s-]/g, '')) && <CheckCircle size={18} className="absolute right-6 top-5 text-gold-600" />}
                                                </div>
                                                {touched.clientPhone && formErrors.clientPhone && <p className="text-[9px] text-red-500 font-black uppercase tracking-wider mt-2 ml-4">{formErrors.clientPhone}</p>}
                                            </div>

                                            <div className="space-y-1.5">
                                                <div className="flex justify-between items-center px-4">
                                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('booking.noteLabel')}</label>
                                                    <span className={`text-[9px] font-black uppercase tracking-widest ${bookingNote.length < 15 ? 'text-slate-300' : 'text-gold-600'}`}>{bookingNote.length}/15 {t('booking.character')}</span>
                                                </div>
                                                <textarea
                                                    value={bookingNote}
                                                    onChange={(e) => handleInputChange('bookingNote', e.target.value)}
                                                    onBlur={(e) => handleBlur('bookingNote', e.target.value)}
                                                    rows={4}
                                                    placeholder={t('booking.placeholderNote')}
                                                    className={`w-full px-8 py-6 bg-white border-2 rounded-[2rem] font-medium text-xs text-navy-900 outline-none resize-none transition-all ${touched.bookingNote && formErrors.bookingNote ? 'border-red-500 bg-red-50/10' : (bookingNote.length >= 15) ? 'border-gold-500 shadow-inner' : 'border-slate-100 focus:border-navy-900'}`}
                                                />
                                                {touched.bookingNote && formErrors.bookingNote && <p className="text-[9px] text-red-500 font-black uppercase tracking-wider mt-1 ml-4">{formErrors.bookingNote}</p>}
                                            </div>

                                            <div className="p-6 bg-navy-900 rounded-[2.5rem] flex items-start gap-5 shadow-2xl">
                                                <Lock className="text-gold-500 shrink-0" size={24} />
                                                <div>
                                                    <p className="text-[10px] font-black text-white uppercase tracking-widest mb-1">{t('booking.protocolActive')}</p>
                                                    <p className="text-[9px] text-slate-400 leading-relaxed font-bold uppercase">{t('booking.protocolDesc')}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 3: PAYMENT */}
                                    {bookingStep === 3 && (
                                        <div className="space-y-8 animate-fade-in">
                                            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 p-8 opacity-5 text-navy-900"><Receipt size={100} /></div>
                                                <h4 className="text-[10px] font-black text-navy-900 uppercase tracking-[0.4em] mb-8 border-l-4 border-gold-500 pl-4">{t('booking.invoiceTitle')}</h4>
                                                <div className="space-y-4">
                                                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                                                        <span>{t('booking.consProLegal')}</span>
                                                        <span className="text-navy-900">Rp {lawyerFee.toLocaleString('id-ID')}</span>
                                                    </div>
                                                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                                                        <span>{t('booking.platformFee')}</span>
                                                        <span className="text-navy-900">Rp {platformFee.toLocaleString('id-ID')}</span>
                                                    </div>
                                                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase">
                                                        <span>{t('booking.tax')}</span>
                                                        <span className="text-navy-900">Rp {taxAmount.toLocaleString('id-ID')}</span>
                                                    </div>
                                                    <div className="pt-6 border-t-2 border-dashed border-slate-100 flex justify-between items-baseline">
                                                        <span className="text-xs font-black text-navy-900 uppercase tracking-widest">{t('booking.total')}</span>
                                                        <span className="text-3xl font-black text-gold-600 tracking-tighter">Rp {totalAmount.toLocaleString('id-ID')}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('booking.gatewayLabel')}</p>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {PAYMENT_METHODS.map(m => (
                                                        <button key={m.id} onClick={() => setSelectedPayment(m.id)} className={`p-6 border-2 rounded-[2rem] flex flex-col items-center gap-3 transition-all duration-300 ${selectedPayment === m.id ? 'border-navy-900 bg-navy-50 scale-[1.03] shadow-xl' : 'bg-white border-slate-50 hover:border-gold-500/30'}`}>
                                                            <div className="p-3 bg-white rounded-2xl shadow-sm">{m.icon}</div>
                                                            <div className="text-center">
                                                                <span className="text-[10px] font-black uppercase tracking-widest text-navy-900 block">{m.name}</span>
                                                                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tight">{m.desc}</span>
                                                            </div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <label className="flex items-start gap-4 cursor-pointer p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group transition-colors hover:border-gold-500/20">
                                                <input type="checkbox" checked={agreedToTerms} onChange={() => setAgreedToTerms(!agreedToTerms)} className="w-5 h-5 mt-1 rounded-lg border-slate-300 accent-navy-900 shrink-0" />
                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                                                    {t('booking.terms')}
                                                </span>
                                            </label>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {!bookingSuccess && !isProcessingPayment && (
                            <div className="p-10 border-t bg-white flex gap-4 shrink-0 px-12">
                                {bookingStep > 1 && (
                                    <button
                                        onClick={() => setBookingStep(bookingStep - 1)}
                                        className="flex-1 py-5 bg-slate-50 text-slate-400 border border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:text-navy-900 hover:bg-slate-100 transition-all"
                                    >
                                        {t('auth.prevBtn')}
                                    </button>
                                )}
                                <button
                                    disabled={
                                        (bookingStep === 1 && (!bookingDate || !bookingTime)) ||
                                        (bookingStep === 2 && !isStep2Valid()) ||
                                        (bookingStep === 3 && (!selectedPayment || !agreedToTerms))
                                    }
                                    onClick={() => bookingStep < 3 ? setBookingStep(bookingStep + 1) : handleBookingSubmit()}
                                    className="flex-[2.5] bg-navy-900 text-white py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] hover:bg-gold-500 transition-all disabled:opacity-30 shadow-[0_15px_30px_-10px_rgba(15,23,42,0.3)] active:scale-95 flex items-center justify-center gap-3"
                                >
                                    {bookingStep === 3 ? (
                                        <><ShieldCheck size={18} /> {t('booking.payNow')}</>
                                    ) : (
                                        <>{bookingStep === 2 ? t('booking.nextToPayment') : t('booking.chooseSlot')} <ChevronRightIcon size={18} /></>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LawyerDetail;
