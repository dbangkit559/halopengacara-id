
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Gavel, User, MessageSquare, ChevronDown, Sparkles, ChevronRight, Globe } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { LAWYER_MARKETPLACE_ENABLED, AUTH_ENABLED } from '../config/features';

interface NavbarProps {
  onNavigate: (page: string) => void;
  pendingBookings?: number;
  user?: any;
  onLogout?: () => void;
}

const LANG_OPTIONS: { code: Language; flag: string; label: string; short: string }[] = [
  { code: 'id', flag: '🇮🇩', label: 'Bahasa Indonesia', short: 'ID' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' },
  { code: 'zh', flag: '🇨🇳', label: '中文', short: '中文' },
];

const Navbar: React.FC<NavbarProps> = ({ onNavigate, pendingBookings = 0, user, onLogout }) => {
  const { language, setLanguage, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const userTimeoutRef = useRef<number | null>(null);
  const langTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
    setShowDropdown(false);
    setShowUserDropdown(false);
    setShowLangDropdown(false);
    setMobileLayananOpen(false);
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setShowDropdown(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => setShowDropdown(false), 200);
  };

  const handleUserMouseEnter = () => {
    if (userTimeoutRef.current) window.clearTimeout(userTimeoutRef.current);
    setShowUserDropdown(true);
  };
  const handleUserMouseLeave = () => {
    userTimeoutRef.current = window.setTimeout(() => setShowUserDropdown(false), 200);
  };

  const handleLangMouseEnter = () => {
    if (langTimeoutRef.current) window.clearTimeout(langTimeoutRef.current);
    setShowLangDropdown(true);
  };
  const handleLangMouseLeave = () => {
    langTimeoutRef.current = window.setTimeout(() => setShowLangDropdown(false), 200);
  };

  const services = [
    ...(LAWYER_MARKETPLACE_ENABLED ? [{ id: 'services', label: t('nav.paketLegalitas'), desc: t('nav.paketLegalitasDesc') }] : []),
    { id: 'ai-hub', label: t('nav.aiLegalHub'), desc: t('nav.aiLegalHubDesc') },
    { id: 'simulation', label: t('nav.simulasiKasus'), desc: t('nav.simulasiKasusDesc') },
  ];

  const getDashboardPage = () => {
    if (!user) return 'login';
    if (user.role === 'ADMIN') return 'admin';
    if (user.role === 'LAWYER') return 'lawyer-portal';
    return 'consultation-list';
  };

  const getDashboardLabel = () => {
    if (!user) return t('nav.masuk');
    if (user.role === 'ADMIN') return t('nav.panelAdmin');
    if (user.role === 'LAWYER') return t('nav.portalAdvokat');
    return t('nav.dashboardKlien');
  };

  const currentLang = LANG_OPTIONS.find(l => l.code === language) || LANG_OPTIONS[0];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 bg-white ${isScrolled
        ? 'py-3 shadow-premium border-b border-slate-200'
        : 'py-5 border-b border-slate-100'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="bg-navy-950 p-2.5 rounded-[1.25rem] shadow-lg shadow-navy-950/10 transition-all group-hover:scale-105 group-hover:rotate-3">
              <Gavel className="h-6 w-6 text-gold-500" />
            </div>
            <span className="font-black text-2xl tracking-tighter text-navy-950">
              <span className="text-gold-500">Halo</span>pengacara<span className="text-gold-500">.id</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div
              className="relative py-2"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest transition-all ${showDropdown ? 'text-gold-600' : 'text-navy-950 hover:text-gold-600'}`}
              >
                {t('nav.layanan')} <ChevronDown size={14} className={`transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-[2rem] shadow-3xl border border-slate-100 p-2 animate-fade-in-up origin-top">
                  {services.map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className="w-full text-left p-3.5 rounded-2xl hover:bg-slate-50 transition-all flex items-start gap-4 group/item"
                    >
                      <div className="bg-slate-100 p-2.5 rounded-xl text-slate-400 group-hover/item:bg-navy-950 group-hover/item:text-gold-500 transition-all">
                        <Sparkles size={16} />
                      </div>
                      <div className="flex-1">
                        <span className="block font-black text-[10px] uppercase tracking-widest text-navy-950 mb-0.5">{item.label}</span>
                        <span className="block text-[9px] font-bold text-slate-400 leading-tight uppercase">{item.desc}</span>
                      </div>
                      <ChevronRight size={14} className="text-slate-200 mt-1 opacity-0 group-hover/item:opacity-100 transition-all -translate-x-1 group-hover/item:translate-x-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => handleNavClick('articles')} className="text-[11px] font-black uppercase tracking-widest text-navy-950 hover:text-gold-600 transition-all py-2">{t('nav.literasi')}</button>
            <button onClick={() => handleNavClick('glossary')} className="text-[11px] font-black uppercase tracking-widest text-navy-950 hover:text-gold-600 transition-all py-2">{t('nav.pustaka')}</button>
            {LAWYER_MARKETPLACE_ENABLED && (
              <button onClick={() => handleNavClick('directory')} className="text-[11px] font-black uppercase tracking-widest text-navy-950 hover:text-gold-600 transition-all py-2">{t('nav.cariAdvokat')}</button>
            )}
            <button onClick={() => handleNavClick('about')} className="text-[11px] font-black uppercase tracking-widest text-navy-950 hover:text-gold-600 transition-all py-2">{t('nav.visiKami')}</button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div
              className="relative py-2"
              onMouseEnter={handleLangMouseEnter}
              onMouseLeave={handleLangMouseLeave}
            >
              <button
                className="flex items-center gap-2 px-3 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-gold-400 transition-all group shadow-sm"
                title={t('lang.switchTo')}
              >
                <Globe size={14} className="text-slate-400 group-hover:text-gold-500 transition-colors" />
                <span className="text-[11px] font-black text-navy-950 uppercase tracking-widest">{currentLang.flag} {currentLang.short}</span>
                <ChevronDown size={12} className={`text-slate-400 transition-transform duration-300 ${showLangDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showLangDropdown && (
                <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-[1.5rem] shadow-3xl border border-slate-100 p-2 animate-fade-in-up origin-top-right z-50">
                  {LANG_OPTIONS.map(opt => (
                    <button
                      key={opt.code}
                      onClick={() => { setLanguage(opt.code); setShowLangDropdown(false); }}
                      className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition-all ${language === opt.code
                        ? 'bg-navy-950 text-white'
                        : 'hover:bg-slate-50 text-navy-950'
                        }`}
                    >
                      <span className="text-lg leading-none">{opt.flag}</span>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest">{opt.short}</span>
                        <span className={`text-[9px] font-bold ${language === opt.code ? 'text-gold-400' : 'text-slate-400'}`}>{opt.label}</span>
                      </div>
                      {language === opt.code && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-gold-500"></div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {LAWYER_MARKETPLACE_ENABLED && (
              <button
                onClick={() => handleNavClick('consultation-list')}
                className="p-3 text-navy-950 hover:bg-slate-50 rounded-2xl transition-all relative group"
                title={t('nav.konsultasiSaya')}
              >
                <MessageSquare size={20} />
                {pendingBookings > 0 && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-gold-500 text-white text-[8px] flex items-center justify-center rounded-full border-2 border-white font-black animate-pulse">
                    {pendingBookings}
                  </span>
                )}
              </button>
            )}

            <div className="h-6 w-px bg-slate-200 mx-2"></div>

            {user ? (
              <div
                className="relative"
                onMouseEnter={handleUserMouseEnter}
                onMouseLeave={handleUserMouseLeave}
              >
                <button
                  onClick={() => handleNavClick(getDashboardPage())}
                  className="flex items-center gap-3 pl-2 pr-5 py-2.5 bg-slate-50 rounded-2xl border border-slate-200 hover:bg-white transition-all group shadow-sm"
                >
                  {user.avatar ? (
                    <img src={user.avatar} className="w-8 h-8 rounded-xl object-cover border border-slate-200 shadow-sm" alt={user.name} />
                  ) : (
                    <div className="w-8 h-8 rounded-xl bg-navy-950 flex items-center justify-center text-gold-500">
                      <User size={16} />
                    </div>
                  )}
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-black uppercase tracking-widest text-navy-950">{getDashboardLabel()}</span>
                    <span className="text-[8px] text-slate-400 font-bold uppercase truncate max-w-[80px]">{user.name}</span>
                  </div>
                  <ChevronDown size={12} className={`text-slate-400 transition-transform ${showUserDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showUserDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-3xl border border-slate-100 p-2 animate-fade-in-up origin-top-right">
                    <button
                      onClick={() => handleNavClick(getDashboardPage())}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-navy-950"
                    >
                      <User size={14} className="text-slate-400" />
                      {t('nav.dashboard')}
                    </button>
                    <div className="h-px bg-slate-50 my-1"></div>
                    <button
                      onClick={() => onLogout?.()}
                      className="w-full text-left p-3 rounded-xl hover:bg-red-50 transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-red-600"
                    >
                      <X size={14} />
                      {t('nav.keluarAkun')}
                    </button>
                  </div>
                )}
              </div>
            ) : AUTH_ENABLED ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('login')}
                  className="px-6 py-3 text-navy-950 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-50 rounded-2xl transition-all"
                >
                  {t('nav.masuk')}
                </button>
                {LAWYER_MARKETPLACE_ENABLED && (
                  <button
                    onClick={() => handleNavClick('register')}
                    className="bg-navy-950 text-white px-7 py-3.5 rounded-2xl hover:bg-gold-500 transition-all shadow-xl shadow-navy-950/10 font-black text-[10px] uppercase tracking-[0.25em] active:scale-95"
                  >
                    {t('nav.daftarAdvokat')}
                  </button>
                )}
              </div>
            ) : null}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="p-2.5 text-navy-950 hover:bg-slate-50 rounded-2xl transition-all flex items-center gap-1"
              >
                <span className="text-base leading-none">{currentLang.flag}</span>
                <ChevronDown size={12} className="text-slate-400" />
              </button>
              {showLangDropdown && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-3xl border border-slate-100 p-2 animate-fade-in-up origin-top-right z-50">
                  {LANG_OPTIONS.map(opt => (
                    <button
                      key={opt.code}
                      onClick={() => { setLanguage(opt.code); setShowLangDropdown(false); }}
                      className={`w-full text-left p-3 rounded-xl flex items-center gap-3 transition-all ${language === opt.code ? 'bg-navy-950 text-white' : 'hover:bg-slate-50 text-navy-950'}`}
                    >
                      <span className="text-lg">{opt.flag}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">{opt.label}</span>
                      {language === opt.code && <div className="ml-auto w-2 h-2 rounded-full bg-gold-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {LAWYER_MARKETPLACE_ENABLED && (
              <button
                onClick={() => handleNavClick('consultation-list')}
                className="p-2.5 text-navy-950 relative"
              >
                <MessageSquare size={24} />
                {pendingBookings > 0 && <span className="absolute top-1 right-1 w-3 h-3 bg-gold-500 rounded-full border-2 border-white"></span>}
              </button>
            )}
            <button onClick={() => setIsOpen(!isOpen)} className="text-navy-950 p-2.5 hover:bg-slate-50 rounded-2xl transition-all active:scale-90">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] bg-white shadow-3xl transition-all duration-500 ease-in-out border-t border-slate-100 overflow-y-auto custom-scrollbar z-40 ${isOpen ? 'h-[calc(100vh-73px)] opacity-100' : 'h-0 opacity-0 pointer-events-none'
          }`}
      >
        <div className="px-8 py-12 space-y-2 pb-32">
          <button onClick={() => handleNavClick('home')} className="block w-full text-left py-5 text-sm font-black text-navy-950 border-b border-slate-50 uppercase tracking-[0.3em]">{t('nav.beranda')}</button>

          <div className="border-b border-slate-50">
            <button
              onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
              className="flex items-center justify-between w-full text-left py-5 text-sm font-black text-navy-950 uppercase tracking-[0.3em]"
            >
              {t('nav.layanan')}
              <ChevronDown size={20} className={`transition-transform duration-500 ${mobileLayananOpen ? 'rotate-180 text-gold-500' : 'text-slate-400'}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${mobileLayananOpen ? 'max-h-[600px] pb-6' : 'max-h-0'}`}>
              <div className="grid grid-cols-1 gap-3 pl-4">
                {services.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="w-full text-left py-5 px-5 rounded-[2rem] bg-slate-50 flex flex-col gap-1.5 transition-all active:bg-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles size={14} className="text-gold-500" />
                      <span className="text-[11px] font-black uppercase tracking-widest text-navy-950">{item.label}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight pl-6">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={() => handleNavClick('articles')} className="block w-full text-left py-5 text-sm font-black text-navy-950 border-b border-slate-50 uppercase tracking-[0.3em]">{t('nav.literasi')}</button>
          <button onClick={() => handleNavClick('glossary')} className="block w-full text-left py-5 text-sm font-black text-navy-950 border-b border-slate-50 uppercase tracking-[0.3em]">{t('nav.pustaka')}</button>
          {LAWYER_MARKETPLACE_ENABLED && (
            <button onClick={() => handleNavClick('directory')} className="block w-full text-left py-5 text-sm font-black text-navy-950 border-b border-slate-50 uppercase tracking-[0.3em]">{t('nav.direktori')}</button>
          )}
          <button onClick={() => handleNavClick('about')} className="block w-full text-left py-5 text-sm font-black text-navy-950 border-b border-slate-50 uppercase tracking-[0.3em]">{t('nav.visiPlatform')}</button>

          <div className="pt-12 grid grid-cols-1 gap-4">
            {user ? (
              <>
                <button
                  onClick={() => handleNavClick(getDashboardPage())}
                  className="w-full bg-navy-950 text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-2xl flex items-center justify-center gap-3"
                >
                  <User size={18} className="text-gold-500" />
                  {getDashboardLabel()}
                </button>
                <button
                  onClick={() => { onLogout?.(); setIsOpen(false); }}
                  className="w-full bg-slate-50 text-red-600 py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] border border-red-50"
                >
                  {t('nav.keluarAkun')}
                </button>
              </>
            ) : AUTH_ENABLED ? (
              <>
                <button onClick={() => handleNavClick('login')} className="w-full text-center text-navy-950 font-black py-6 border-2 border-slate-100 rounded-[2rem] uppercase text-xs tracking-[0.4em] active:bg-slate-50">{t('nav.masukAkun')}</button>
                {LAWYER_MARKETPLACE_ENABLED && (
                  <button onClick={() => handleNavClick('register')} className="w-full bg-navy-950 text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-2xl active:bg-navy-900/90">{t('nav.daftarAdvokat')}</button>
                )}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
