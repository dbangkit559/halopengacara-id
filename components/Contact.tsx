import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'Pertanyaan Umum',
        message: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

    const validate = () => {
        const newErrors: Record<string, string> = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/;

        if (!formData.name.trim()) newErrors.name = t('contact.errName');
        if (!emailRegex.test(formData.email)) newErrors.email = t('contact.errEmail');
        if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) newErrors.phone = t('contact.errPhone');
        if (formData.message.length < 10) newErrors.message = t('contact.errMessage');

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            setTimeout(() => {
                setIsSubmitting(false);
                setSubmitStatus('success');
                setFormData({ name: '', email: '', phone: '', subject: 'Pertanyaan Umum', message: '' });
            }, 2000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20 animate-fade-in">
                    <h1 className="text-5xl md:text-6xl font-black text-navy-900 mb-6 tracking-tighter">{t('contact.title')}</h1>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">{t('contact.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="space-y-8">
                        <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 group transition-all hover:shadow-2xl">
                            <h3 className="text-xl font-black text-navy-900 mb-10 uppercase tracking-tight">{t('contact.helpCenter')}</h3>
                            <div className="space-y-8">
                                <div className="flex items-start gap-6">
                                    <div className="bg-gold-50 p-4 rounded-2xl text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all"><Mail size={22} /></div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('contact.supportEmail')}</p>
                                        <p className="font-bold text-navy-900">care@halopengacara.id</p>
                                        <p className="text-slate-500 text-xs mt-1">{t('contact.estResponse')} <span className="font-black text-navy-900">{t('contact.response2h')}</span></p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:bg-navy-900 group-hover:text-white transition-all"><Phone size={22} /></div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('contact.priorityHotline')}</p>
                                        <p className="font-bold text-navy-900">+62 811 2345 6789</p>
                                        <p className="text-slate-500 text-[10px] font-bold uppercase mt-1">{t('contact.activeHours')}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6">
                                    <div className="bg-navy-50 p-4 rounded-2xl text-navy-600 group-hover:bg-gold-500 group-hover:text-white transition-all"><MapPin size={22} /></div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('contact.headOffice')}</p>
                                        <p className="font-bold text-navy-900">{t('contact.officeAddress').split(',')[0]}</p>
                                        <p className="text-slate-500 text-sm leading-relaxed">{t('contact.officeAddress').split(',').slice(1).join(',')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-navy-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-3xl">
                            <div className="absolute top-0 right-0 p-8 opacity-10"><Zap size={100} /></div>
                            <h4 className="text-xl font-black mb-4 uppercase tracking-widest relative z-10">{t('contact.aiHelpTitle')}</h4>
                            <p className="text-slate-400 text-sm mb-10 leading-relaxed font-medium relative z-10">{t('contact.aiHelpDesc')}</p>
                            <button className="flex items-center gap-2 text-gold-400 text-[10px] font-black uppercase tracking-widest animate-pulse"><CheckCircle size={14} /> {t('contact.aiReady')}</button>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-premium border border-slate-100">
                            <h3 className="text-3xl font-black text-navy-900 mb-12 tracking-tight">{t('contact.messageTitle')}</h3>

                            {submitStatus === 'success' && (
                                <div className="mb-10 bg-green-50 border border-green-100 text-green-800 p-6 rounded-[2rem] flex items-center gap-5 animate-fade-in-up">
                                    <CheckCircle size={32} className="text-green-500" />
                                    <div className="font-black text-lg">{t('contact.successMsg')}</div>
                                </div>
                            )}

                            <form className="space-y-8" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('contact.labelName')}</label>
                                        <input type="text" name="name" value={formData.name} onChange={handleChange} className={`w-full px-6 py-4 rounded-2xl border ${errors.name ? 'border-red-500' : 'border-slate-200 bg-slate-50'} focus:bg-white outline-none transition-all font-bold text-navy-900`} placeholder={t('contact.placeholderName')} />
                                        {errors.name && <p className="px-4 text-[10px] font-black text-red-500 uppercase">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('contact.labelEmail')}</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} className={`w-full px-6 py-4 rounded-2xl border ${errors.email ? 'border-red-500' : 'border-slate-200 bg-slate-50'} focus:bg-white outline-none transition-all font-bold text-navy-900`} placeholder={t('contact.placeholderEmail')} />
                                        {errors.email && <p className="px-4 text-[10px] font-black text-red-500 uppercase">{errors.email}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('contact.labelPhone')}</label>
                                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={`w-full px-6 py-4 rounded-2xl border ${errors.phone ? 'border-red-500' : 'border-slate-200 bg-slate-50'} focus:bg-white outline-none transition-all font-bold text-navy-900`} placeholder={t('contact.placeholderPhone')} />
                                        {errors.phone && <p className="px-4 text-[10px] font-black text-red-500 uppercase">{errors.phone}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('contact.labelCategory')}</label>
                                        <select name="subject" value={formData.subject} onChange={handleChange} className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white outline-none transition-all font-bold text-navy-900 appearance-none">
                                            <option value="Pertanyaan Umum">{t('contact.catGeneral')}</option>
                                            <option value="Dukungan Transaksi">{t('contact.catTransaction')}</option>
                                            <option value="Kemitraan Advokat">{t('contact.catLawyer')}</option>
                                            <option value="Keluhan Layanan">{t('contact.catComplaint')}</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('contact.labelMessage')}</label>
                                    <textarea name="message" value={formData.message} onChange={handleChange} rows={6} className={`w-full px-6 py-5 rounded-[2rem] border ${errors.message ? 'border-red-500' : 'border-slate-200 bg-slate-50'} focus:bg-white outline-none transition-all resize-none font-medium text-slate-700`} placeholder={t('contact.placeholderMessage')} />
                                    {errors.message && <p className="px-4 text-[10px] font-black text-red-500 uppercase">{errors.message}</p>}
                                </div>
                                <button type="submit" disabled={isSubmitting} className="w-full md:w-auto px-12 py-5 bg-navy-900 hover:bg-gold-500 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl transition-all flex items-center justify-center gap-4 disabled:opacity-70 active:scale-95">
                                    {isSubmitting ? <><Loader2 size={20} className="animate-spin" /> {t('contact.btnSending')}</> : <><Send size={18} /> {t('contact.btnSend')}</>}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
