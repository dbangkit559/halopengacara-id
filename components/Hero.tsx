
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, MapPin, Briefcase, ChevronDown, Sparkles, Clock, History, X, ArrowRight, Gavel } from 'lucide-react';
import { LOCATIONS } from '../constants';
import { Specialization } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onSearch: (term: string, location: string, specialization: string) => void;
}

interface Suggestion {
  type: 'specialization' | 'location' | 'history';
  value: string;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const { t } = useLanguage();

  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [spec, setSpec] = useState('');

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const mockHistory = useMemo(() => [
    "Sengketa Tanah",
    "Perceraian",
    "Kontrak Kerja",
    "Utang Piutang",
    "Pencemaran Nama Baik"
  ], []);

  const allSuggestions: Suggestion[] = useMemo(() => [
    ...mockHistory.map(h => ({ type: 'history' as const, value: h })),
    ...Object.values(Specialization).map(s => ({ type: 'specialization' as const, value: s })),
    ...LOCATIONS.map(l => ({ type: 'location' as const, value: l }))
  ], [mockHistory]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setActiveIndex(-1);

    if (value.trim().length > 0) {
      const filtered = allSuggestions.filter(item =>
        item.value.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    if (suggestion.type === 'location') {
      setLocation(suggestion.value);
    } else if (suggestion.type === 'specialization') {
      setSpec(suggestion.value);
    } else {
      setSearchTerm(suggestion.value);
    }
    setShowSuggestions(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter' && activeIndex !== -1) {
      e.preventDefault();
      handleSuggestionClick(suggestions[activeIndex]);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm, location, spec);
    const element = document.getElementById('directory');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative bg-navy-950 text-white pt-44 pb-36 overflow-hidden isolate">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop"
          alt="Legal Background"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/95 via-navy-950/90 to-navy-950/100"></div>
      </div>

      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Subtle Branding Integration */}
          <div className="flex justify-center items-center gap-3 mb-10 opacity-60">
            <Gavel className="h-5 w-5 text-gold-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400">
              <span className="text-gold-500">Halo</span>pengacara.id
            </span>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-2.5 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-xl animate-fade-in-up">
            <Sparkles size={14} className="text-gold-400" />
            <span className="text-gold-100 font-black text-[9px] tracking-[0.4em] uppercase">{t('hero.tagline')}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-[1.1] drop-shadow-sm">
            {t('hero.heading1')} <br />
            <span className="text-gold-500 italic">{t('hero.heading2')}</span>
          </h1>

          <p className="text-lg text-slate-300 mb-12 max-w-xl mx-auto leading-relaxed font-medium opacity-80 uppercase tracking-tight">
            {t('hero.description')}
          </p>

          <form onSubmit={handleSearchSubmit} className="bg-white/95 backdrop-blur-sm p-2.5 rounded-[2.5rem] shadow-3xl flex flex-col md:flex-row gap-2.5 items-center max-w-5xl mx-auto border border-white/10 relative z-20 transition-all duration-500">
            <div className="flex-1 w-full relative group" ref={searchRef}>
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400 group-focus-within:text-gold-500 transition-colors" />
              </div>
              <input
                ref={inputRef}
                type="text"
                className="block w-full pl-14 pr-12 py-5 bg-slate-50 border-transparent rounded-[1.75rem] focus:bg-white focus:ring-2 focus:ring-gold-400/20 focus:border-gold-400 text-slate-900 placeholder:text-slate-400 transition-all font-bold text-xs uppercase tracking-tight"
                placeholder={t('hero.searchPlaceholder')}
                value={searchTerm}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
                autoComplete="off"
              />
              {searchTerm && (
                <button type="button" onClick={clearSearch} className="absolute inset-y-0 right-0 pr-6 flex items-center text-slate-300 hover:text-navy-950 transition-colors">
                  <X size={14} />
                </button>
              )}

              <div className={`absolute top-full left-0 right-0 mt-4 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-3xl border border-slate-200/50 overflow-hidden z-50 p-3 origin-bottom transition-all duration-500 ease-out ${showSuggestions && suggestions.length > 0 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-[0.98] pointer-events-none'}`}>
                <div className="max-h-[360px] overflow-y-auto custom-scrollbar space-y-1">
                  {suggestions.map((item, index) => (
                    <div
                      key={index}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSuggestionClick(item);
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 rounded-2xl transition-all cursor-pointer group/item
                            ${index === activeIndex ? 'bg-gold-50 shadow-inner' : 'hover:bg-slate-50'}
                          `}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl transition-all duration-300 ${item.type === 'location' ? 'bg-blue-50 text-blue-500' :
                          item.type === 'history' ? 'bg-slate-100 text-slate-500' :
                            'bg-gold-50 text-gold-500'
                          } ${index === activeIndex ? 'scale-110' : ''}`}>
                          {item.type === 'location' ? <MapPin size={14} /> : item.type === 'history' ? <Clock size={14} /> : <Briefcase size={14} />}
                        </div>
                        <span className={`text-[11px] font-black uppercase tracking-tight transition-colors duration-300 ${index === activeIndex ? 'text-navy-950' : 'text-slate-600'}`}>
                          {item.type === 'location' ? t('loc.' + item.value) : item.type === 'specialization' ? t('spec.' + item.value) : item.value}
                        </span>
                      </div>

                      <div className={`transition-all duration-300 ${index === activeIndex ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}>
                        <ArrowRight size={14} className="text-gold-500" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-slate-50 mt-1 flex items-center justify-between">
                  <span className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]">{t('hero.navigatorReady')}</span>
                  <Sparkles size={10} className="text-gold-500 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-52 relative group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <MapPin className="h-4 w-4 text-slate-400 group-focus-within:text-gold-500 transition-colors" />
              </div>
              <select
                className="block w-full pl-14 pr-10 py-5 bg-slate-50 border-transparent rounded-[1.75rem] focus:bg-white text-navy-950 appearance-none cursor-pointer transition-all font-bold text-[10px] uppercase tracking-[0.2em] truncate focus:ring-2 focus:ring-gold-400/20"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">{t('hero.allLocations')}</option>
                {LOCATIONS.map(loc => <option key={loc} value={loc}>{t('loc.' + loc)}</option>)}
              </select>
              <div className="absolute inset-y-0 right-0 pr-6 flex items-center pointer-events-none transition-transform group-hover:translate-y-0.5"><ChevronDown size={12} className="text-slate-400" /></div>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-12 py-5 bg-gold-500 hover:bg-navy-950 text-navy-950 hover:text-white font-black uppercase tracking-[0.25em] rounded-[1.75rem] transition-all duration-500 shadow-xl shadow-gold-500/20 active:scale-95 text-[11px] flex items-center justify-center gap-3 group whitespace-nowrap"
            >
              {t('hero.searchButton')}
              <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-2" />
            </button>
          </form>

          <div className="mt-10 flex flex-wrap justify-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-1000">
            <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(217,119,6,0.8)]"></div><span className="text-[10px] font-black uppercase tracking-widest text-slate-200">{t('hero.trust1')}</span></div>
            <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(217,119,6,0.8)]"></div><span className="text-[10px] font-black uppercase tracking-widest text-slate-200">{t('hero.trust2')}</span></div>
            <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(217,119,6,0.8)]"></div><span className="text-[10px] font-black uppercase tracking-widest text-slate-200">{t('hero.trust3')}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
