import React from 'react';
import { Shield, Scale, Heart, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface AboutProps {
    onNavigate?: (page: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
    const { t } = useLanguage();

    return (
        <div className="bg-ivory-50 min-h-screen">

            {/* Hero */}
            <div className="bg-navy-950 text-ivory-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
                <div className="absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-gold-500/[0.08] blur-[120px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-52 lg:pb-28 text-center">
                    <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-6">
                        <Globe size={13} /> {t('about.heroBadge')}
                    </div>
                    <h1 className="serif-display text-4xl sm:text-5xl md:text-7xl leading-[1.08] text-ivory-50 mb-7">
                        {t('about.heroHeading1')} <br />
                        <span className="italic text-gold-400">{t('about.heroHeading2')}</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-ivory-200/70 max-w-2xl mx-auto leading-relaxed font-light">
                        {t('about.heroSub')}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24">

                {/* Story */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-28">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="gold-rule" />
                            <span className="kicker text-gold-700">{t('about.storyBadge')}</span>
                        </div>
                        <h3 className="serif-display text-3xl sm:text-4xl md:text-5xl text-navy-950 leading-[1.14] mb-7">
                            {t('about.storyHeading1')} <br /> {t('about.storyHeading2')}
                        </h3>
                        <div className="space-y-5 text-navy-700 text-[15px] sm:text-base leading-relaxed font-light">
                            <p>{t('about.storyP1')}</p>
                            <p>{t('about.storyP2')}</p>
                        </div>
                        <div className="flex gap-10 pt-8 mt-8 border-t border-navy-950/[0.08]">
                            <div>
                                <p className="serif-display text-4xl text-navy-950 mb-1">15+</p>
                                <p className="kicker text-navy-500">{t('about.cityCount')}</p>
                            </div>
                            <div className="w-px bg-navy-950/[0.08]" />
                            <div>
                                <p className="serif-display text-4xl text-navy-950 mb-1">500+</p>
                                <p className="kicker text-navy-500">{t('about.lawyerCount')}</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            <div className="space-y-3 sm:space-y-4">
                                <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=500" className="rounded-2xl h-48 sm:h-64 w-full object-cover" alt="Lingkungan hukum" />
                                <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=500" className="rounded-2xl h-60 sm:h-80 w-full object-cover" alt="Pertemuan profesional" />
                            </div>
                            <div className="space-y-3 sm:space-y-4 pt-8">
                                <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=500" className="rounded-2xl h-60 sm:h-80 w-full object-cover" alt="Diskusi tim" />
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500" className="rounded-2xl h-48 sm:h-64 w-full object-cover" alt="Sesi konsultasi" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pillars */}
                <div className="bg-ivory-50 rounded-3xl p-7 sm:p-12 lg:p-16 border border-navy-950/[0.07] mb-20 lg:mb-28">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <span className="gold-rule" />
                            <span className="kicker text-gold-700">{t('about.pillarBadge')}</span>
                            <span className="gold-rule" />
                        </div>
                        <h3 className="serif-display text-3xl sm:text-4xl text-navy-950">{t('about.pillarHeading')}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
                        {[
                            { icon: <Shield size={26} strokeWidth={1.5} />, title: t('about.pillar1Title'), desc: t('about.pillar1Desc') },
                            { icon: <Scale size={26} strokeWidth={1.5} />, title: t('about.pillar2Title'), desc: t('about.pillar2Desc') },
                            { icon: <Heart size={26} strokeWidth={1.5} />, title: t('about.pillar3Title'), desc: t('about.pillar3Desc') }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center mb-6">
                                    {item.icon}
                                </div>
                                <h4 className="font-serif text-xl text-navy-950 mb-3">{item.title}</h4>
                                <p className="text-navy-600 leading-relaxed text-sm font-light">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="serif-display text-3xl sm:text-4xl md:text-5xl text-navy-950 leading-[1.12] mb-5">
                        {t('about.ctaHeading1')} <br />
                        <span className="italic text-gold-600">{t('about.ctaHeading2')}</span>
                    </h2>
                    <p className="text-navy-600 font-light text-base sm:text-lg mb-9 leading-relaxed">{t('about.ctaSub')}</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3.5">
                        <button onClick={() => onNavigate?.('articles')} className="btn btn-ink rounded-full">{t('about.ctaBtn1')}</button>
                        <button onClick={() => onNavigate?.('contact')} className="btn btn-outline-ink rounded-full">{t('about.ctaBtn2')}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
