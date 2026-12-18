
import React, { useState } from 'react';
import { Search, Filter, ChevronDown, CheckCircle2, SlidersHorizontal, MapPin } from 'lucide-react';
import { Lawyer, Specialization } from '../types';
import LawyerShopCard from './LawyerShopCard';
import { useLanguage } from '../contexts/LanguageContext';

interface AdvocateDirectoryProps {
    lawyers: Lawyer[];
    onNavigate: (page: string) => void;
    onSelectLawyer: (lawyer: Lawyer) => void;
}

const AdvocateDirectory: React.FC<AdvocateDirectoryProps> = ({ lawyers, onNavigate, onSelectLawyer }) => {
    const { t } = useLanguage();
    const [searchCriteria, setSearchCriteria] = useState<{ term: string, location: string, spec: string }>({ term: '', location: '', spec: '' });
    const [sortBy, setSortBy] = useState<'default' | 'rating-desc' | 'price-asc' | 'price-desc'>('default');

    // Filter Logic
    let filteredLawyers = lawyers.filter(l => {
        const matchTerm = !searchCriteria.term || l.name.toLowerCase().includes(searchCriteria.term.toLowerCase()) || l.about.toLowerCase().includes(searchCriteria.term.toLowerCase());
        const matchLoc = !searchCriteria.location || l.location === searchCriteria.location;
        const matchSpec = !searchCriteria.spec || l.specialization.some(s => s === searchCriteria.spec);
        return matchTerm && matchLoc && matchSpec;
    });

    // Sort Logic
    if (sortBy === 'rating-desc') {
        filteredLawyers = [...filteredLawyers].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price-asc') {
        filteredLawyers = [...filteredLawyers].sort((a, b) => a.hourlyRate - b.hourlyRate);
    } else if (sortBy === 'price-desc') {
        filteredLawyers = [...filteredLawyers].sort((a, b) => b.hourlyRate - a.hourlyRate);
    }

    const locations = ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat', 'Surabaya', 'Bandung'];
    const specializations = Object.values(Specialization);

    return (
        <div className="pt-28 pb-24 bg-[#F8FAFC] min-h-screen animate-fade-in font-sans">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-navy-950 tracking-tight mb-2">{t('dir.title')}</h1>
                    <p className="text-slate-500 text-sm">{t('dir.subtitle')}</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filter */}
                    <aside className="w-full lg:w-64 shrink-0 space-y-6">

                        {/* Search Box */}
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                            <div className="relative">
                                <Search className="absolute top-3 left-3 text-slate-400" size={16} />
                                <input
                                    type="text"
                                    placeholder={t('dir.searchPlaceholder')}
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-navy-900 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                                    value={searchCriteria.term}
                                    onChange={(e) => setSearchCriteria({ ...searchCriteria, term: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Filter Groups */}
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-100">
                                <SlidersHorizontal size={16} className="text-navy-950" />
                                <span className="font-black text-xs uppercase tracking-widest text-navy-950">{t('dir.filter')}</span>
                            </div>

                            {/* Locations */}
                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('dir.location')}</h4>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="location"
                                            checked={searchCriteria.location === ''}
                                            onChange={() => setSearchCriteria({ ...searchCriteria, location: '' })}
                                            className="w-4 h-4 text-navy-950 focus:ring-navy-950 border-gray-300"
                                        />
                                        <span className="text-xs font-medium text-slate-600 group-hover:text-navy-950">{t('dir.allLocations')}</span>
                                    </label>
                                    {locations.map(loc => (
                                        <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="location"
                                                checked={searchCriteria.location === loc}
                                                onChange={() => setSearchCriteria({ ...searchCriteria, location: loc })}
                                                className="w-4 h-4 text-navy-950 focus:ring-navy-950 border-gray-300"
                                            />
                                            <span className="text-xs font-medium text-slate-600 group-hover:text-navy-950">{t('loc.' + loc)}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Specialization */}
                            <div>
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{t('dir.spec')}</h4>
                                <div className="space-y-2">
                                    {specializations.map(spec => (
                                        <label key={spec} className="flex items-center gap-3 cursor-pointer group">
                                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${searchCriteria.spec === spec ? 'bg-navy-950 border-navy-950' : 'border-slate-300 bg-white'}`}>
                                                {searchCriteria.spec === spec && <CheckCircle2 size={10} className="text-white" />}
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={searchCriteria.spec === spec}
                                                onChange={() => setSearchCriteria({ ...searchCriteria, spec: searchCriteria.spec === spec ? '' : spec })}
                                            />
                                            <span className="text-xs font-medium text-slate-600 group-hover:text-navy-950">{t('spec.' + spec)}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={() => setSearchCriteria({ term: '', location: '', spec: '' })}
                                className="w-full py-2.5 mt-4 border border-slate-200 text-slate-400 rounded-xl font-bold text-xs hover:border-red-500 hover:text-red-500 transition-all"
                            >
                                {t('dir.reset')}
                            </button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Toolbar */}
                        <div className="flex flex-wrap justify-between items-center mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-bold text-slate-500">{t('dir.showing')} <span className="text-navy-950">{filteredLawyers.length}</span> {t('dir.lawyers')}</p>

                            <div className="flex items-center gap-3">
                                <span className="text-xs font-medium text-slate-400">{t('dir.sort')}:</span>
                                <div className="relative">
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as any)}
                                        className="appearance-none bg-slate-50 border border-slate-200 text-navy-950 text-xs font-bold py-2 pl-3 pr-8 rounded-lg outline-none focus:border-navy-950 cursor-pointer"
                                    >
                                        <option value="default">{t('dir.relevant')}</option>
                                        <option value="rating-desc">{t('dir.rating')}</option>
                                        <option value="price-asc">{t('dir.priceAsc')}</option>
                                        <option value="price-desc">{t('dir.priceDesc')}</option>
                                    </select>
                                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredLawyers.map(lawyer => (
                                <LawyerShopCard
                                    key={lawyer.id}
                                    lawyer={lawyer}
                                    onClick={() => {
                                        onSelectLawyer(lawyer);
                                        onNavigate('lawyer-detail');
                                    }}
                                />
                            ))}
                        </div>

                        {filteredLawyers.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                                    <Search size={24} className="text-slate-400" />
                                </div>
                                <h3 className="text-lg font-bold text-navy-950 mb-1">{t('dir.notFound')}</h3>
                                <p className="text-slate-500 text-sm">{t('dir.tryAdjust')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvocateDirectory;
