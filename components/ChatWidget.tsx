
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Minimize2, Sparkles, User, RefreshCw, Clock, Menu, FileText, Scale, Building2, Users, Heart, Briefcase, Home, HelpCircle, BookOpen, Search, ChevronRight, ChevronLeft } from 'lucide-react';
import { getLegalAdvice, resetChatSession, describeAIError } from '../services/geminiService';
import LegalDisclaimer from './LegalDisclaimer';
import { ChatMessage, Lawyer } from '../types';
import Markdown from './Markdown';
import CopyButton from './CopyButton';
import { useLanguage } from '../contexts/LanguageContext';

interface ChatWidgetProps {
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
  initialContext?: Lawyer | null;
  onContextClear?: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({
  isOpen: controlledOpen,
  setIsOpen: setControlledOpen,
  initialContext,
  onContextClear
}) => {
  const { language, t } = useLanguage();

  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = (val: boolean) => {
    if (setControlledOpen) setControlledOpen(val);
    setInternalOpen(val);
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeMenuType, setActiveMenuType] = useState<'main' | 'categories' | 'help'>('main');
  // Mobile: bubble tersimpan di tepi kanan layar dan muncul saat di-swipe ke kiri
  const [mobileBubbleRevealed, setMobileBubbleRevealed] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Re-create welcome message when language changes
  useEffect(() => {
    setMessages([{
      id: 'welcome-' + language,
      role: 'model',
      text: t('chat.welcome'),
      timestamp: new Date()
    }]);
    resetChatSession();
  }, [language]);

  const QUICK_PROMPTS = [
    t('chat.prompt1'),
    t('chat.prompt2'),
    t('chat.prompt3'),
    t('chat.prompt4'),
  ];

  const LEGAL_CATEGORIES = [
    { icon: Scale, label: t('chat.hukumPidana'), prompt: t('chat.prompt1'), color: 'text-red-600' },
    { icon: FileText, label: t('chat.hukumPerdata'), prompt: t('chat.prompt2'), color: 'text-blue-600' },
    { icon: Briefcase, label: t('chat.hukumBisnis'), prompt: t('chat.prompt3'), color: 'text-purple-600' },
    { icon: Building2, label: t('chat.hukumProperti'), prompt: t('chat.prompt4'), color: 'text-green-600' },
    { icon: Users, label: t('chat.hukumKeluarga'), prompt: t('chat.prompt1'), color: 'text-pink-600' },
    { icon: Heart, label: t('chat.hukumKesehatan'), prompt: t('chat.prompt2'), color: 'text-teal-600' },
  ];

  const HELP_MENU = [
    { icon: Search, label: t('chat.cariPengacara'), action: 'search_lawyer' },
    { icon: BookOpen, label: t('chat.bacaArtikel'), action: 'read_articles' },
    { icon: HelpCircle, label: t('chat.caraMenggunakan'), action: 'how_to_use' },
    { icon: Home, label: t('chat.kembaliBeanda'), action: 'go_home' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && initialContext) {
      const contextPrompt = language === 'zh'
        ? `我正在查看${initialContext.name}的资料。您能推荐类似的律师或分析${initialContext.specialization.join('、')}在${initialContext.location}地区的法律需求吗？`
        : language === 'en'
          ? `I'm viewing the profile of ${initialContext.name}. Can you recommend similar lawyers or analyze the legal needs for ${initialContext.specialization.join(', ')} specialization in ${initialContext.location}?`
          : `Saya sedang melihat profil ${initialContext.name}. Bisakah Anda memberikan saran pengacara serupa atau analisis mengenai kebutuhan hukum spesialisasi ${initialContext.specialization.join(', ')} di area ${initialContext.location}?`;
      handleSend(contextPrompt);
      if (onContextClear) onContextClear();
    }
    if (isOpen) {
      setTimeout(() => {
        scrollToBottom();
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, initialContext]);

  const handleSend = async (text: string = inputText) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);
    setShowMenu(false);

    try {
      const responseText = await getLegalAdvice(text, language);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: describeAIError(error, language),
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([{
      id: 'reset-' + Date.now(),
      role: 'model',
      text: t('chat.sessionReset'),
      timestamp: new Date()
    }]);
    resetChatSession();
    setShowMenu(false);
  };

  const handleCategorySelect = (prompt: string) => {
    handleSend(prompt);
    setShowMenu(false);
  };

  const handleMenuAction = (action: string) => {
    setShowMenu(false);
    switch (action) {
      case 'search_lawyer':
        handleSend(language === 'zh' ? '我想找到适合我需求的律师' : language === 'en' ? 'I want to find a lawyer suited to my needs' : 'Saya ingin mencari pengacara yang sesuai dengan kebutuhan saya');
        break;
      case 'read_articles':
        window.location.href = '/artikel';
        break;
      case 'calculator':
        window.location.href = '/kalkulator-hukum';
        break;
      case 'ruang_tanya':
        window.location.href = '/ruang-tanya';
        break;
      case 'regulasi':
        window.location.href = '/regulasi';
        break;
      case 'pasal':
        window.location.href = '/cari-pasal';
        break;
      case 'ai_tools':
        window.location.href = '/ai-tools';
        break;
      case 'glossary':
        window.location.href = '/pustaka-istilah';
        break;
      case 'yurisprudensi':
        window.location.href = '/yurisprudensi';
        break;
      case 'flashcard':
        window.location.href = '/flashcard';
        break;
      case 'hierarki':
        window.location.href = '/hierarki-hukum';
        break;
      case 'peradilan':
        window.location.href = '/alur-peradilan';
        break;
      case 'direktori_resmi':
        window.location.href = '/direktori-resmi';
        break;
      case 'how_to_use':
        handleSend(language === 'zh' ? '如何使用Halopengacara.id的服务？' : language === 'en' ? 'How do I use Halopengacara.id services?' : 'Bagaimana cara menggunakan layanan Halopengacara.id?');
        break;
      case 'go_home':
        window.location.href = '/';
        break;
    }
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
    setActiveMenuType('main');
  };

  // Swipe handlers untuk mobile bubble (swipe kiri munculkan / buka, swipe kanan sembunyikan ke tepi)
  const handleBubbleTouchStart = (e: React.TouchEvent) => {
    const t0 = e.touches[0];
    touchStartRef.current = { x: t0.clientX, y: t0.clientY };
  };

  const handleBubbleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t1 = e.changedTouches[0];
    const dx = t1.clientX - touchStartRef.current.x;
    const dy = Math.abs(t1.clientY - touchStartRef.current.y);
    touchStartRef.current = null;
    if (Math.abs(dx) < 28 || dy > Math.abs(dx) * 1.2) return;

    if (dx < -28) {
      if (!mobileBubbleRevealed) {
        setMobileBubbleRevealed(true);
      } else {
        setIsOpen(true);
      }
    } else if (dx > 28) {
      setMobileBubbleRevealed(false);
    }
  };

  // Swipe bawah pada header chat mobile untuk menutup/meminimalkan panel
  const handleSheetTouchStart = (e: React.TouchEvent) => {
    const t0 = e.touches[0];
    touchStartRef.current = { x: t0.clientX, y: t0.clientY };
  };

  const handleSheetTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t1 = e.changedTouches[0];
    const dy = t1.clientY - touchStartRef.current.y;
    const dx = Math.abs(t1.clientX - touchStartRef.current.x);
    touchStartRef.current = null;
    if (dy > 48 && dy > dx) {
      setIsOpen(false);
      setMobileBubbleRevealed(false);
    }
  };

