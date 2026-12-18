import React from 'react';
import { Gavel, Facebook, Twitter, Instagram, Linkedin, Globe, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LAWYER_MARKETPLACE_ENABLED } from '../config/features';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-white border-t border-slate-200 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">

          <div className="lg:col-span-4 space-y-8">
            <div
              className="flex items-center gap-3 cursor-pointer group w-fit"
              onClick={() => onNavigate('home')}
            >
              <div className="bg-navy-950 p-2.5 rounded-[1.25rem] group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-navy-950/5">
                <Gavel className="h-6 w-6 text-gold-500" />
              </div>
              <span className="font-black text-2xl tracking-tighter text-navy-950">
                <span className="text-gold-500">Halo</span>pengacara<span className="text-gold-500">.id</span>
              </span>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed font-medium">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4">
              {[
                { i: <Facebook size={18} />, l: 'FB' },
                { i: <Twitter size={18} />, l: 'TW' },
                { i: <Linkedin size={18} />, l: 'IN' },
                { i: <Instagram size={18} />, l: 'IG' }
              ].map(social => (
                <a key={social.l} href="#" className="w-12 h-12 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-navy-950 hover:text-white transition-all duration-500 border border-slate-100 shadow-sm">
                  {social.i}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="font-black text-navy-950 text-xs uppercase tracking-[0.4em] mb-8 border-l-2 border-gold-500 pl-4">{t('nav.layanan')}</h4>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
              <li><button onClick={() => onNavigate('articles')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('nav.literasi')}</button></li>
              <li><button onClick={() => onNavigate('glossary')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('nav.pustaka')}</button></li>
              <li><button onClick={() => onNavigate('ai-hub')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('nav.aiLegalHub')}</button></li>
              <li><button onClick={() => onNavigate('simulation')} className="hover:text-gold-600 transition-colors text-left tracking-tight flex items-center gap-2 group">{t('nav.simulasiKasus')} <Sparkles size={12} className="text-gold-500 group-hover:animate-pulse" /></button></li>
              {LAWYER_MARKETPLACE_ENABLED && (
                <li><button onClick={() => onNavigate('directory')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('nav.direktori')}</button></li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="font-black text-navy-950 text-xs uppercase tracking-[0.4em] mb-8 border-l-2 border-gold-500 pl-4">{t('footer.perusahaan')}</h4>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
              <li><button onClick={() => onNavigate('about')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('footer.tentangKami')}</button></li>
              <li><button onClick={() => onNavigate('careers')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('footer.karir')}</button></li>
              <li><button onClick={() => onNavigate('articles')} className="hover:text-gold-600 transition-colors text-left tracking-tight">{t('footer.blog')}</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="font-black text-navy-950 text-xs uppercase tracking-[0.4em] mb-8 border-l-2 border-gold-500 pl-4">{t('footer.dukungan')}</h4>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
              <li><button onClick={() => onNavigate('contact')} className="hover:text-gold-600 transition-colors text-left font-black text-navy-950">{t('footer.hubungi')}</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-gold-600 transition-colors text-left">{t('footer.syarat')}</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-gold-600 transition-colors text-left">{t('footer.kebijakan')}</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col items-center lg:items-end gap-6">
            <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 text-center w-full shadow-inner">
              <Globe size={24} className="text-gold-500 mx-auto mb-4" />
              <p className="text-[10px] font-black text-navy-950 uppercase tracking-widest">
                {language === 'zh' ? 'ZH / 语言' : language === 'en' ? 'EN / LANGUAGE' : 'ID / BAHASA'}
              </p>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase">
                {language === 'zh' ? '中文' : language === 'en' ? 'ENGLISH' : 'INDONESIA'}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 gap-6">
          <p className="text-center md:text-left leading-relaxed">
            &copy; {new Date().getFullYear()} <span className="text-navy-950">Halopengacara.id</span>. <br className="md:hidden" /> {t('footer.copyright')}
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <button onClick={() => onNavigate('privacy')} className="hover:text-navy-950 transition-colors">{t('common.privacy')}</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-navy-950 transition-colors">{t('common.terms')}</button>
            <button className="hover:text-navy-950 transition-colors">{t('common.security')}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
