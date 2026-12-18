import React, { useState } from 'react';
import { Booking } from '../types';
import { Calendar, Clock, User, Mail, Phone, MapPin, DollarSign, CheckCircle, XCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LawyerDashboardProps {
    lawyer: any; // Current logged-in lawyer data
    bookings: Booking[];
    onUpdateBooking: (id: string, status: Booking['status']) => void;
    onLogout: () => void;
}

const LawyerDashboard: React.FC<LawyerDashboardProps> = ({ lawyer, bookings, onUpdateBooking, onLogout }) => {
    const { t } = useLanguage();
    const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'CONFIRMED' | 'COMPLETED'>('ALL');

    // Filter bookings for this specific lawyer
    const myBookings = bookings.filter(b => b.lawyerId === lawyer.id);
    const filteredBookings = filter === 'ALL' ? myBookings : myBookings.filter(b => b.status === filter);

    const stats = {
        total: myBookings.length,
        pending: myBookings.filter(b => b.status === 'PENDING').length,
        confirmed: myBookings.filter(b => b.status === 'CONFIRMED').length,
        completed: myBookings.filter(b => b.status === 'COMPLETED').length
    };

    const getStatusColor = (status: Booking['status']) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
            case 'CONFIRMED': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'COMPLETED': return 'bg-green-50 text-green-700 border-green-200';
            case 'CANCELLED': return 'bg-red-50 text-red-700 border-red-200';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12 flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-navy-900 tracking-tighter mb-2">{t('lawyerDash.title')}</h1>
                        <p className="text-slate-500 font-medium">{t('lawyerDash.welcome')}{lawyer.name}</p>
                    </div>
                    <button
                        onClick={onLogout}
                        className="px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-50 hover:text-red-600 transition-all"
                    >
                        Logout
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: t('lawyerDash.totalCons'), value: stats.total, icon: Calendar, color: 'bg-navy-900' },
                        { label: t('lawyerDash.awaiting'), value: stats.pending, icon: AlertCircle, color: 'bg-yellow-500' },
                        { label: t('lawyerDash.confirmed'), value: stats.confirmed, icon: CheckCircle, color: 'bg-blue-500' },
                        { label: t('lawyerDash.completed'), value: stats.completed, icon: XCircle, color: 'bg-green-500' }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                                <stat.icon className="text-white" size={24} />
                            </div>
                            <p className="text-3xl font-black text-navy-900 mb-1">{stat.value}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Filter Tabs */}
                <div className="bg-white rounded-[2rem] border border-slate-100 p-2 mb-8 flex gap-2">
                    {(['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === f
                                ? 'bg-navy-900 text-white shadow-md'
                                : 'text-slate-400 hover:text-navy-900'
                                }`}
                        >
                            {f === 'ALL' ? t('lawyerDash.all') : f === 'PENDING' ? t('lawyerDash.pending') : f === 'CONFIRMED' ? t('lawyerDash.confirmed') : t('lawyerDash.completed')}
                        </button>
                    ))}
                </div>

                {/* Bookings List */}
                <div className="space-y-6">
                    {filteredBookings.length === 0 ? (
                        <div className="bg-white rounded-[3rem] p-16 text-center border-2 border-dashed border-slate-200">
                            <p className="text-slate-400 font-bold italic">{t('lawyerDash.noCons')}</p>
                        </div>
                    ) : (
                        filteredBookings.map(booking => (
                            <div key={booking.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all">
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                    <div className="flex-1 space-y-4">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-xl font-black text-navy-900 mb-2">{booking.clientName}</h3>
                                                <span className={`inline-block px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${getStatusColor(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                            <div className="flex items-center gap-3 text-slate-600">
                                                <Mail size={16} className="text-slate-400" />
                                                <span className="font-medium">{booking.clientEmail}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-600">
                                                <Phone size={16} className="text-slate-400" />
                                                <span className="font-medium">{booking.clientPhone}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-600">
                                                <Calendar size={16} className="text-slate-400" />
                                                <span className="font-medium">{booking.date}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-600">
                                                <Clock size={16} className="text-slate-400" />
                                                <span className="font-medium">{booking.time}</span>
                                            </div>
                                        </div>

                                        {booking.message && (
                                            <div className="bg-slate-50 p-4 rounded-xl">
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{t('lawyerDash.clientMessage')}</p>
                                                <p className="text-sm text-slate-700 font-medium leading-relaxed">{booking.message}</p>
                                            </div>
                                        )}
                                    </div>

                                    {booking.status === 'PENDING' && (
                                        <div className="flex flex-col gap-3">
                                            <button
                                                onClick={() => onUpdateBooking(booking.id, 'CONFIRMED')}
                                                className="px-6 py-3 bg-green-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg"
                                            >
                                                {t('lawyerDash.accept')}
                                            </button>
                                            <button
                                                onClick={() => onUpdateBooking(booking.id, 'CANCELLED')}
                                                className="px-6 py-3 bg-red-50 text-red-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition-all"
                                            >
                                                {t('lawyerDash.reject')}
                                            </button>
                                        </div>
                                    )}

                                    {booking.status === 'CONFIRMED' && (
                                        <button
                                            onClick={() => onUpdateBooking(booking.id, 'COMPLETED')}
                                            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg h-fit"
                                        >
                                            {t('lawyerDash.markDone')}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default LawyerDashboard;
