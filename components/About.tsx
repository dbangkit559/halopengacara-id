import React from 'react';
import { Shield, Scale, Users, Award, Globe, Zap, Heart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface AboutProps {
    onNavigate?: (page: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
    const { t } = useLanguage();

    return (
        <div className="bg-slate-50 min-h-screen font-sans">
            {/* Hero Section - Immersive */}
            <div className="bg-navy-900 text-white pt-48 pb-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-[150px] -mr-40 -mt-40"></div>
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in">
                        <Globe size={16} className="text-gold-400" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">{t('about.heroBadge')}</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[1.1]">
                        {t('about.heroHeading1')} <br /> <span className="text-gold-500">{t('about.heroHeading2')}</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium opacity-90">
                        {t('about.heroSub')}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
                {/* Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
                    <div className="space-y-10 animate-fade-in-up">
                        <div>
                            <h2 className="text-[10px] font-black text-gold-500 uppercase tracking-[0.4em] mb-4">{t('about.storyBadge')}</h2>
                            <h3 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter leading-tight mb-8">{t('about.storyHeading1')} <br /> {t('about.storyHeading2')}</h3>
                        </div>
                        <div className="space-y-6 text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                            <p>
                                {t('about.storyP1')}
                            </p>
                            <p>
                                {t('about.storyP2')}
                            </p>
                        </div>
                        <div className="flex gap-10 pt-4">
                            <div>
                                <p className="text-4xl font-black text-navy-900 mb-1 tracking-tighter">15+</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('about.cityCount')}</p>
                            </div>
                            <div className="w-px h-12 bg-slate-200"></div>
                            <div>
                                <p className="text-4xl font-black text-navy-900 mb-1 tracking-tighter">500+</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('about.lawyerCount')}</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative animate-fade-in">
                        <div className="absolute -inset-4 bg-gold-500/10 rounded-[3rem] blur-2xl -rotate-2"></div>
                        <div className="relative grid grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400" className="rounded-[2rem] shadow-2xl h-64 w-full object-cover transition-transform hover:scale-[1.02] duration-500" alt="Legal Environment" />
                                <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400" className="rounded-[2rem] shadow-2xl h-80 w-full object-cover transition-transform hover:scale-[1.02] duration-500" alt="Professional Meeting" />
                            </div>
                            <div className="space-y-6 pt-12">
                                <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400" className="rounded-[2rem] shadow-2xl h-80 w-full object-cover transition-transform hover:scale-[1.02] duration-500" alt="Team Discussion" />
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" className="rounded-[2rem] shadow-2xl h-64 w-full object-cover transition-transform hover:scale-[1.02] duration-500" alt="Consultation Session" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pillars Section */}
                <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-premium border border-slate-100 mb-32 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32"></div>
                    <div className="text-center mb-20 relative z-10">
                        <h2 className="text-[10px] font-black text-gold-500 uppercase tracking-[0.4em] mb-4">{t('about.pillarBadge')}</h2>
                        <h3 className="text-4xl font-black text-navy-900 tracking-tighter uppercase">{t('about.pillarHeading')}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
                        {[
                            { icon: <Shield size={32} className="text-navy-900" />, title: t('about.pillar1Title'), desc: t('about.pillar1Desc') },
                            { icon: <Zap size={32} className="text-navy-900" />, title: t('about.pillar2Title'), desc: t('about.pillar2Desc') },
                            { icon: <Heart size={32} className="text-navy-900" />, title: t('about.pillar3Title'), desc: t('about.pillar3Desc') }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center group">
                                <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mb-8 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-gold-500/20 group-hover:-translate-y-2">
                                    {item.icon}
                                </div>
                                <h4 className="text-xl font-black text-navy-900 mb-4 tracking-tight uppercase">{item.title}</h4>
                                <p className="text-slate-600 leading-relaxed text-sm font-bold uppercase tracking-tight opacity-80">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center max-w-3xl mx-auto space-y-12 animate-fade-in-up">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter leading-[1.1] uppercase">{t('about.ctaHeading1')} <br /> <span className="text-gold-600 italic">{t('about.ctaHeading2')}</span></h2>
                        <p className="text-slate-500 font-medium text-lg">{t('about.ctaSub')}</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <button onClick={() => onNavigate?.('articles')} className="bg-navy-900 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-gold-500 transition-all shadow-2xl shadow-navy-900/10 active:scale-95">{t('about.ctaBtn1')}</button>
                        <button onClick={() => onNavigate?.('contact')} className="bg-white text-navy-900 border-2 border-slate-100 px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-slate-50 transition-all active:scale-95">{t('about.ctaBtn2')}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
