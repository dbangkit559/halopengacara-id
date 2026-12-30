import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, MessageSquare, ChevronDown, Sparkles, ChevronRight, Globe, Scale, BookOpen, Library, Sparkle, ListChecks, FileText, FileSearch, HelpCircle, Search, Layers, Calculator, MessageCircleQuestion, ScrollText, History, Gavel, Landmark } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { LAWYER_MARKETPLACE_ENABLED, AUTH_ENABLED } from '../config/features';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  onNavigate: (page: string) => void;
  pendingBookings?: number;
  user?: any;
  onLogout?: () => void;
  onOpenSearch?: () => void;
  /** true = halaman saat ini punya header gelap (navy) di bagian atas */
  darkHeader?: boolean;
}

const LANG_OPTIONS: { code: Language; flag: string; label: string; short: string }[] = [
  { code: 'id', flag: '🇮🇩', label: 'Bahasa Indonesia', short: 'ID' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' },
  { code: 'zh', flag: '🇨🇳', label: '中文', short: '中文' },
];

const Navbar: React.FC<NavbarProps> = ({ onNavigate, pendingBookings = 0, user, onLogout, onOpenSearch, darkHeader = false }) => {
  const { language, setLanguage, t } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showToolsDropdown, setShowToolsDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const toolsTimeoutRef = useRef<number | null>(null);
  const userTimeoutRef = useRef<number | null>(null);
  const langTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
    setShowDropdown(false);
    setShowToolsDropdown(false);
    setShowUserDropdown(false);
    setShowLangDropdown(false);
    setMobileLayananOpen(false);
    setMobileToolsOpen(false);
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setShowDropdown(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => setShowDropdown(false), 180);
  };

  const handleToolsEnter = () => {
    if (toolsTimeoutRef.current) window.clearTimeout(toolsTimeoutRef.current);
    setShowToolsDropdown(true);
  };
  const handleToolsLeave = () => {
    toolsTimeoutRef.current = window.setTimeout(() => setShowToolsDropdown(false), 180);
  };

  const handleUserMouseEnter = () => {
    if (userTimeoutRef.current) window.clearTimeout(userTimeoutRef.current);
    setShowUserDropdown(true);
  };
  const handleUserMouseLeave = () => {
    userTimeoutRef.current = window.setTimeout(() => setShowUserDropdown(false), 180);
  };

  const handleLangMouseEnter = () => {
    if (langTimeoutRef.current) window.clearTimeout(langTimeoutRef.current);
    setShowLangDropdown(true);
  };
  const handleLangMouseLeave = () => {
    langTimeoutRef.current = window.setTimeout(() => setShowLangDropdown(false), 180);
  };

  const eduItems = [
    ...(LAWYER_MARKETPLACE_ENABLED ? [{ id: 'services', label: t('nav.paketLegalitas'), desc: t('nav.paketLegalitasDesc'), icon: <Scale size={16} /> }] : []),
    { id: 'category-hub', label: t('nav.hubKategori'), desc: t('nav.hubKategoriDesc'), icon: <Layers size={16} /> },
    { id: 'pasal', label: t('nav.cariPasal'), desc: t('nav.cariPasalDesc'), icon: <FileSearch size={16} /> },
    { id: 'regulasi', label: t('nav.ringkasanRegulasi'), desc: t('nav.ringkasanRegulasiDesc'), icon: <ScrollText size={16} /> },
    { id: 'linimasa', label: 'Linimasa Hukum', desc: 'Timeline perubahan KUHP, UU ITE, UU PDP, dan Ketenagakerjaan', icon: <History size={16} /> },
    { id: 'yurisprudensi', label: 'Putusan & Yurisprudensi', desc: 'Ringkasan putusan MK & MA beserta kaidah hukumnya', icon: <Gavel size={16} /> },
    { id: 'flashcard', label: 'Flashcard Istilah', desc: 'Kartu belajar interaktif istilah hukum Latin & Belanda', icon: <Layers size={16} /> },
    { id: 'hierarki-hukum', label: 'Hierarki Hukum', desc: 'Piramida tata urutan peraturan UU 12/2011', icon: <BookOpen size={16} /> },
    { id: 'alur-peradilan', label: 'Alur Peradilan', desc: '4 lingkungan peradilan dan tahapan upaya hukum', icon: <Landmark size={16} /> },
    { id: 'direktori-resmi', label: 'Direktori Resmi', desc: 'Tautan lembaga hukum, pengaduan & portal JDIH/MK/MA', icon: <Scale size={16} /> },
    { id: 'belajar-hukum', label: 'Belajar Hukum Dasar', desc: '4 modul fondasi perdata, pidana, kontrak & ketenagakerjaan', icon: <BookOpen size={16} /> },
    { id: 'panduan-darurat', label: 'Panduan Darurat', desc: 'Survival kit saat menghadapi PHK mendadak & penipuan online', icon: <ListChecks size={16} /> },
    { id: 'ruang-tanya', label: t('nav.klinikHukum'), desc: t('nav.klinikHukumDesc'), icon: <MessageCircleQuestion size={16} /> },
    { id: 'guides', label: t('nav.panduanAlur'), desc: t('nav.panduanAlurDesc'), icon: <ListChecks size={16} /> },
    { id: 'templates', label: t('nav.contohSurat'), desc: t('nav.contohSuratDesc'), icon: <FileText size={16} /> },
    { id: 'quiz', label: t('nav.kuisHukum'), desc: t('nav.kuisHukumDesc'), icon: <HelpCircle size={16} /> },
  ];

  const toolItems = [
    { id: 'calculator', label: t('nav.kalkulatorHukum'), desc: t('nav.kalkulatorHukumDesc'), icon: <Calculator size={16} /> },
    { id: 'kalkulator-properti', label: 'Kalkulator Properti', desc: 'Estimasi PPh Final, BPHTB (UU HKPD) & biaya PPAT/AJB', icon: <Calculator size={16} /> },
    { id: 'laporan-polisi', label: 'Checklist Laporan Polisi', desc: 'Kesiapan bukti & tahapan SPKT, lidik, sidik, SP2HP', icon: <ListChecks size={16} /> },
    { id: 'bantuan-hukum', label: 'Cek Bantuan Hukum', desc: 'Cek kelayakan bantuan hukum gratis (UU 16/2011)', icon: <Scale size={16} /> },
    { id: 'buat-surat', label: 'Buat Draf Surat', desc: 'Generator surat somasi, bipartit & kuasa ke PDF resmi', icon: <FileText size={16} /> },
    { id: 'legal-checkup', label: 'Legal Check-Up UMKM', desc: 'Diagnostik kesiapan hukum usaha dengan skor & checklist', icon: <ListChecks size={16} /> },
    { id: 'ai-tools', label: 'Bahasa Awam & Kronologi', desc: 'Sederhanakan teks hukum & susun kronologi perkara dengan AI', icon: <FileText size={16} /> },
    { id: 'bandingkan-kontrak', label: 'Pembanding Kontrak', desc: 'Bandingkan draf kontrak lama vs revisi dengan AI', icon: <FileText size={16} /> },
    { id: 'ai-hub', label: t('nav.aiLegalHub'), desc: t('nav.aiLegalHubDesc'), icon: <Sparkles size={16} /> },
    { id: 'simulation', label: t('nav.simulasiKasus'), desc: t('nav.simulasiKasusDesc'), icon: <Sparkle size={16} /> },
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
  // Navbar transparan di atas: bila header halaman gelap -> teks terang; selain itu teks gelap.
  // Setelah scroll, latar navbar menjadi ivory -> teks selalu gelap.
  const light = darkHeader && !isScrolled;
  const navText = light ? 'text-ivory-50' : 'text-navy-900';
  const navLink = light ? 'text-ivory-50 hover:text-gold-300' : 'text-navy-900 hover:text-gold-700';
  const iconBtn = light ? 'text-ivory-50 hover:bg-white/10' : 'text-navy-900 hover:bg-navy-900/5';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-ivory-50/90 backdrop-blur-xl border-b border-navy-950/[0.07] shadow-[0_4px_24px_rgba(11,45,107,0.06)] py-3'
          : 'bg-transparent border-b border-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-6">

            {/* Brand */}
            <button
              onClick={() => handleNavClick('home')}
              className="group shrink-0 transition-transform duration-500 hover:scale-[1.02]"
              aria-label="Halopengacara.id, Beranda"
            >
              <BrandLogo tone={light ? 'light' : 'dark'} size={40} tagline={t('lit.tagline')} />
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap" aria-label="Navigasi utama">
              <div
                className="relative py-2"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors ${showDropdown ? 'text-gold-500' : navLink}`}
                  aria-expanded={showDropdown}
                >
                  Edukasi
                  <ChevronDown size={13} className={`transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showDropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 whitespace-normal animate-fade-in-up">
                    <div className="bg-ivory-50 border border-navy-950/[0.07] shadow-premium rounded-2xl p-2 max-h-[75vh] overflow-y-auto">
                      {eduItems.map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                          className="w-full text-left p-3.5 rounded-xl hover:bg-ivory-100 transition-colors flex items-start gap-3.5 group/item"
                        >
                          <span className="mt-0.5 w-9 h-9 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center shrink-0 group-hover/item:bg-gold-500 group-hover/item:text-navy-950 transition-colors">
                            {item.icon}
                          </span>
                          <span className="flex-1">
                            <span className="block font-serif text-[15px] text-navy-950 leading-snug">{item.label}</span>
                            <span className="block text-[11px] text-navy-500 mt-0.5 leading-snug">{item.desc}</span>
                          </span>
                          <ChevronRight size={14} className="text-navy-300 mt-2 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div
                className="relative py-2"
                onMouseEnter={handleToolsEnter}
                onMouseLeave={handleToolsLeave}
              >
                <button
                  className={`flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors ${showToolsDropdown ? 'text-gold-500' : navLink}`}
                  aria-expanded={showToolsDropdown}
                >
                  Alat
                  <ChevronDown size={13} className={`transition-transform duration-300 ${showToolsDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showToolsDropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 whitespace-normal animate-fade-in-up">
                    <div className="bg-ivory-50 border border-navy-950/[0.07] shadow-premium rounded-2xl p-2">
                      {toolItems.map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                          className="w-full text-left p-3.5 rounded-xl hover:bg-ivory-100 transition-colors flex items-start gap-3.5 group/item"
                        >
                          <span className="mt-0.5 w-9 h-9 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center shrink-0 group-hover/item:bg-gold-500 group-hover/item:text-navy-950 transition-colors">
                            {item.icon}
                          </span>
                          <span className="flex-1">
                            <span className="block font-serif text-[15px] text-navy-950 leading-snug">{item.label}</span>
                            <span className="block text-[11px] text-navy-500 mt-0.5 leading-snug">{item.desc}</span>
                          </span>
                          <ChevronRight size={14} className="text-navy-300 mt-2 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button onClick={() => handleNavClick('articles')} className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors py-2 ${navLink}`}>
                {t('nav.literasi')}
              </button>
              <button onClick={() => handleNavClick('glossary')} className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors py-2 ${navLink}`}>
                {t('nav.pustaka')}
              </button>
              {LAWYER_MARKETPLACE_ENABLED && (
                <button onClick={() => handleNavClick('directory')} className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors py-2 ${navLink}`}>
                  {t('nav.cariAdvokat')}
                </button>
              )}
              <button onClick={() => handleNavClick('about')} className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors py-2 ${navLink}`}>
                {t('nav.visiKami')}
              </button>
            </nav>

            {/* Desktop actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Cari di seluruh website (Cmd+K)"
                  title="Cari (Cmd/Ctrl + K)"
                  className={`p-2.5 rounded-full border transition-colors ${light ? 'border-white/25 text-ivory-50 hover:border-gold-400' : 'border-navy-900/10 text-navy-900 hover:border-gold-500'}`}
                >
                  <Search size={14} />
                </button>
              )}
              {/* Language */}
              <div
                className="relative py-2"
                onMouseEnter={handleLangMouseEnter}
                onMouseLeave={handleLangMouseLeave}
              >
                <button
                  className={`flex items-center gap-2 px-3 py-2 rounded-full border transition-colors ${light ? 'border-white/25 text-ivory-50 hover:border-gold-400' : 'border-navy-900/10 text-navy-900 hover:border-gold-500'}`}
                  aria-label="Ganti bahasa"
                >
                  <Globe size={14} className={light ? 'text-gold-300' : 'text-navy-500'} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{currentLang.short}</span>
                  <ChevronDown size={11} className={`${light ? 'text-ivory-200/70' : 'text-navy-400'} transition-transform duration-300 ${showLangDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showLangDropdown && (
                  <div className="absolute top-full right-0 pt-3 w-52 animate-fade-in-up">
                    <div className="bg-ivory-50 border border-navy-950/[0.07] shadow-premium rounded-2xl p-2">
                      {LANG_OPTIONS.map(opt => (
                        <button
                          key={opt.code}
                          onClick={() => { setLanguage(opt.code); setShowLangDropdown(false); }}
                          className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center gap-3 transition-colors ${language === opt.code ? 'bg-navy-950 text-ivory-50' : 'hover:bg-ivory-100 text-navy-950'}`}
                        >
                          <span className="text-base leading-none">{opt.flag}</span>
                          <span className="flex flex-col">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{opt.short}</span>
                            <span className={`text-[10px] ${language === opt.code ? 'text-gold-300' : 'text-navy-500'}`}>{opt.label}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {LAWYER_MARKETPLACE_ENABLED && (
                <button
                  onClick={() => handleNavClick('consultation-list')}
                  className={`p-2.5 transition-colors relative rounded-full ${light ? 'text-ivory-50 hover:text-gold-300' : 'text-navy-900 hover:text-gold-700'}`}
                  title={t('nav.konsultasiSaya')}
                >
                  <MessageSquare size={18} />
                  {pendingBookings > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-gold-500 text-navy-950 text-[9px] flex items-center justify-center rounded-full font-bold">
                      {pendingBookings}
                    </span>
                  )}
                </button>
              )}

              <div className={`w-px h-5 mx-1 ${light ? 'bg-white/20' : 'bg-navy-900/10'}`} />

              {user ? (
                <div
                  className="relative"
                  onMouseEnter={handleUserMouseEnter}
                  onMouseLeave={handleUserMouseLeave}
                >
                  <button
                    onClick={() => handleNavClick(getDashboardPage())}
                    className={`flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full border transition-colors ${light ? 'border-white/25 hover:border-gold-400' : 'border-navy-950/10 hover:border-gold-500'}`}
                  >
                    {user.avatar ? (
                      <img src={user.avatar} className="w-7 h-7 rounded-full object-cover" alt={user.name} />
                    ) : (
                      <span className="w-7 h-7 rounded-full bg-navy-950 flex items-center justify-center text-gold-400">
                        <User size={14} />
                      </span>
                    )}
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${light ? 'text-ivory-50' : 'text-navy-950'}`}>{getDashboardLabel()}</span>
                    <ChevronDown size={11} className={`${light ? 'text-ivory-200/70' : 'text-navy-400'} transition-transform ${showUserDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showUserDropdown && (
                    <div className="absolute top-full right-0 pt-3 w-52 animate-fade-in-up">
                      <div className="bg-ivory-50 border border-navy-950/[0.07] shadow-premium rounded-2xl p-2">
                        <button
                          onClick={() => handleNavClick(getDashboardPage())}
                          className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-ivory-100 transition-colors flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-950"
                        >
                          <User size={14} className="text-navy-500" /> {t('nav.dashboard')}
                        </button>
                        <div className="h-px bg-navy-950/[0.06] my-1" />
                        <button
                          onClick={() => onLogout?.()}
                          className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-red-50 transition-colors flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-red-700"
                        >
                          <X size={14} /> {t('nav.keluarAkun')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : AUTH_ENABLED ? (
                <>
                  <button
                    onClick={() => handleNavClick('login')}
                    className={`px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${light ? 'text-ivory-50 hover:text-gold-300' : 'text-navy-950 hover:text-gold-700'}`}
                  >
                    {t('nav.masuk')}
                  </button>
                  {LAWYER_MARKETPLACE_ENABLED && (
                    <button
                      onClick={() => handleNavClick('register')}
                      className="btn btn-ink !py-3 !px-6 !text-[10px] rounded-full"
                    >
                      {t('nav.daftarAdvokat')}
                    </button>
                  )}
                </>
              ) : (
                <button
                  onClick={() => handleNavClick('ai-hub')}
                  className={`!py-3 !px-6 !text-[10px] rounded-full btn ${light ? 'btn-gold' : 'btn-ink'}`}
                >
                  <Sparkles size={13} className={light ? 'text-navy-950' : 'text-gold-400'} />
                  {t('lit.ctaAI')}
                </button>
              )}
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-1.5">
              {onOpenSearch && (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className={`p-2.5 rounded-full transition-colors ${iconBtn}`}
                  aria-label="Cari di seluruh website"
                >
                  <Search size={18} />
                </button>
              )}
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className={`p-2.5 rounded-full transition-colors ${iconBtn}`}
                aria-label="Ganti bahasa"
              >
                <Globe size={18} />
              </button>
              {LAWYER_MARKETPLACE_ENABLED && (
                <button
                  onClick={() => handleNavClick('consultation-list')}
                  className={`p-2.5 relative rounded-full transition-colors ${iconBtn}`}
                  aria-label={t('nav.konsultasiSaya')}
                >
                  <MessageSquare size={18} />
                  {pendingBookings > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-gold-500 rounded-full" />}
                </button>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2.5 rounded-full transition-colors active:scale-95 ${iconBtn}`}
                aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              {/* Mobile language sheet */}
              {showLangDropdown && (
                <div className="absolute top-full right-4 mt-2 w-48 animate-fade-in-up">
                  <div className="bg-ivory-50 border border-navy-950/[0.07] shadow-premium rounded-2xl p-2">
                    {LANG_OPTIONS.map(opt => (
                      <button
                        key={opt.code}
                        onClick={() => { setLanguage(opt.code); setShowLangDropdown(false); }}
                        className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center gap-3 transition-colors ${language === opt.code ? 'bg-navy-950 text-ivory-50' : 'hover:bg-ivory-100 text-navy-950'}`}
                      >
                        <span className="text-base">{opt.flag}</span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-[100dvh] w-[86%] max-w-sm bg-ivory-50 shadow-3xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between px-6 h-[68px] border-b border-navy-950/[0.07] shrink-0">
            <span className="font-serif text-lg text-navy-950">Menu</span>
            <button onClick={() => setIsOpen(false)} className="p-2 text-navy-900 hover:text-gold-700 rounded-full" aria-label="Tutup menu">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar px-6 py-6 pb-10">
            <nav className="flex flex-col" aria-label="Navigasi mobile">
              <button onClick={() => handleNavClick('home')} className="text-left py-4 border-b border-navy-950/[0.06] font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors">
                {t('nav.beranda')}
              </button>

              <div className="border-b border-navy-950/[0.06]">
                <button
                  onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
                  className="flex items-center justify-between w-full text-left py-4 font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors"
                  aria-expanded={mobileLayananOpen}
                >
                  Edukasi
                  <ChevronDown size={18} className={`transition-transform duration-300 text-gold-600 ${mobileLayananOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-400 ${mobileLayananOpen ? 'max-h-[1400px] opacity-100 pb-3 overflow-visible' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <div className="flex flex-col gap-1.5">
                    {eduItems.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className="w-full text-left p-3.5 rounded-xl bg-white border border-navy-950/[0.05] flex items-center gap-3.5 hover:border-gold-400 transition-colors"
                      >
                        <span className="w-9 h-9 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">{item.icon}</span>
                        <span className="flex-1">
                          <span className="block font-serif text-[15px] text-navy-950 leading-snug">{item.label}</span>
                          <span className="block text-[11px] text-navy-500 mt-0.5">{item.desc}</span>
                        </span>
                        <ChevronRight size={14} className="text-navy-300" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-b border-navy-950/[0.06]">
                <button
                  onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                  className="flex items-center justify-between w-full text-left py-4 font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors"
                  aria-expanded={mobileToolsOpen}
                >
                  Alat
                  <ChevronDown size={18} className={`transition-transform duration-300 text-gold-600 ${mobileToolsOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-400 ${mobileToolsOpen ? 'max-h-[600px] opacity-100 pb-3 overflow-visible' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <div className="flex flex-col gap-1.5">
                    {toolItems.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className="text-left p-3 rounded-xl bg-ivory-100/70 hover:bg-ivory-200/70 transition-colors flex items-center gap-3"
                      >
                        <span className="w-8 h-8 rounded-full bg-navy-950 text-gold-400 flex items-center justify-center shrink-0">
                          {item.icon}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-serif text-sm text-navy-950">{item.label}</span>
                          <span className="block text-[10px] text-navy-500 truncate">{item.desc}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button onClick={() => handleNavClick('articles')} className="text-left py-4 border-b border-navy-950/[0.06] font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors">
                {t('nav.literasi')}
              </button>
              <button onClick={() => handleNavClick('glossary')} className="text-left py-4 border-b border-navy-950/[0.06] font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors">
                {t('nav.pustaka')}
              </button>
              {LAWYER_MARKETPLACE_ENABLED && (
                <button onClick={() => handleNavClick('directory')} className="text-left py-4 border-b border-navy-950/[0.06] font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors">
                  {t('nav.direktori')}
                </button>
              )}
              <button onClick={() => handleNavClick('about')} className="text-left py-4 border-b border-navy-950/[0.06] font-serif text-xl text-navy-950 hover:text-gold-700 transition-colors">
                {t('nav.visiPlatform')}
              </button>
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => handleNavClick(getDashboardPage())}
                    className="btn btn-ink w-full rounded-full"
                  >
                    <User size={15} className="text-gold-400" />
                    {getDashboardLabel()}
                  </button>
                  <button
                    onClick={() => { onLogout?.(); setIsOpen(false); }}
                    className="btn btn-outline-ink w-full rounded-full"
                  >
                    {t('nav.keluarAkun')}
                  </button>
                </>
              ) : AUTH_ENABLED ? (
                <>
                  <button onClick={() => handleNavClick('login')} className="btn btn-outline-ink w-full rounded-full">{t('nav.masukAkun')}</button>
                  {LAWYER_MARKETPLACE_ENABLED && (
                    <button onClick={() => handleNavClick('register')} className="btn btn-ink w-full rounded-full">{t('nav.daftarAdvokat')}</button>
                  )}
                </>
              ) : (
                <button onClick={() => handleNavClick('ai-hub')} className="btn btn-ink w-full rounded-full">
                  <Sparkles size={14} className="text-gold-400" />
                  {t('lit.ctaAI')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
