import React from 'react';
import { Briefcase, Users, Zap, Heart, MapPin, Clock, ArrowRight, Coffee, Globe, GraduationCap, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Careers: React.FC = () => {
    const { t } = useLanguage();

    const jobs = [
        {
            id: 1,
            title: t('careers.job1Title'),
            type: t('careers.typeFullTime'),
            department: t('careers.deptEngineering'),
            location: t('careers.locRemote'),
            salary: t('careers.salaryComp'),
            description: t('careers.job1Desc')
        },
        {
            id: 2,
            title: t('careers.job2Title'),
            type: t('careers.typeFullTime'),
            department: t('careers.deptGrowth'),
            location: t('careers.locJakarta'),
            salary: t('careers.salaryCompBonus'),
            description: t('careers.job2Desc')
        },
        {
            id: 3,
            title: t('careers.job3Title'),
            type: t('careers.typeFullTime'),
            department: t('careers.deptOps'),
            location: t('careers.locJakarta'),
            salary: t('careers.salaryComp'),
            description: t('careers.job3Desc')
        }
    ];

    const internships = [
        {
            id: 101,
            title: t('careers.intern1Title'),
            duration: t('careers.duration36'),
            department: t('careers.deptLegal'),
            type: t('careers.typeInternship'),
            description: t('careers.intern1Desc')
        },
        {
            id: 102,
            title: t('careers.intern2Title'),
            duration: t('careers.duration3'),
            department: t('careers.deptDesign'),
            type: t('careers.typeInternship'),
            description: t('careers.intern2Desc')
        },
        {
            id: 103,
            title: t('careers.intern3Title'),
            duration: t('careers.duration3'),
            department: t('careers.deptMarketing'),
            type: t('careers.typeInternship'),
            description: t('careers.intern3Desc')
        }
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-navy-900 text-white pt-44 pb-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[120px] -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] -ml-20 -mb-20"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
                        <Globe size={14} className="text-gold-400" />
                        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-gold-100">{t('careers.heroBadge')}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                        {t('careers.heroHeading1')} <br /> <span className="text-gold-500 italic font-serif">{t('careers.heroHeading2')}</span>
                    </h1>

                    <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-medium opacity-80">
                        {t('careers.heroSub')}
                    </p>

                    <div className="flex justify-center">
                        <a
                            href="#openings"
                            className="group relative inline-flex items-center gap-4 bg-gold-500 text-navy-950 px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-[0_20px_50px_-10px_rgba(217,119,6,0.3)] hover:bg-white hover:text-navy-900 transition-all duration-500 active:scale-95 overflow-hidden"
                        >
                            <span className="relative z-10">{t('careers.btnOpenings')}</span>
                            <ArrowRight size={18} className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5" />
                            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                        </a>
                    </div>
                </div>
            </div>

            {/* Culture Section */}
            <div className="py-24 max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-black text-navy-900 mb-4 tracking-tight">{t('careers.cultureHeading')}</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto font-medium">{t('careers.cultureSub')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                            <Heart size={32} />
                        </div>
                        <h3 className="text-xl font-black text-navy-900 mb-4 uppercase tracking-tight">{t('careers.culture1Title')}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm font-medium">
                            {t('careers.culture1Desc')}
                        </p>
                    </div>
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-gold-50 rounded-2xl flex items-center justify-center text-gold-600 mb-8 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500">
                            <Zap size={32} />
                        </div>
                        <h3 className="text-xl font-black text-navy-900 mb-4 uppercase tracking-tight">{t('careers.culture2Title')}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm font-medium">
                            {t('careers.culture2Desc')}
                        </p>
                    </div>
                    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-8 group-hover:bg-green-600 group-hover:text-white transition-all duration-500">
                            <Coffee size={32} />
                        </div>
                        <h3 className="text-xl font-black text-navy-900 mb-4 uppercase tracking-tight">{t('careers.culture3Title')}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm font-medium">
                            {t('careers.culture3Desc')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Open Positions */}
            <div id="openings" className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-l-4 border-gold-500 pl-8">
                        <div>
                            <h2 className="text-4xl font-black text-navy-900 mb-2 tracking-tighter">{t('careers.fullTimeTitle')}</h2>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">{t('careers.fullTimeBadge')}</p>
                        </div>
                    </div>

                    <div className="grid gap-6">
                        {jobs.map(job => (
                            <div key={job.id} className="bg-slate-50 hover:bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 hover:border-gold-400 hover:shadow-2xl transition-all duration-500 group cursor-pointer">
                                <div className="flex flex-col md:flex-row justify-between md:items-center gap-8">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-4">
                                            <h3 className="text-2xl font-black text-navy-900 group-hover:text-gold-600 transition-colors tracking-tight">{job.title}</h3>
                                            <span className="px-4 py-1.5 bg-navy-900 text-gold-400 text-[9px] font-black rounded-full uppercase tracking-widest shadow-lg">{job.department}</span>
                                        </div>
                                        <p className="text-slate-500 mb-6 max-w-2xl font-medium leading-relaxed italic">"{job.description}"</p>
                                        <div className="flex flex-wrap gap-6 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm"><Briefcase size={14} className="text-gold-500" /> {job.type}</span>
                                            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm"><MapPin size={14} className="text-gold-500" /> {job.location}</span>
                                            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm text-green-600"><Users size={14} /> {job.salary}</span>
                                        </div>
                                    </div>
                                    <div className="shrink-0">
                                        <button className="px-10 py-5 bg-white border-2 border-slate-200 text-navy-900 font-black rounded-2xl group-hover:bg-navy-900 group-hover:text-white group-hover:border-navy-900 transition-all duration-500 uppercase text-[10px] tracking-widest shadow-sm active:scale-95">
                                            {t('careers.applyNow')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Internships */}
            <div className="py-24 bg-slate-50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-16 text-center">
                        <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                            <GraduationCap className="text-gold-400" size={32} />
                        </div>
                        <h2 className="text-3xl font-black text-navy-900 mb-2 tracking-tight">{t('careers.internshipTitle')}</h2>
                        <p className="text-slate-500 font-medium">{t('careers.internshipSub')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {internships.map(intern => (
                            <div key={intern.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group flex flex-col h-full">
                                <div className="flex justify-between items-start mb-8">
                                    <span className="px-4 py-1.5 bg-green-50 text-green-700 text-[9px] font-black rounded-full uppercase tracking-widest border border-green-100">{intern.type}</span>
                                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><Clock size={14} /> {intern.duration}</span>
                                </div>
                                <h3 className="text-xl font-black text-navy-900 mb-4 uppercase tracking-tight flex-1">{intern.title}</h3>
                                <p className="text-slate-500 text-sm mb-10 font-medium leading-relaxed italic">"{intern.description}"</p>
                                <button className="w-full py-4 text-[10px] font-black text-gold-600 border-2 border-gold-100 rounded-xl hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-500 uppercase tracking-widest flex items-center justify-center gap-2">
                                    {t('careers.viewDetails')} <ChevronRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Footer */}
            <div className="py-32 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl font-black text-navy-900 mb-8 tracking-tighter leading-tight">{t('careers.ctaFooterHeading')}</h2>
                    <p className="text-lg text-slate-500 mb-12 max-w-xl mx-auto font-medium">
                        {t('careers.ctaFooterSub')}
                    </p>
                    <a
                        href="mailto:careers@halopengacara.id"
                        className="inline-flex items-center gap-4 px-12 py-6 bg-navy-900 text-white font-black rounded-2xl hover:bg-gold-500 transition-all duration-500 shadow-2xl shadow-navy-900/20 active:scale-95 uppercase text-[11px] tracking-[0.3em]"
                    >
                        <Briefcase size={18} />
                        {t('careers.btnOpenApplication')}
                    </a>
                    <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">{t('careers.responseTime')} <span className="text-navy-900">{t('careers.responseTimeHours')}</span></p>
                </div>
            </div>
        </div>
    );
};

export default Careers;
