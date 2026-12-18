
import React, { useState } from 'react';
import { Gavel, User, Mail, Phone, FileText, CheckCircle, ArrowLeft, Loader2, MapPin, DollarSign, Briefcase, GraduationCap, Languages, Image as ImageIcon, ChevronRight, Zap } from 'lucide-react';
import { Specialization, LawyerRegistration, Lawyer } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface RegisterLawyerProps {
  onBack: () => void;
  onRegister: (reg: LawyerRegistration) => void;
  onSuccess: () => void;
}

const RegisterLawyer: React.FC<RegisterLawyerProps> = ({ onBack, onRegister, onSuccess }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    title: 'Advokat & Konsultan Hukum',
    nia: '',
    organization: 'PERADI',
    specialization: Specialization.GENERAL,
    yearSworn: 2020,
    location: 'Jakarta Selatan',
    hourlyRate: 1000000,
    about: '',
    education: '',
    languages: 'Indonesia, Inggris',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const message = `
${t('auth.waMessageHeader')}
--------------------------------
${t('auth.waMessageIdentity')}
${t('auth.waMessageName')}: ${formData.name}
${t('auth.waMessageTitle')}: ${formData.title}
${t('auth.waMessageEmail')}: ${formData.email}
${t('auth.waMessagePhone')}: ${formData.phone}
    `.trim();

    const whatsappUrl = `https://wa.me/6281123456789?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);

      const newReg: LawyerRegistration = {
        id: `REG-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        ...formData,
        status: 'PENDING',
        submittedAt: new Date().toISOString().split('T')[0],
        documentsUrl: '#',
        metadata: {
          education: formData.education.split(',').map(s => s.trim()),
          languages: formData.languages.split(',').map(s => s.trim()),
          experienceYears: new Date().getFullYear() - Number(formData.yearSworn)
        }
      } as any;

      onRegister(newReg);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center text-slate-400 hover:text-navy-900 mb-8 font-black uppercase tracking-widest text-[10px] transition-all group">
          <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 mr-3 group-hover:bg-navy-900 group-hover:text-white transition-all"><ArrowLeft size={16} /></div>
          {t('auth.prevBtn')}
        </button>

        <div className="bg-white rounded-[3.5rem] shadow-premium overflow-hidden border border-slate-100">
          <div className="bg-navy-900 p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            <div className="bg-white/10 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-6 backdrop-blur-xl border border-white/10 shadow-2xl">
              <Gavel className="h-10 w-10 text-gold-400" />
            </div>
            <h2 className="text-4xl font-black text-white mb-3 tracking-tighter uppercase italic">{t('auth.lawyerRegTitle')}</h2>
            <p className="text-slate-400 max-w-lg mx-auto font-medium text-sm">{t('auth.lawyerRegSub')}</p>

            <div className="mt-10 flex justify-center gap-3">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-1.5 rounded-full transition-all duration-700 ${step >= s ? 'w-12 bg-gold-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'w-4 bg-white/10'}`}></div>
              ))}
            </div>
          </div>

          <div className="p-12 md:p-16">
            {step === 1 && (
              <div className="space-y-10 animate-fade-in-up">
                <div className="border-l-4 border-gold-500 pl-6">
                  <h3 className="text-2xl font-black text-navy-900 tracking-tight uppercase">{t('auth.stepIdentity')}</h3>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">{t('auth.stepIdentitySub')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.nameTitleLabel')}</label>
                    <div className="relative group">
                      <User className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderName')} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.profTitleLabel')}</label>
                    <div className="relative group">
                      <Briefcase className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="text" name="title" value={formData.title} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderTitle')} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.workEmailLabel')}</label>
                    <div className="relative group">
                      <Mail className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderEmail')} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.waLabel')}</label>
                    <div className="relative group">
                      <Phone className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderPhone')} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.photoLabel')}</label>
                  <div className="relative group">
                    <ImageIcon className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                    <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderUrl')} />
                  </div>
                </div>

                <div className="flex justify-end pt-8">
                  <button onClick={() => setStep(2)} className="px-12 py-5 bg-navy-900 text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] shadow-xl hover:bg-gold-500 transition-all active:scale-95 flex items-center gap-3">
                    {t('auth.nextBtn')} <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-10 animate-fade-in-up">
                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-2xl font-black text-navy-900 tracking-tight uppercase">{t('auth.stepLegality')}</h3>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">{t('auth.stepLegalitySub')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.niaLabel')}</label>
                    <input type="text" name="nia" value={formData.nia} onChange={handleChange} required className="px-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-black text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderNia')} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.orgLabel')}</label>
                    <select name="organization" value={formData.organization} onChange={handleChange} className="px-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-black text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all appearance-none cursor-pointer">
                      <option>PERADI</option>
                      <option>KAI</option>
                      <option>IKADIN</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.specLabel')}</label>
                    <select name="specialization" value={formData.specialization} onChange={handleChange} className="px-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-black text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all appearance-none cursor-pointer">
                      {Object.values(Specialization).map(s => <option key={s} value={s}>{t('spec.' + s)}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.yearSwornLabel')}</label>
                    <input type="number" name="yearSworn" value={formData.yearSworn} onChange={handleChange} required className="px-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-black text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderYear')} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.practiceLocLabel')}</label>
                    <div className="relative group">
                      <MapPin className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="text" name="location" value={formData.location} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" placeholder={t('auth.placeholderLoc')} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.consFeeLabel')}</label>
                    <div className="relative group">
                      <DollarSign className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                      <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-black text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-8">
                  <button onClick={() => setStep(1)} className="px-10 py-5 bg-slate-100 text-slate-400 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:text-navy-900 transition-all">{t('auth.prevBtn')}</button>
                  <button onClick={() => setStep(3)} className="px-12 py-5 bg-navy-900 text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] shadow-xl hover:bg-gold-500 transition-all active:scale-95 flex items-center gap-3">
                    {t('auth.nextBtn')} <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-10 animate-fade-in-up">
                <div className="border-l-4 border-green-500 pl-6">
                  <h3 className="text-2xl font-black text-navy-900 tracking-tight uppercase">{t('auth.stepNarrative')}</h3>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">{t('auth.stepNarrativeSub')}</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.bioLabel')}</label>
                    <textarea name="about" value={formData.about} onChange={handleChange} required rows={6} className="px-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[2rem] py-6 font-medium text-slate-700 outline-none focus:bg-white focus:border-navy-900 transition-all resize-none shadow-inner" placeholder={t('auth.placeholderBio')} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.eduLabel')} (csv)</label>
                      <div className="relative group">
                        <GraduationCap className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                        <input type="text" name="education" value={formData.education} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('auth.langLabel')} (csv)</label>
                      <div className="relative group">
                        <Languages className="absolute top-5 left-6 text-slate-300 group-focus-within:text-gold-500 transition-colors" size={20} />
                        <input type="text" name="languages" value={formData.languages} onChange={handleChange} required className="pl-16 pr-8 w-full bg-slate-50 border-2 border-slate-50 rounded-[1.75rem] py-5 font-bold text-navy-900 outline-none focus:bg-white focus:border-navy-900 transition-all" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-navy-900 p-8 rounded-[2.5rem] flex items-start gap-6 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Zap size={80} /></div>
                  <CheckCircle className="text-gold-500 shrink-0 mt-1" size={28} />
                  <div className="relative z-10">
                    <p className="text-white font-black uppercase tracking-[0.2em] text-[11px] mb-2">{t('auth.verificationProtocol')}</p>
                    <p className="text-slate-400 text-[10px] leading-relaxed font-bold uppercase">{t('auth.verificationProtocolSub')}</p>
                  </div>
                </div>

                <div className="flex justify-between pt-8 items-center">
                  <button type="button" onClick={() => setStep(2)} className="px-10 py-5 bg-slate-100 text-slate-400 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:text-navy-900 transition-all">{t('auth.prevBtn')}</button>
                  <button type="submit" disabled={loading} className="px-16 py-6 bg-gold-500 text-navy-900 rounded-[1.75rem] font-black uppercase text-[12px] tracking-[0.4em] disabled:opacity-50 flex items-center gap-4 shadow-[0_20px_50px_-10px_rgba(217,119,6,0.3)] hover:bg-navy-900 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95">
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <><Zap size={20} fill="currentColor" /> {t('auth.submitRegBtn')}</>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterLawyer;