  return (
    <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans pointer-events-none">
      {isOpen && (
        <div className="pointer-events-auto bg-white w-screen sm:w-[400px] h-[58dvh] max-h-[65dvh] sm:h-[600px] sm:max-h-[80vh] rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col border border-slate-200 sm:mb-4 overflow-hidden animate-fade-in-up origin-bottom sm:origin-bottom-right transition-all">
          {/* Header (swipe ke bawah di mobile untuk menutup) */}
          <div
            onTouchStart={handleSheetTouchStart}
            onTouchEnd={handleSheetTouchEnd}
            className="bg-navy-900 px-4 pt-2.5 pb-3.5 sm:p-4 text-white shadow-md z-10 shrink-0"
          >
            {/* Mobile swipe-down handle */}
            <div className="sm:hidden flex justify-center pb-2">
              <span className="w-10 h-1 rounded-full bg-white/30" />
            </div>
            <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-1.5 rounded-xl backdrop-blur-sm border border-white/10">
                <img src="/logo-mark.png" alt="Halopengacara.id" className="w-6 h-6 object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide">{t('chat.title')}</h3>
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${isLoading ? 'bg-gold-400 animate-bounce' : 'bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]'}`}></span>
                  <span className="text-[10px] text-slate-300 font-black tracking-widest uppercase transition-all">
                    {isLoading ? t('chat.typing') : t('chat.online')}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                onClick={toggleMenu}
                className={`hover:bg-white/10 p-2 rounded-lg transition-colors ${showMenu ? 'bg-white/20 text-gold-400' : 'text-slate-300 hover:text-white'}`}
                title="Menu"
              >
                <Menu size={18} />
              </button>
              <button onClick={handleReset} className="hover:bg-white/10 p-2 rounded-lg text-slate-300 hover:text-white transition-colors" title={t('chat.resetSesi')}>
                <RefreshCw size={18} />
              </button>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg text-slate-300 hover:text-white transition-colors">
                <Minimize2 size={20} />
              </button>
            </div>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-6 scroll-smooth relative"
          >
            {/* Menu Overlay */}
            {showMenu && (
              <div className="absolute inset-0 bg-white z-20 p-4 overflow-y-auto animate-slide-in-right">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    {activeMenuType !== 'main' && (
                      <button
                        onClick={() => setActiveMenuType('main')}
                        className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <ChevronRight size={18} className="rotate-180 text-slate-600" />
                      </button>
                    )}
                    <h3 className="font-bold text-navy-900">
                      {activeMenuType === 'main' && t('chat.menuUtama')}
                      {activeMenuType === 'categories' && t('chat.kategoriHukum')}
                      {activeMenuType === 'help' && t('chat.bantuan')}
                    </h3>
                  </div>
                  <button onClick={() => setShowMenu(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                    <X size={18} className="text-slate-600" />
                  </button>
                </div>

                {/* Main Menu */}
                {activeMenuType === 'main' && (
                  <div className="space-y-3">
                    <button
                      onClick={() => setActiveMenuType('categories')}
                      className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-navy-50 to-navy-100 hover:from-navy-100 hover:to-navy-200 rounded-xl transition-all group border border-navy-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-navy-900 rounded-lg">
                          <Scale size={20} className="text-gold-400" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-navy-900">{t('chat.kategoriHukum')}</p>
                          <p className="text-xs text-slate-600">{t('chat.pilihBidang')}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-slate-400 group-hover:text-navy-900 transition-colors" />
                    </button>

                    <button
                      onClick={() => setActiveMenuType('help')}
                      className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-gold-50 to-gold-100 hover:from-gold-100 hover:to-gold-200 rounded-xl transition-all group border border-gold-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gold-600 rounded-lg">
                          <HelpCircle size={20} className="text-white" />
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-navy-900">{t('chat.bantuan')} &amp; Navigasi</p>
                          <p className="text-xs text-slate-600">{t('chat.aksescepat')}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-slate-400 group-hover:text-gold-700 transition-colors" />
                    </button>

                    <div className="pt-2 border-t border-slate-100">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2.5 px-1">
                        Pintasan Fitur Website
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { action: 'calculator', label: 'Kalkulator Hukum' },
                          { action: 'ruang_tanya', label: 'Ruang Tanya' },
                          { action: 'pasal', label: 'Cari Pasal UU' },
                          { action: 'regulasi', label: 'Ringkasan Regulasi' },
                          { action: 'ai_tools', label: 'Bahasa Awam AI' },
                          { action: 'glossary', label: 'Pustaka Istilah' },
                          { action: 'yurisprudensi', label: 'Yurisprudensi' },
                          { action: 'flashcard', label: 'Flashcard Istilah' },
                          { action: 'hierarki', label: 'Hierarki Hukum' },
                          { action: 'peradilan', label: 'Alur Peradilan' },
                          { action: 'direktori_resmi', label: 'Direktori Resmi' },
                        ].map((s) => (
                          <button
                            key={s.action}
                            onClick={() => handleMenuAction(s.action)}
                            className="text-left px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-navy-900 hover:text-gold-300 text-navy-900 text-[11px] font-semibold border border-slate-200 transition-colors truncate"
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Categories Menu */}
                {activeMenuType === 'categories' && (
                  <div className="space-y-2">
                    {LEGAL_CATEGORIES.map((category, idx) => {
                      const Icon = category.icon;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleCategorySelect(category.prompt)}
                          className="w-full flex items-center gap-3 p-3 bg-white hover:bg-slate-50 rounded-xl transition-all border border-slate-200 hover:border-slate-300 hover:shadow-md group"
                        >
                          <div className="p-2 bg-slate-50 rounded-lg group-hover:scale-110 transition-transform">
                            <Icon size={20} className={category.color} />
                          </div>
                          <div className="text-left flex-1">
                            <p className="font-semibold text-slate-800">{category.label}</p>
                          </div>
                          <ChevronRight size={16} className="text-slate-400 group-hover:text-slate-600" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Help Menu */}
                {activeMenuType === 'help' && (
                  <div className="space-y-2">
                    {HELP_MENU.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleMenuAction(item.action)}
                          className="w-full flex items-center gap-3 p-3 bg-white hover:bg-slate-50 rounded-xl transition-all border border-slate-200 hover:border-slate-300 hover:shadow-md group"
                        >
                          <div className="p-2 bg-slate-50 rounded-lg group-hover:scale-110 transition-transform">
                            <Icon size={20} className="text-navy-900" />
                          </div>
                          <div className="text-left flex-1">
                            <p className="font-semibold text-slate-800">{item.label}</p>
                          </div>
                          <ChevronRight size={16} className="text-slate-400 group-hover:text-slate-600" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Chat Messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start items-end gap-2'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-navy-900 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mb-1 shadow-sm p-1">
                    <img src="/logo-mark.png" alt="Halopengacara.id" className="w-full h-full object-contain" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm transition-all ${msg.role === 'user'
                    ? 'bg-navy-900 text-white rounded-br-none'
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                    }`}
                >
                  <Markdown content={msg.text} className={msg.role === 'user' ? 'text-white prose-invert' : ''} />
                  <div className={`mt-2 flex items-center gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-between'}`}>
                    <span className={`text-[10px] opacity-70 ${msg.role === 'user' ? 'text-slate-300' : 'text-slate-400'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {msg.role === 'model' && (
                      <CopyButton text={msg.text} label="Salin" copiedLabel="Tersalin" variant="subtle" />
                    )}
                  </div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-gold-100 border border-gold-200 flex items-center justify-center flex-shrink-0 mb-1 shadow-sm">
                    <User size={14} className="text-gold-700" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start items-end gap-2 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-navy-900 flex items-center justify-center flex-shrink-0 mb-1 border border-gold-500/40 p-1">
                  <img src="/logo-mark.png" alt="Halopengacara.id" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="bg-white rounded-2xl rounded-bl-none p-4 shadow-sm border border-slate-100 flex items-center gap-1.5 h-[48px] w-fit">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">{t('chat.aiTyping')}</span>
                </div>
              </div>
            )}
            {messages.some(m => m.role === 'model' && m.id !== 'welcome-' + language && !m.id.startsWith('reset-')) && (
              <div className="rounded-xl border border-gold-500/40 bg-gold-500/[0.08] px-3 py-2.5 text-[10.5px] text-slate-600 leading-relaxed">
                <span className="font-semibold text-navy-900">{t('chat.aiDisclaimer')}</span>
              </div>
            )}
            <div ref={messagesEndRef} className="h-1" />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100 relative shrink-0">
            {!isLoading && messages.length < 5 && (
              <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-1 mask-linear-fade">
                {QUICK_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="whitespace-nowrap px-3 py-1.5 bg-slate-50 hover:bg-gold-50 text-slate-600 hover:text-gold-700 border border-slate-200 hover:border-gold-300 rounded-full text-xs font-medium transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-2 items-end bg-slate-50 rounded-xl p-2 border border-slate-200 focus-within:ring-2 focus-within:ring-gold-400/20 focus-within:border-gold-400 transition-all shadow-inner">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={t('chat.placeholder')}
                className="flex-1 bg-transparent p-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 resize-none max-h-24 min-h-[44px]"
                disabled={isLoading}
                rows={1}
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputText.trim() || isLoading}
                className="p-2.5 bg-navy-900 text-white rounded-lg hover:bg-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 mb-[1px]"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 mt-2">
              <div className="flex items-center gap-1.5 opacity-60">
                <Sparkles size={10} className="text-gold-500" />
                <p className="text-[10px] text-center text-slate-500">{t('chat.footnote')}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button (Desktop: penuh di pojok kanan bawah; Mobile: mode swipe di tepi kanan) */}
      {!isOpen && (
        <>
          {/* Desktop Floating Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="pointer-events-auto hidden sm:flex group items-center gap-3 bg-navy-900 hover:bg-navy-800 text-white pl-4 pr-6 py-4 rounded-full shadow-2xl hover:shadow-gold-500/20 hover:-translate-y-1 transition-all duration-300 border border-white/10"
          >
            <div className="relative">
              <div className="bg-navy-950/90 border border-gold-500/40 p-1.5 rounded-full shadow-inner">
                <img src="/logo-mark.png" alt="Halopengacara.id" className="w-7 h-7 object-contain" />
              </div>
              <span className="absolute top-0 right-0 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-navy-900"></span>
              </span>
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-sm tracking-wide">{t('chat.konsultasiAI')}</span>
              <span className="text-xs text-slate-300 group-hover:text-gold-300 transition-colors">{t('chat.bantuanHukum')}</span>
            </div>
          </button>

          {/* Mobile Swipeable Edge Bubble */}
          <div
            onTouchStart={handleBubbleTouchStart}
            onTouchEnd={handleBubbleTouchEnd}
            className="pointer-events-auto sm:hidden fixed right-0 bottom-20 z-50 flex items-center"
          >
            {!mobileBubbleRevealed ? (
              <button
                type="button"
                onClick={() => setMobileBubbleRevealed(true)}
                aria-label="Geser ke kiri untuk membuka Konsultasi AI"
                className="flex items-center gap-1.5 bg-navy-900/95 backdrop-blur text-white pl-2.5 pr-2 py-3 rounded-l-2xl shadow-xl border border-r-0 border-gold-500/40 active:scale-95 transition-all"
              >
                <ChevronLeft size={14} className="text-gold-400 animate-pulse" />
                <div className="bg-navy-950 border border-gold-500/40 p-1 rounded-full">
                  <img src="/logo-mark.png" alt="Halopengacara.id" className="w-5 h-5 object-contain" />
                </div>
              </button>
            ) : (
              <div className="flex items-center gap-1 mr-3 animate-slide-in-right">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="flex items-center gap-2.5 bg-navy-900 text-white pl-3 pr-4 py-2.5 rounded-full shadow-2xl border border-gold-500/40 active:scale-95 transition-all"
                >
                  <div className="relative">
                    <div className="bg-navy-950 border border-gold-500/40 p-1 rounded-full">
                      <img src="/logo-mark.png" alt="Halopengacara.id" className="w-6 h-6 object-contain" />
                    </div>
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-navy-900" />
                  </div>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="font-bold text-xs">{t('chat.konsultasiAI')}</span>
                    <span className="text-[10px] text-gold-300">Ketuk / swipe kanan tutup</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileBubbleRevealed(false)}
                  aria-label="Sembunyikan bubble chat"
                  className="p-2 rounded-full bg-white/95 text-navy-900 shadow-lg border border-navy-900/10"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ChatWidget;
