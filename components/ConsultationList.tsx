
import React, { useState } from 'react';
import { Booking } from '../types';
import { MOCK_LAWYERS } from '../constants';
import {
    Calendar, Clock, MessageSquare, Video, CheckCircle,
    Search, User, FileText, XCircle, ArrowRight,
    ShieldCheck, Wallet, Sparkles, Filter, ChevronRight,
    AlertCircle, History, LayoutDashboard
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ConsultationListProps {
    bookings: Booking[];
    onSelectConsultation: (booking: Booking) => void;
    onBack: () => void;
    user?: any;
}

const ConsultationList: React.FC<ConsultationListProps> = ({ bookings, onSelectConsultation, onBack, user }) => {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState<'UPCOMING' | 'HISTORY'>('UPCOMING');
    const [searchTerm, setSearchTerm] = useState('');

    const getLawyerData = (lawyerId: string) => {
        return MOCK_LAWYERS.find(l => l.id === lawyerId) || MOCK_LAWYERS[0];
    };

    const filteredBookings = bookings.filter(b => {
        const matchesTab = activeTab === 'UPCOMING'
            ? (b.status === 'CONFIRMED' || b.status === 'PENDING')
            : (b.status === 'COMPLETED' || b.status === 'CANCELLED');
        const matchesSearch = b.lawyerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.id.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const stats = {
        total: bookings.length,
        upcoming: bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING').length,
        completed: bookings.filter(b => b.status === 'COMPLETED').length
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'CONFIRMED':
                return { label: t('dash.statusSiap'), color: 'text-green-600 bg-green-50 border-green-100', icon: <CheckCircle size={12} /> };
            case 'PENDING':
                return { label: t('dash.statusWait'), color: 'text-amber-600 bg-amber-50 border-amber-100', icon: <Clock size={12} /> };
            case 'COMPLETED':
                return { label: t('dash.statusDone'), color: 'text-blue-600 bg-blue-50 border-blue-100', icon: <ShieldCheck size={12} /> };
            case 'CANCELLED':
                return { label: t('dash.statusCancel'), color: 'text-red-600 bg-red-50 border-red-100', icon: <XCircle size={12} /> };
            default:
                return { label: status, color: 'text-slate-600 bg-slate-50 border-slate-100', icon: <AlertCircle size={12} /> };
        }
    };

    const formatMonth = (dateStr: string) => {
        const date = new Date(dateStr);
        const monthIndex = date.getMonth();
        return t(`months.${monthIndex}`);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] pt-32 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6">

                {/* Page Header & Stats Dashboard */}
                <header className="mb-12 animate-fade-in">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
                        <div>
                            <div className="flex items-center gap-3 text-gold-600 mb-4 font-black uppercase tracking-[0.3em] text-[10px]">
                                <LayoutDashboard size={14} /> {t('dash.clientTitle')}
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-navy-950 tracking-tighter leading-none">
                                {t('dash.hello').replace('{name}', user?.name?.split(' ')[0] || (language === 'zh' ? '客户' : language === 'en' ? 'Client' : 'Klien'))} <br /> <span className="text-gold-500">{t('dash.agenda')}</span>
                            </h1>
                        </div>

                        <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
                            {[
                                { label: t('dash.totalSesi'), val: stats.total, color: 'navy' },
                                { label: t('dash.akanDatang'), val: stats.upcoming, color: 'gold' },
                                { label: t('dash.telahSelesai'), val: stats.completed, color: 'blue' }
                            ].map((s, i) => (
                                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm min-w-[120px]">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
                                    <p className={`text-2xl font-black ${s.color === 'gold' ? 'text-gold-600' : 'text-navy-950'}`}>{s.val}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Filter & Tab Bar */}
                    <div className="bg-white p-3 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full md:w-auto">
                            <button
                                onClick={() => setActiveTab('UPCOMING')}
                                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'UPCOMING' ? 'bg-navy-950 text-white shadow-lg' : 'text-slate-400 hover:text-navy-900'}`}
                            >
                                <Calendar size={14} /> {t('dash.jadwalAktif')}
                            </button>
                            <button
                                onClick={() => setActiveTab('HISTORY')}
                                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'HISTORY' ? 'bg-navy-950 text-white shadow-lg' : 'text-slate-400 hover:text-navy-900'}`}
                            >
                                <History size={14} /> {t('dash.riwayatSesi')}
                            </button>
                        </div>

                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute top-4 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder={t('dash.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border-transparent rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-gold-500/10 focus:border-gold-500 transition-all text-xs font-bold text-navy-950 placeholder:text-slate-400"
                            />
                        </div>
                    </div>
                </header>

                {/* List Content */}
                {filteredBookings.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 animate-fade-in-up">
                        {filteredBookings.map((booking) => {
                            const lawyer = getLawyerData(booking.lawyerId);
                            const status = getStatusConfig(booking.status);

                            return (
                                <div key={booking.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(15,23,42,0.08)] transition-all duration-500 overflow-hidden group">
                                    <div className="flex flex-col lg:flex-row">
                                        {/* Date Column */}
                                        <div className="bg-slate-50 lg:w-48 p-10 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-2 opacity-5 text-navy-900"><Calendar size={80} /></div>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">{formatMonth(booking.date)}</span>
                                            <span className="text-5xl font-black text-navy-950 tracking-tighter">{booking.date.split('-')[2]}</span>
                                            <span className="text-[10px] font-black text-gold-600 uppercase tracking-widest mt-2">{new Date(booking.date).getFullYear()}</span>
                                        </div>

                                        {/* Detail Content */}
                                        <div className="flex-1 p-10 flex flex-col md:flex-row justify-between gap-10">
                                            <div className="flex-1 space-y-6">
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <div className={`flex items-center gap-2 px-4 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-widest ${status.color}`}>
                                                        {status.icon} {status.label}
                                                    </div>
                                                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-navy-950 text-white text-[9px] font-black uppercase tracking-widest shadow-lg">
                                                        <Video size={12} className="text-gold-400" /> Video Call
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-6">
                                                    <div className="relative shrink-0">
                                                        <img src={lawyer.imageUrl} alt={lawyer.name} className="w-20 h-20 rounded-3xl object-cover border-4 border-white shadow-xl" />
                                                        <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1.5 rounded-xl border-2 border-white shadow-lg">
                                                            <ShieldCheck size={12} fill="currentColor" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-2xl font-black text-navy-900 tracking-tight leading-none mb-2 group-hover:text-gold-600 transition-colors">{booking.lawyerName}</h3>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{lawyer.title}</p>
                                                        <div className="flex items-center gap-6">
                                                            <div className="flex items-center gap-2 text-slate-500 font-bold text-xs">
                                                                <Clock size={16} className="text-gold-500" /> {booking.time} {(language === 'en' || language === 'zh') ? '' : 'WIB'}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-slate-500 font-bold text-xs">
                                                                <FileText size={16} className="text-gold-500" /> {booking.id}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-col justify-between items-end gap-6 md:min-w-[200px]">
                                                <div className="text-right">
                                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('lawyer.investmentFee')}</p>
                                                    <div className="flex items-baseline justify-end gap-1.5">
                                                        <span className="text-[10px] font-black text-slate-400">IDR</span>
                                                        <span className="text-2xl font-black text-navy-950 tracking-tighter">{(booking.amount / 1000).toLocaleString('id-ID')}k</span>
                                                    </div>
                                                </div>

                                                {booking.status === 'CONFIRMED' ? (
                                                    <button
                                                        onClick={() => onSelectConsultation(booking)}
                                                        className="w-full bg-navy-950 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-[0_15px_30px_-10px_rgba(15,23,42,0.3)] hover:bg-gold-500 transition-all flex items-center justify-center gap-3 transform group-hover:-translate-y-1 active:scale-95"
                                                    >
                                                        <Video size={16} /> {t('dash.enterRoom')}
                                                    </button>
                                                ) : booking.status === 'COMPLETED' ? (
                                                    <button className="w-full bg-slate-50 text-slate-500 border border-slate-200 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-navy-900 hover:text-white transition-all flex items-center justify-center gap-3">
                                                        <FileText size={16} /> {t('dash.viewSummary')}
                                                    </button>
                                                ) : (
                                                    <div className="w-full px-6 py-4 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                                                        <span className="text-[9px] font-black text-amber-700 uppercase tracking-widest">{t('dash.processingLink')}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    /* Enhanced Empty State */
                    <div className="py-32 text-center bg-white rounded-[4rem] border-2 border-dashed border-slate-200 animate-fade-in">
                        <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <Calendar size={40} className="text-slate-200" />
                        </div>
                        <h3 className="text-2xl font-black text-navy-900 tracking-tight uppercase mb-2">{t('dash.emptyTitle')}</h3>
                        <p className="text-slate-400 text-sm font-medium mb-10 max-w-sm mx-auto leading-relaxed">
                            {t('dash.emptyDesc')}
                        </p>
                        <button
                            onClick={() => onBack()}
                            className="inline-flex items-center gap-3 px-10 py-5 bg-navy-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl shadow-navy-900/20 hover:bg-gold-500 transition-all active:scale-95"
                        >
                            {t('dash.startSearch')} <ArrowRight size={16} />
                        </button>
                    </div>
                )}

                {/* Global Support Info */}
                <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 p-10 bg-navy-900 rounded-[3rem] text-white relative overflow-hidden shadow-3xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-[80px]"></div>
                    <div className="flex items-center gap-6 relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-gold-500">
                            <AlertCircle size={28} />
                        </div>
                        <div>
                            <p className="font-black text-lg tracking-tight uppercase italic">{t('dash.supportTitle')}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('dash.supportDesc')}</p>
                        </div>
                    </div>
                    <button className="px-10 py-5 bg-white text-navy-950 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-gold-500 hover:text-white transition-all relative z-10 active:scale-95 shadow-xl">
                        {t('dash.contactSupport')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConsultationList;
