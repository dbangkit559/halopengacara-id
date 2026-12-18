
import React, { useState } from 'react';
import { User, Mail, Lock, ArrowLeft, Loader2, ShieldCheck, Heart, Sparkles, Phone, MapPin, FileText, X, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface RegisterClientProps {
    onBack: () => void;
    onRegister: (clientData: any) => void;
    onSuccess: () => void;
}

const RegisterClient: React.FC<RegisterClientProps> = ({ onBack, onRegister, onSuccess }) => {
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: ''
    });
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [showTerms, setShowTerms] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError(t('auth.passwordMismatch') || 'Password tidak cocok.');
            setLoading(false);
            return;
        }

        if (!termsAccepted) {
            setError(t('auth.termsRequired') || 'Anda wajib menyetujui Syarat & Ketentuan.');
            setLoading(false);
            return;
        }

        // Simulate Registration Process
        setTimeout(() => {
            const newClient = {
                id: `C-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
                role: 'CLIENT',
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                address: formData.address,
                password: formData.password,
                createdAt: new Date().toISOString()
            };

            onRegister(newClient);
            setLoading(false);
            alert("✅ Registration Success!");
            onSuccess();
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 py-32 px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-xl mx-auto">
                <button onClick={onBack} className="flex items-center text-slate-400 hover:text-navy-900 mb-8 font-black uppercase tracking-widest text-[10px] transition-all group">
                    <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 mr-3 group-hover:bg-navy-900 group-hover:text-white transition-all"><ArrowLeft size={16} /></div>
                    {t('auth.backToLogin')}
                </button>

                <div className="bg-white rounded-[3.5rem] shadow-premium overflow-hidden border border-slate-100">
                    <div className="bg-navy-950 p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                        <div className="bg-white/10 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 backdrop-blur-xl border border-white/10 shadow-2xl">
                            <User className="h-10 w-10 text-gold-400" />
                        </div>
                        <h2 className="text-4xl font-black text-white mb-3 tracking-tighter uppercase italic">{t('auth.registerClientTitle')}</h2>
                        <p className="text-slate-400 max-w-sm mx-auto font-medium text-sm leading-relaxed">{t('auth.clientSub')}</p>
                    </div>

                    <div className="p-10 md:p-14">
                        {error && (
                            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold animate-shake flex items-center gap-3">
                                <ShieldCheck size={18} />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.nameLabel')}</label>
                                <div className="relative group">
                                    <User className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm"
                                        placeholder={t('auth.nameLabel')}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.emailLabel')}</label>
                                <div className="relative group">
                                    <Mail className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm"
                                        placeholder={t('auth.placeholderEmail')}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.phoneLabel')}</label>
                                <div className="relative group">
                                    <Phone className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm"
                                        placeholder={t('auth.placeholderPhone')}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.addressLabel')}</label>
                                <div className="relative group">
                                    <MapPin className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                        rows={3}
                                        className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm resize-none"
                                        placeholder={t('auth.placeholderLoc')}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.passwordLabel')}</label>
                                    <div className="relative group">
                                        <Lock className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            className="pl-16 pr-6 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.confirmPasswordLabel')}</label>
                                    <div className="relative group">
                                        <Lock className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                            className="pl-16 pr-6 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-950 transition-all text-sm"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3 pl-2">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            id="terms"
                                            checked={termsAccepted}
                                            onChange={(e) => setTermsAccepted(e.target.checked)}
                                            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-slate-300 transition-all checked:border-navy-900 checked:bg-navy-900"
                                        />
                                        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100">
                                            <Check size={12} strokeWidth={4} />
                                        </div>
                                    </div>
                                    <label htmlFor="terms" className="text-xs font-bold text-slate-500 leading-relaxed cursor-pointer select-none">
                                        {t('auth.termsAccept')} <button type="button" onClick={() => setShowTerms(true)} className="text-gold-600 underline hover:text-navy-900 transition-colors">{t('auth.termsLink')}</button>
                                    </label>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-start gap-5">
                                <ShieldCheck className="text-green-500 shrink-0 mt-1" size={24} />
                                <div>
                                    <p className="text-[10px] font-black text-navy-950 uppercase tracking-widest mb-1 font-black">{t('auth.secureData')}</p>
                                    <p className="text-[10px] text-slate-400 font-bold leading-relaxed uppercase">{t('auth.secureDataDesc')}</p>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-navy-950 text-white py-6 rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-2xl hover:bg-gold-500 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={18} /> : <><Sparkles size={18} /> {t('auth.createAccountBtn')}</>}
                                </button>
                            </div>

                            <div className="text-center pt-4">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    {t('auth.noAccount')} <button type="button" onClick={onBack} className="text-navy-950 hover:text-gold-500 transition-all">{t('nav.masuk')}</button>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-red-500">
                            <Heart size={20} fill="currentColor" />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('hero.trust1')}</p>
                    </div>
                </div>
            </div>

            {/* Terms & Conditions Modal */}
            {showTerms && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[80vh] flex flex-col shadow-3xl animate-scale-up border border-white/20">
                        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-[2.5rem]">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-gold-500">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-navy-950 uppercase tracking-tight italic">{t('auth.termsLink')}</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('auth.registerClientTitle')}</p>
                                </div>
                            </div>
                            <button onClick={() => setShowTerms(false)} className="p-3 bg-white rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all shadow-sm border border-slate-100">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
                            <div className="prose prose-sm max-w-none text-slate-600">
                                <h4 className="font-black text-navy-950 uppercase tracking-widest text-xs mb-3">1. Registration</h4>
                                <p className="text-sm leading-relaxed mb-6">
                                    By registering as a Client, you agree to provide accurate information...
                                </p>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-[2.5rem] flex justify-end gap-3">
                            <button
                                onClick={() => setShowTerms(false)}
                                className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-white hover:text-navy-950 transition-all text-xs uppercase tracking-widest"
                            >
                                {t('common.close')}
                            </button>
                            <button
                                onClick={() => { setTermsAccepted(true); setShowTerms(false); }}
                                className="px-8 py-3 bg-navy-950 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gold-500 transition-all shadow-lg active:scale-95"
                            >
                                {t('auth.agree')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RegisterClient;
