import React from 'react';
import { Star, MapPin, Clock, ShieldCheck, MessageSquare } from 'lucide-react';
import { Lawyer } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LawyerShopCardProps {
    lawyer: Lawyer;
    onClick?: () => void;
}

const LawyerShopCard: React.FC<LawyerShopCardProps> = ({ lawyer, onClick }) => {
    const { t } = useLanguage();

    return (
        <div
            className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-gold-500/30 transition-all duration-300 cursor-pointer flex flex-col h-full"
            onClick={onClick}
        >
            {/* Product Image Section */}
            <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                    src={lawyer.imageUrl}
                    alt={lawyer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {lawyer.isFeatured && (
                        <span className="bg-navy-950 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                            {t('common.featured')}
                        </span>
                    )}
                    {lawyer.isVerified && (
                        <span className="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide flex items-center gap-1">
                            <ShieldCheck size={12} /> {t('common.verified')}
                        </span>
                    )}
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-2 py-1 rounded-lg shadow-sm flex items-center gap-1">
                    <Star size={12} className="text-gold-500 fill-gold-500" />
                    <span className="text-xs font-bold text-navy-900">{lawyer.rating}</span>
                    <span className="text-[10px] text-slate-400">({lawyer.reviewCount})</span>
                </div>
            </div>

            {/* Product Details */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                            <p className="text-[10px] font-bold text-gold-600 uppercase tracking-wider mb-1">{t('spec.' + lawyer.specialization[0])}</p>
                            <h3 className="text-lg font-bold text-navy-900 leading-tight line-clamp-2 group-hover:text-gold-600 transition-colors">{lawyer.name}</h3>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
                        <MapPin size={14} className="text-slate-400" />
                        <span>{t('loc.' + lawyer.location)}</span>
                        <span className="text-slate-300">•</span>
                        <Clock size={14} className="text-slate-400" />
                        <span>{lawyer.experienceYears} {t('common.expYears')}</span>
                    </div>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-4 border-t border-slate-100 mt-2">
                    <div className="flex flex-col gap-1 mb-4">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">{t('common.consFee')}</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-xl font-black text-navy-900">IDR {(lawyer.hourlyRate / 1000).toLocaleString('id-ID')}rb</span>
                            <span className="text-xs text-slate-400 font-medium">/ 60 {t('common.minutes')}</span>
                        </div>
                    </div>

                    <button className="w-full bg-white border-2 border-navy-950 text-navy-950 py-2.5 rounded-lg font-bold text-sm hover:bg-navy-950 hover:text-white transition-all flex items-center justify-center gap-2 group-hover:shadow-lg">
                        <MessageSquare size={16} />
                        {t('common.bookNow')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LawyerShopCard;
