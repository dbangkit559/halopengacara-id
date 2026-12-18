
import React, { useState, useEffect } from 'react';
import { Booking, LawyerRegistration, Article, Lawyer } from '../types';
import { generateLawyerSummary } from '../services/geminiService';
import {
    Users, Calendar, CheckCircle, FileText, Search, ShieldCheck, X, Eye, TrendingUp,
    BarChart3, Wallet, ArrowUpRight, LayoutGrid, Newspaper, Settings, Star, AlertCircle,
    Sparkles, Loader2, Edit3, ShieldAlert, Zap, Globe, MessageSquare, Activity,
    ChevronRight, BrainCircuit, Filter, Clock, XCircle, MoreVertical, ExternalLink,
    MapPin, DollarSign, GraduationCap, Languages, ArrowLeft, Send, Database
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../services/supabase';
import { MOCK_LAWYERS, MOCK_ARTICLES, MOCK_BOOKINGS, MOCK_SERVICES } from '../constants';

interface AdminDashboardProps {
    bookings: Booking[];
    registrations: LawyerRegistration[];
    articles: Article[];
    lawyers: Lawyer[];
    clients: any[];
    onUpdateBooking: (id: string, status: Booking['status']) => void;
    onUpdateRegistration: (id: string, status: LawyerRegistration['status']) => void;
    onUpdateArticle: (id: string, status: Article['status']) => void;
    onToggleLawyerFeature: (id: string) => void;
    onUpdateLawyer: (lawyer: Lawyer) => void;
    onUpdateClient?: (id: string, status: 'APPROVED' | 'REJECTED') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
    bookings = [], registrations = [], articles = [], lawyers = [], clients = [],
    onUpdateBooking, onUpdateRegistration, onUpdateArticle, onToggleLawyerFeature, onUpdateLawyer, onUpdateClient
}) => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<'overview' | 'lawyers' | 'bookings' | 'articles' | 'clients'>('overview');
    const [searchTerm, setSearchTerm] = useState('');

    const [editingLawyer, setEditingLawyer] = useState<Lawyer | null>(null);
    const [viewingRegistration, setViewingRegistration] = useState<any | null>(null);
    const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
    const [aiProgress, setAiProgress] = useState(0);
    const [aiStatus, setAiStatus] = useState('');
    const [isSeeding, setIsSeeding] = useState(false);

    const pendingBookings = bookings.filter(b => b.status === 'PENDING');
    const pendingRegs = registrations.filter(r => r.status === 'PENDING');
    const pendingArticles = articles.filter(a => a.status === 'DRAFT');
    const pendingClients = clients.filter(c => c.status === 'PENDING');
    const totalRevenue = bookings.filter(b => b.status === 'COMPLETED').reduce((acc, b) => acc + (b.amount || 0), 0);

    const handleGenerateAI = async () => {
        if (!editingLawyer) return;

        setIsGeneratingSummary(true);
        setAiProgress(10);
        setAiStatus('Menganalisis biografi...');

        try {
            const interval = setInterval(() => {
                setAiProgress(prev => Math.min(prev + 15, 90));
            }, 600);

            const summary = await generateLawyerSummary(editingLawyer);

            clearInterval(interval);
            setAiProgress(100);
            setAiStatus('Penyempurnaan selesai.');

            setTimeout(() => {
                setEditingLawyer({ ...editingLawyer, summary });
                setIsGeneratingSummary(false);
                setAiProgress(0);
            }, 500);
        } catch (error) {
            console.error(error);
            setIsGeneratingSummary(false);
        }
    };

    const handleSaveLawyer = () => {
        if (editingLawyer) {
            onUpdateLawyer(editingLawyer);
            setEditingLawyer(null);
        }
    };

    const handleSeedDatabase = async () => {
        if (!supabase) {
            alert("Supabase belum dikonfigurasi!");
            return;
        }

        if (!confirm("⚠️ PERINGATAN: Ini akan mengupload data MOCK/DUMMY ke database Supabase Anda. Lanjutkan?")) {
            return;
        }

        setIsSeeding(true);
        try {
            // 1. Seed Lawyers
            const { error: errLawyers } = await supabase.from('lawyers').upsert(MOCK_LAWYERS, { onConflict: 'id' });
            if (errLawyers) throw errLawyers;
            console.log("Lawyers seeded");

            // 2. Seed Articles
            const { error: errArticles } = await supabase.from('articles').upsert(MOCK_ARTICLES, { onConflict: 'id' });
            if (errArticles) throw errArticles;
            console.log("Articles seeded");

            // 3. Seed Bookings
            const { error: errBookings } = await supabase.from('bookings').upsert(MOCK_BOOKINGS, { onConflict: 'id' });
            if (errBookings) throw errBookings;
            console.log("Bookings seeded");

            // 4. Seed Dummy Clients if needed (Optional, usually we register them)
            // But let's verify existing clients from props or create dummy ones if empty
            if (clients.length === 0) {
                const MOCK_CLIENTS = [
                    { id: 'C001', name: 'Budi Santoso', email: 'budi.santoso@email.com', password: 'client123', status: 'PENDING', role: 'CLIENT' },
                    { id: 'C002', name: 'Sari Wijaya', email: 'sari.wijaya@email.com', password: 'client123', status: 'APPROVED', role: 'CLIENT' }
                ];
                const { error: errClients } = await supabase.from('clients').upsert(MOCK_CLIENTS, { onConflict: 'id' });
                if (errClients) throw errClients;
                console.log("Clients seeded");
            }

            alert("✅ Database Seeded Successfully! Refresh halaman untuk melihat data.");
            window.location.reload();

        } catch (error: any) {
            console.error("Seeding error:", error);
            alert("Gagal upload data: " + error.message);
        } finally {
            setIsSeeding(false);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'COMPLETED':
            case 'APPROVED':
            case 'PUBLISHED':
                return <span className="bg-green-50 text-green-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-green-100">Success</span>;
            case 'PENDING':
            case 'DRAFT':
                return <span className="bg-yellow-50 text-yellow-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-yellow-100">Pending</span>;
            case 'CANCELLED':
            case 'REJECTED':
                return <span className="bg-red-50 text-red-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-red-100">Failed</span>;
            default:
                return <span className="bg-slate-50 text-slate-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-slate-100">{status}</span>;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-28 pb-16 flex font-sans">
            {/* Sidebar */}
            <aside className="w-80 bg-navy-900 text-white h-[calc(100vh-10rem)] fixed left-6 top-32 hidden lg:flex flex-col pt-12 px-8 pb-10 shadow-[0_32px_64px_-16px_rgba(15,23,42,0.5)] z-30 rounded-[3rem] border border-white/5">
                <div className="mb-12">
                    <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 pl-2">System Admin</h2>
                    <nav className="space-y-3">
                        {[
                            { id: 'overview', icon: <Activity size={20} />, label: t('adminDash.overview') },
                            { id: 'clients', icon: <ShieldCheck size={20} />, label: t('adminDash.clients') },
                            { id: 'lawyers', icon: <Users size={20} />, label: t('adminDash.lawyers') },
                            { id: 'bookings', icon: <Calendar size={20} />, label: t('adminDash.bookings') },
                            { id: 'articles', icon: <Newspaper size={20} />, label: t('adminDash.articles') },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as any)}
                                className={`w-full flex items-center gap-5 px-6 py-5 rounded-2xl transition-all duration-500 group relative overflow-hidden ${activeTab === item.id ? 'bg-gold-500 text-white shadow-2xl shadow-gold-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                            >
                                <span className={`transition-transform duration-500 ${activeTab === item.id ? 'scale-110' : 'group-hover:translate-x-1'}`}>{item.icon}</span>
                                <span className="font-black text-[11px] uppercase tracking-widest">{item.label}</span>
                                {item.id === 'bookings' && pendingBookings.length > 0 && (
                                    <span className="absolute right-6 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-bounce">{pendingBookings.length}</span>
                                )}
                                {item.id === 'clients' && pendingClients.length > 0 && (
                                    <span className="absolute right-6 bg-blue-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-bounce">{pendingClients.length}</span>
                                )}
                                {item.id === 'lawyers' && pendingRegs.length > 0 && (
                                    <span className="absolute right-6 bg-gold-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-bounce">{pendingRegs.length}</span>
                                )}
                                {item.id === 'articles' && pendingArticles.length > 0 && (
                                    <span className="absolute right-6 bg-yellow-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black">{pendingArticles.length}</span>
                                )}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto space-y-4">
                    <div className="bg-gradient-to-br from-white/10 to-transparent p-6 rounded-[2rem] border border-white/5">
                        <p className="text-[9px] font-black text-gold-400 uppercase tracking-widest mb-3">AI Engine Level 3</p>
                        <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_12px_rgba(34,197,94,0.8)] animate-pulse"></div>
                            <span className="text-[11px] font-black text-white">READY FOR SUMMARY</span>
                        </div>
                    </div>

                    <button
                        onClick={handleSeedDatabase}
                        disabled={isSeeding}
                        className="w-full py-4 rounded-xl bg-gold-500 text-navy-900 shadow-lg text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-navy-900 transition-all flex items-center justify-center gap-2"
                    >
                        {isSeeding ? <Loader2 className="animate-spin" size={14} /> : <Database size={14} />} {t('adminDash.uploadData')}
                    </button>

                    <button
                        onClick={() => {
                            if (confirm("Hapus semua data (Klien, Advokat, Sesi) dan reset ke data awal?")) {
                                localStorage.clear();
                                window.location.reload();
                            }
                        }}
                        className="w-full py-4 rounded-xl border border-red-500/30 text-red-400 text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                    >
                        {t('adminDash.resetCache')}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 lg:ml-96 px-12 pt-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                    <div className="animate-fade-in">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="w-1.5 h-10 bg-gradient-to-b from-navy-900 to-navy-800 rounded-full shadow-lg"></div>
                            <h1 className="text-5xl font-black text-navy-900 tracking-tighter capitalize leading-none">
                                {activeTab === 'overview' ? t('adminDash.mainSummary') : activeTab === 'clients' ? t('adminDash.clients') : activeTab === 'lawyers' ? t('adminDash.lawyers') : activeTab === 'bookings' ? t('adminDash.sessionManagement') : t('adminDash.contentModeration')}
                            </h1>
                        </div>
                        <p className="text-slate-400 font-black tracking-[0.3em] text-[10px] uppercase ml-6">
                            Halopengacara.id Control Center • {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute top-4.5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder={t('adminDash.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-16 pr-10 py-5 bg-white border border-slate-100 rounded-[2rem] outline-none w-96 shadow-sm focus:ring-[12px] focus:ring-navy-900/5 focus:border-navy-900 transition-all font-bold text-navy-900 placeholder:text-slate-300"
                            />
                        </div>
                    </div>
                </header>

                {/* Tab Contents */}
                <div className="space-y-12">
                    {activeTab === 'overview' && (
                        <div className="animate-fade-in space-y-16">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                {[
                                    { label: t('adminDash.platformGMV'), val: `Rp ${(totalRevenue / 1000000).toFixed(1)}M`, icon: <Wallet />, color: 'blue', grow: '+14%' },
                                    { label: t('adminDash.activeLawyers'), val: lawyers.length, icon: <Users />, color: 'gold', grow: '+5 Baru' },
                                    { label: t('adminDash.regClients'), val: clients.length, icon: <ShieldCheck />, color: 'green', grow: 'Aktif' },
                                    { label: t('adminDash.totalOrders'), val: bookings.length, icon: <TrendingUp />, color: 'red', grow: 'Trending' },
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500 cursor-pointer">
                                        <div className="flex justify-between items-start mb-8 relative z-10">
                                            <div className={`p-5 rounded-[1.5rem] shadow-inner ${stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                                                stat.color === 'gold' ? 'bg-gold-50 text-gold-600' :
                                                    stat.color === 'green' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                }`}>{stat.icon}</div>
                                            <span className={`text-[9px] font-black px-3 py-1.5 rounded-full border ${stat.color === 'blue' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                stat.color === 'gold' ? 'bg-gold-50 text-gold-600 border-gold-100' :
                                                    stat.color === 'green' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                                                }`}>{stat.grow}</span>
                                        </div>
                                        <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                                        <h4 className="text-3xl font-black text-navy-900 tracking-tighter">{stat.val}</h4>
                                        <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-20 group-hover:scale-150 transition-all duration-700 ${stat.color === 'blue' ? 'bg-blue-400' :
                                            stat.color === 'gold' ? 'bg-gold-400' :
                                                stat.color === 'green' ? 'bg-green-400' : 'bg-red-400'
                                            }`}></div>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Activity Mini-Dashboard */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                    <div className="p-12 border-b flex justify-between items-center bg-slate-50/20">
                                        <div>
                                            <h3 className="font-black text-navy-900 uppercase tracking-[0.3em] text-xs">{t('adminDash.newLawyerReg')}</h3>
                                            <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Antrean Verifikasi NIA & BAS</p>
                                        </div>
                                        <button onClick={() => setActiveTab('lawyers')} className="text-[9px] text-gold-600 font-black uppercase tracking-widest border-2 border-gold-100 px-6 py-2.5 rounded-full hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all">{t('adminDash.manageLawyers')}</button>
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        {pendingRegs.slice(0, 4).map(r => (
                                            <div key={r.id} className="p-12 flex items-center justify-between hover:bg-slate-50/50 transition-all duration-500 group">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-20 h-20 rounded-[2rem] bg-navy-900 flex items-center justify-center font-black text-gold-400 text-3xl shadow-2xl group-hover:rotate-6 transition-transform">{r.name.charAt(0)}</div>
                                                    <div>
                                                        <p className="font-black text-navy-900 text-xl tracking-tight">{r.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">NIA: {r.nia}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => setViewingRegistration(r)}
                                                    className="px-8 py-4 px-10 rounded-2xl bg-navy-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold-500 hover:shadow-2xl hover:shadow-gold-500/30 transition-all duration-500 flex items-center gap-3 group active:scale-95"
                                                >
                                                    <Eye size={16} className="group-hover:scale-110 transition-transform" /> {t('adminDash.viewProfile')}
                                                </button>
                                            </div>
                                        ))}
                                        {pendingRegs.length === 0 && <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">Semua Pendaftar Telah Diproses</div>}
                                    </div>
                                </div>

                                <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                    <div className="p-12 border-b flex justify-between items-center bg-slate-50/20">
                                        <div>
                                            <h3 className="font-black text-navy-900 uppercase tracking-[0.3em] text-xs">{t('adminDash.newClientReg')}</h3>
                                            <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Pendaftaran via Portal Klien</p>
                                        </div>
                                        <button onClick={() => setActiveTab('clients')} className="text-[9px] text-gold-600 font-black uppercase tracking-widest border-2 border-gold-100 px-6 py-2.5 rounded-full hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all">{t('adminDash.viewAll')}</button>
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        {clients.slice(-4).reverse().map(c => (
                                            <div key={c.id} className="p-10 flex items-center justify-between hover:bg-slate-50/50 transition-all duration-500">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 flex items-center justify-center text-navy-900"><Users size={24} /></div>
                                                    <div>
                                                        <p className="font-black text-navy-900 text-lg tracking-tight">{c.name}</p>
                                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{c.email}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${c.status === 'APPROVED' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{c.status === 'APPROVED' ? 'Verified' : 'Pending'}</span>
                                                </div>
                                            </div>
                                        ))}
                                        {clients.length === 0 && <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">Belum Ada Klien Terdaftar</div>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'clients' && (
                        <div className="animate-fade-in space-y-12">
                            {/* Pending Requests */}
                            <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                <div className="p-12 border-b flex justify-between items-center bg-blue-50/20">
                                    <div>
                                        <h3 className="font-black text-navy-900 uppercase tracking-[0.3em] text-xs">{t('adminDash.newClientReg')}</h3>
                                        <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Antrean Verifikasi Profil Pengguna Baru</p>
                                    </div>
                                    <span className="bg-blue-600 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">{pendingClients.length} Menunggu</span>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {pendingClients.map(c => (
                                        <div key={c.id} className="p-10 flex items-center justify-between hover:bg-slate-50/50 transition-all">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-16 rounded-2xl bg-navy-900 text-white flex items-center justify-center font-black text-2xl">{c.name.charAt(0)}</div>
                                                <div>
                                                    <p className="font-black text-navy-900 text-lg tracking-tight">{c.name}</p>
                                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{c.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button
                                                    onClick={() => onUpdateClient?.(c.id, 'APPROVED')}
                                                    className="px-10 py-5 rounded-2xl bg-green-500 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-green-600 hover:shadow-2xl hover:shadow-green-500/40 transition-all duration-500 flex items-center gap-3 active:scale-95"
                                                >
                                                    <CheckCircle size={16} /> {t('adminDash.approve')}
                                                </button>
                                                <button
                                                    onClick={() => onUpdateClient?.(c.id, 'REJECTED')}
                                                    className="px-10 py-5 rounded-2xl bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-100 transition-all duration-500 flex items-center gap-3 active:scale-95"
                                                >
                                                    <X size={16} /> {t('adminDash.reject')}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {pendingClients.length === 0 && <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">{t('adminDash.noNewRequests')}</div>}
                                </div>
                            </div>

                            {/* Approved Table */}
                            <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                <div className="p-12 border-b bg-slate-50/20 text-xs font-black uppercase tracking-widest">{t('adminDash.clientDatabase')}</div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50/50">
                                            <tr className="border-b border-slate-100">
                                                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {clients.filter(c => c.status === 'APPROVED' || !c.status).map(c => (
                                                <tr key={c.id} className="hover:bg-slate-50/50 transition-all">
                                                    <td className="px-12 py-8 flex items-center gap-4">
                                                        <div className="w-10 h-10 rounded-lg bg-slate-100 text-navy-900 flex items-center justify-center font-black">{c.name.charAt(0)}</div>
                                                        <span className="font-bold text-navy-900">{c.name}</span>
                                                    </td>
                                                    <td className="px-12 py-8 text-xs text-slate-500 font-medium">{c.email}</td>
                                                    <td className="px-12 py-8 text-right"><button className="p-2 text-slate-300 hover:text-navy-900 transition-all"><MoreVertical size={16} /></button></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'lawyers' && (
                        <div className="animate-fade-in space-y-12">
                            {/* Pending Requests */}
                            <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                <div className="p-12 border-b flex justify-between items-center bg-gold-50/20">
                                    <h3 className="font-black text-navy-900 uppercase tracking-[0.3em] text-xs">{t('adminDash.newLawyerReg')}</h3>
                                    <span className="bg-gold-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">{pendingRegs.length} Menunggu</span>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {pendingRegs.map(r => (
                                        <div key={r.id} className="p-12 flex items-center justify-between hover:bg-slate-50/50 transition-all">
                                            <div className="flex items-center gap-8">
                                                <div className="w-20 h-20 rounded-[2rem] bg-navy-900 flex items-center justify-center font-black text-gold-400 text-3xl shadow-xl">{r.name.charAt(0)}</div>
                                                <div>
                                                    <p className="font-black text-navy-900 text-xl tracking-tight">{r.name}</p>
                                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">NIA: {r.nia} • {r.specialization}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => setViewingRegistration(r)}
                                                className="px-12 py-5 rounded-2xl bg-navy-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold-500 hover:shadow-2xl hover:shadow-gold-500/40 transition-all duration-500 flex items-center gap-4 group active:scale-95 border-2 border-transparent hover:border-gold-400"
                                            >
                                                <ShieldCheck size={18} className="text-gold-400 group-hover:text-white transition-colors" />
                                                {t('adminDash.verifyBerkas')}
                                                <ChevronRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Active Directory */}
                            <div className="bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                                <div className="p-12 border-b bg-slate-50/20 text-xs font-black uppercase tracking-widest">{t('adminDash.lawyers')}</div>
                                <div className="divide-y divide-slate-100">
                                    {lawyers.map(l => (
                                        <div key={l.id} className="p-10 flex items-center justify-between hover:bg-slate-50/50 transition-all group">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center relative overflow-hidden">
                                                    {l.imageUrl ? <img src={l.imageUrl} className="w-full h-full object-cover" /> : <Users size={24} className="text-navy-950" />}
                                                </div>
                                                <div>
                                                    <p className="font-black text-navy-900 text-lg tracking-tight">{l.name}</p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{l.title}</p>
                                                    <div className="mt-2 flex items-center gap-3">
                                                        <span className="text-[8px] font-black px-2 py-0.5 bg-blue-50 text-blue-600 rounded border border-blue-100 uppercase tracking-tighter">User: {l.username || 'N/A'}</span>
                                                        <span className="text-[8px] font-black px-2 py-0.5 bg-purple-50 text-purple-600 rounded border border-purple-100 uppercase tracking-tighter">Pass: {l.password || '••••'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button onClick={() => setEditingLawyer(l)} className="p-4 rounded-xl bg-slate-50 text-slate-400 hover:text-navy-950 transition-all"><Edit3 size={18} /></button>
                                                <button onClick={() => onToggleLawyerFeature(l.id)} className={`p-4 rounded-xl transition-all ${l.isFeatured ? 'bg-gold-50 text-gold-600' : 'bg-slate-50 text-slate-400'}`}><Zap size={18} fill={l.isFeatured ? "currentColor" : "none"} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="animate-fade-in bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                            <div className="p-12 border-b bg-slate-50/20 text-xs font-black uppercase tracking-widest">Manajemen Sesi</div>
                            <div className="divide-y divide-slate-100">
                                {bookings.map(b => (
                                    <div key={b.id} className="p-10 flex items-center justify-between hover:bg-slate-50/50 transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 rounded-[1.5rem] bg-slate-100 flex items-center justify-center text-navy-900"><Calendar size={24} /></div>
                                            <div>
                                                <p className="font-black text-navy-900 text-lg tracking-tight">{b.lawyerName}</p>
                                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Klien: {b.clientName} • {b.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-right">
                                                <p className="font-black text-navy-900">Rp {(b.amount / 1000).toFixed(0)}k</p>
                                                <div className="mt-1">{getStatusBadge(b.status)}</div>
                                            </div>
                                            {b.status === 'PENDING' && (
                                                <div className="flex gap-2">
                                                    <button onClick={() => onUpdateBooking(b.id, 'COMPLETED')} className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-all"><CheckCircle size={18} /></button>
                                                    <button onClick={() => onUpdateBooking(b.id, 'CANCELLED')} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all"><XCircle size={18} /></button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'articles' && (
                        <div className="animate-fade-in bg-white rounded-[4rem] shadow-2xl shadow-navy-900/5 border border-slate-100 overflow-hidden">
                            <div className="p-12 border-b bg-slate-50/20 text-xs font-black uppercase tracking-widest">Moderasi Artikel</div>
                            <div className="divide-y divide-slate-100">
                                {articles.map(a => (
                                    <div key={a.id} className="p-10 flex items-center justify-between hover:bg-slate-50/50 transition-all">
                                        <div className="flex items-center gap-6">
                                            <img src={a.imageUrl} className="w-16 h-16 rounded-xl object-cover" alt="" />
                                            <div>
                                                <p className="font-black text-navy-900 text-lg tracking-tight">{a.title}</p>
                                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Oleh: {a.authorName} • {a.category}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            {getStatusBadge(a.status)}
                                            {a.status === 'DRAFT' && (
                                                <button onClick={() => onUpdateArticle(a.id, 'PUBLISHED')} className="px-6 py-3 bg-navy-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gold-500 transition-all">Publish</button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div> {/* End of space-y-12 */}
            </div> {/* End of flex-1 (Main Content Area) */}

            {/* Modals are siblings to Main Content Area */}
            {viewingRegistration && (
                <div className="fixed inset-0 bg-navy-950/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6 animate-fade-in">
                    <div className="bg-white w-full max-w-4xl rounded-[4rem] shadow-3xl overflow-hidden">
                        <div className="bg-navy-950 p-12 text-white relative">
                            <button onClick={() => setViewingRegistration(null)} className="absolute top-10 right-10 text-white/50 hover:text-white"><X size={32} /></button>
                            <div className="flex items-center gap-10">
                                <div className="w-32 h-32 bg-gold-400 rounded-[3rem] flex items-center justify-center text-navy-950 font-black text-6xl">{viewingRegistration.name.charAt(0)}</div>
                                <div>
                                    <h2 className="text-5xl font-black tracking-tighter mb-4">{viewingRegistration.name}</h2>
                                    <p className="text-slate-400 font-bold">NIA: {viewingRegistration.nia} • {viewingRegistration.email}</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-16 flex justify-end gap-6">
                            <button onClick={() => { onUpdateRegistration(viewingRegistration.id, 'APPROVED'); setViewingRegistration(null); }} className="bg-green-500 text-white px-12 py-6 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl">Setujui</button>
                            <button onClick={() => { onUpdateRegistration(viewingRegistration.id, 'REJECTED'); setViewingRegistration(null); }} className="bg-red-50 text-red-600 px-12 py-6 rounded-2xl font-black uppercase text-xs tracking-widest">Tolak</button>
                        </div>
                    </div>
                </div>
            )}

            {editingLawyer && (
                <div className="fixed inset-0 bg-navy-950/90 backdrop-blur-2xl z-[100] flex items-center justify-center p-6 animate-fade-in">
                    <div className="bg-white w-full max-w-5xl rounded-[4rem] shadow-3xl p-16">
                        <div className="flex justify-between items-center mb-12">
                            <h2 className="text-4xl font-black text-navy-900 tracking-tighter">Edit Profil Advokat</h2>
                            <button onClick={() => setEditingLawyer(null)} className="p-4 bg-slate-50 text-slate-400 rounded-2xl"><X size={24} /></button>
                        </div>
                        <div className="space-y-8">
                            <div className="grid grid-cols-2 gap-8">
                                <input type="text" value={editingLawyer.title} onChange={(e) => setEditingLawyer({ ...editingLawyer, title: e.target.value })} className="w-full px-8 py-5 bg-slate-50 rounded-2xl outline-none font-bold" />
                                <input type="text" value={editingLawyer.location} onChange={(e) => setEditingLawyer({ ...editingLawyer, location: e.target.value })} className="w-full px-8 py-5 bg-slate-50 rounded-2xl outline-none font-bold" />
                            </div>
                            <textarea value={editingLawyer.summary} onChange={(e) => setEditingLawyer({ ...editingLawyer, summary: e.target.value })} className="w-full h-48 px-8 py-6 bg-slate-50 rounded-2xl outline-none font-bold italic" />
                            <div className="flex justify-end gap-4">
                                <button onClick={handleGenerateAI} disabled={isGeneratingSummary} className="px-8 py-5 bg-gold-500 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest">{isGeneratingSummary ? 'Processing...' : 'Sync AI Review'}</button>
                                <button onClick={handleSaveLawyer} className="px-16 py-5 bg-navy-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest">Simpan</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
