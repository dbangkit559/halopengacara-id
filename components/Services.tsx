
import React, { useState } from 'react';
import { MOCK_SERVICES } from '../constants';
import { ServicePackage, ServiceCategory } from '../types';
import {
  Building2, Briefcase, Copyright, FileText, AlertTriangle, Users,
  CheckCircle, Clock, ShieldCheck, ArrowRight, Wallet, Sparkles, Award
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ServicesProps {
  onServiceClick?: (service: ServicePackage) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'ALL'>('ALL');

  const filteredServices = activeCategory === 'ALL'
    ? MOCK_SERVICES
    : MOCK_SERVICES.filter(service => service.category === activeCategory);

  const getIcon = (id: string) => {
    switch (id) {
      case 'building': return <Building2 size={22} />;
      case 'briefcase': return <Briefcase size={22} />;
      case 'copyright': return <Copyright size={22} />;
      case 'file-text': return <FileText size={22} />;
      default: return <Briefcase size={22} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full bg-navy-900 text-gold-400 text-[9px] font-black uppercase tracking-[0.4em] mb-6 animate-fade-in-up shadow-xl">
            <Award size={12} /> {t('services.heroBadge')}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter mb-6 leading-tight">
            {t('services.heroHeading1')} <br /> <span className="text-gold-500">{t('services.heroHeading2')}</span>
          </h1>
          <p className="text-base text-slate-500 leading-relaxed font-medium">
            {t('services.heroSub')}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-16">
          {[
            { id: 'ALL', label: t('services.filterAll') },
            { id: 'BUSINESS', label: t('services.filterBusiness') },
            { id: 'IP', label: t('services.filterIP') },
            { id: 'CONTRACT', label: t('services.filterContract') },
            { id: 'LITIGATION', label: t('services.filterLitigation') },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${activeCategory === cat.id
                ? 'bg-navy-900 text-white shadow-xl shadow-navy-900/10'
                : 'bg-white text-slate-400 border border-slate-100 hover:text-navy-900'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, i) => (
            <div
              key={service.id}
              className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(15,23,42,0.12)] hover:-translate-y-3 transition-all duration-500 flex flex-col overflow-hidden group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
              onClick={() => onServiceClick && onServiceClick(service)}
            >
              <div className="p-9 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-8">
                  <div className="bg-slate-50 p-4 rounded-2xl text-navy-900 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500">
                    {getIcon(service.iconId)}
                  </div>
                  <span className="text-[8px] font-black bg-slate-900 text-gold-400 px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('services.detail')}
                  </span>
                </div>

                <div className="mb-3 flex items-center gap-2">
                  <span className="text-[8px] font-black text-gold-600 uppercase tracking-[0.2em]">{service.category}</span>
                  <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">{service.processingTime}</span>
                </div>

                <h3 className="text-xl font-black text-navy-900 mb-3 group-hover:text-gold-600 transition-colors tracking-tight leading-tight">{service.title}</h3>
                <p className="text-xs text-slate-500 mb-8 leading-relaxed italic line-clamp-3">
                  "{service.description}"
                </p>

                <div className="space-y-3 mb-10 flex-1">
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-tight">
                      <div className="w-1 h-1 bg-gold-500 rounded-full"></div>
                      <span className="line-clamp-1">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('common.startingFrom').split(' ')[0]}</p>
                    <p className="text-xl font-black text-navy-900 tracking-tighter">Rp {service.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-24 bg-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-premium">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-navy-900 tracking-tighter mb-6 leading-tight">{t('services.ctaHeading')}</h2>
            <p className="text-slate-500 text-base mb-10 max-w-xl mx-auto font-medium">{t('services.ctaSub')}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="bg-navy-900 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-gold-500 transition-all shadow-xl active:scale-95">{t('services.ctaBtn1')}</button>
              <button className="bg-white text-navy-900 border-2 border-slate-100 px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all">{t('services.ctaBtn2')}</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
