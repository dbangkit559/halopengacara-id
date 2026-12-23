import React from 'react';
import { Globe, BookOpen, Library, Sparkles, ShieldCheck, MessageSquareText, Scale, HeartHandshake, FileSearch } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ABOUT_COPY } from '../constants/legalContent';
import LegalDisclaimer from './LegalDisclaimer';

interface AboutProps {
    onNavigate?: (page: string) => void;
}

const WHAT_ICONS = [BookOpen, Library, Sparkles];
const PRINCIPLE_ICONS = [FileSearch, MessageSquareText, Scale, ShieldCheck];

const About: React.FC<AboutProps> = ({ onNavigate }) => {
    const { language } = useLanguage();
    const c = ABOUT_COPY[language] ?? ABOUT_COPY.id;

    return (
        <div className="bg-ivory-50 min-h-screen">

            {/* Hero */}
            <div className="bg-navy-950 text-ivory-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
                <div className="absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-gold-500/[0.08] blur-[120px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-52 lg:pb-28 text-center">
                    <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-6">
                        <Globe size={13} /> {c.heroBadge}
                    </div>
                    <h1 className="serif-display text-4xl sm:text-5xl md:text-7xl leading-[1.08] text-ivory-50 mb-7">
                        {c.heroHeading1} <br />
                        <span className="italic text-gold-400">{c.heroHeading2}</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-ivory-200/80 max-w-2xl mx-auto leading-relaxed font-normal">
                        {c.heroSub}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24">

                {/* Misi */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20 lg:mb-28">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="gold-rule" />
                            <span className="kicker text-gold-700">{c.missionBadge}</span>
                        </div>
                        <h2 className="serif-display text-3xl sm:text-4xl text-navy-950 leading-[1.14]">
                            {c.missionHeading}
                        </h2>
                    </div>
                    <div className="lg:col-span-7 space-y-5 text-navy-700 text-[15px] sm:text-base leading-relaxed font-normal">
                        <p>{c.missionP1}</p>
                        <p>{c.missionP2}</p>
                        <p className="relative pl-5 border-l-2 border-gold-500 text-navy-900 font-medium">{c.missionP3}</p>
                    </div>
                </div>

                {/* Apa yang kami sediakan */}
                <div className="mb-20 lg:mb-28">
                    <div className="max-w-2xl mb-10">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="gold-rule" />
                            <span className="kicker text-gold-700">{c.whatBadge}</span>
                        </div>
                        <h2 className="serif-display text-3xl sm:text-4xl text-navy-950 leading-[1.14]">{c.whatHeading}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {c.whatItems.map((item, i) => {
                            const Icon = WHAT_ICONS[i] ?? BookOpen;
                            return (
                                <div key={item.title} className="group bg-white rounded-2xl border border-navy-900/[0.08] p-7 hover:border-gold-500 hover:shadow-premium transition-all duration-500">
                                    <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-900 text-gold-400 mb-5 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                                        <Icon size={26} strokeWidth={2.3} />
                                    </span>
                                    <h3 className="font-display font-semibold text-lg text-navy-950 mb-2.5">{item.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed font-normal">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Prinsip */}
                <div className="rounded-3xl bg-white border border-navy-950/[0.07] p-7 sm:p-12 lg:p-14 mb-20 lg:mb-28">
                    <div className="max-w-2xl mb-10">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="gold-rule" />
                            <span className="kicker text-gold-700">{c.principlesBadge}</span>
                        </div>
                        <h2 className="serif-display text-3xl sm:text-4xl text-navy-950 leading-[1.14]">{c.principlesHeading}</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                        {c.principles.map((item, i) => {
                            const Icon = PRINCIPLE_ICONS[i] ?? ShieldCheck;
                            return (
                                <div key={item.title} className="flex items-start gap-4">
                                    <span className="w-11 h-11 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                                        <Icon size={20} strokeWidth={2.2} />
                                    </span>
                                    <div>
                                        <h3 className="font-display font-semibold text-navy-950 mb-1.5">{item.title}</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed font-normal">{item.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Cara kami menyusun materi + roadmap */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-20 lg:mb-24">
                    <div className="rounded-3xl bg-navy-950 text-ivory-100 p-8 sm:p-10 relative overflow-hidden">
                        <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
                        <div className="relative">
                            <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-4">
                                <FileSearch size={13} /> {c.editorialBadge}
                            </div>
                            <h2 className="serif-display text-2xl sm:text-3xl text-ivory-50 mb-5 leading-[1.18]">{c.editorialHeading}</h2>
                            <div className="space-y-4 text-ivory-200/80 text-sm sm:text-[15px] leading-relaxed font-normal">
                                <p>{c.editorialP1}</p>
                                <p>{c.editorialP2}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl bg-white border border-navy-950/[0.07] p-8 sm:p-10">
                        <div className="inline-flex items-center gap-2 kicker text-gold-700 mb-4">
                            <HeartHandshake size={13} /> {c.roadmapBadge}
                        </div>
                        <h2 className="serif-display text-2xl sm:text-3xl text-navy-950 mb-5 leading-[1.18]">{c.roadmapHeading}</h2>
                        <div className="space-y-4 text-navy-700 text-sm sm:text-[15px] leading-relaxed font-normal">
                            <p>{c.roadmapP1}</p>
                            <p>{c.roadmapP2}</p>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <LegalDisclaimer variant="full" className="mb-20 lg:mb-24" />

                {/* CTA */}
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="serif-display text-3xl sm:text-4xl md:text-5xl text-navy-950 leading-[1.12] mb-5">
                        {c.ctaHeading1} <br />
                        <span className="italic text-gold-600">{c.ctaHeading2}</span>
                    </h2>
                    <p className="text-navy-600 text-base sm:text-lg mb-9 leading-relaxed font-normal">{c.ctaSub}</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                        <button onClick={() => onNavigate?.('articles')} className="btn btn-ink rounded-full">{c.ctaBtn1}</button>
                        <button onClick={() => onNavigate?.('glossary')} className="btn btn-outline-ink rounded-full">{c.ctaBtn2}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
