import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import SubscribeCard from './SubscribeCard';
import { useLanguage } from '../contexts/LanguageContext';
import { LAWYER_MARKETPLACE_ENABLED } from '../config/features';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();

  const socials = [
    { i: <Facebook size={15} strokeWidth={1.6} />, l: 'Facebook' },
    { i: <Twitter size={15} strokeWidth={1.6} />, l: 'Twitter' },
    { i: <Linkedin size={15} strokeWidth={1.6} />, l: 'LinkedIn' },
    { i: <Instagram size={15} strokeWidth={1.6} />, l: 'Instagram' },
  ];

  return (
    <footer className="bg-navy-950 text-ivory-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-law-lines opacity-30 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 pb-10">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-12 lg:col-span-5">
            <button onClick={() => onNavigate('home')} className="w-fit mb-6 transition-transform duration-500 hover:scale-[1.02]">
              <BrandLogo tone="light" size={42} />
            </button>
            <p className="text-ivory-200/80 text-[15px] leading-relaxed max-w-md mb-6">
              {t('footer.desc')}
            </p>
            <SubscribeCard className="max-w-md mb-6" />
            <div className="flex gap-2.5">
              {socials.map(s => (
                <a
                  key={s.l}
                  href="#"
                  aria-label={s.l}
                  className="w-10 h-10 rounded-full border border-ivory-50/[0.12] flex items-center justify-center text-ivory-200/60 hover:border-gold-500 hover:text-gold-300 transition-colors"
                >
                  {s.i}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-5 md:col-span-12 lg:col-span-7 gap-8 lg:gap-6">
            <div className="col-span-2">
              <h4 className="kicker text-gold-400 mb-5">Edukasi</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] text-ivory-200/80">
                <li><button onClick={() => onNavigate('articles')} className="hover:text-gold-300 transition-colors text-left">{t('nav.literasi')}</button></li>
                <li><button onClick={() => onNavigate('category-hub')} className="hover:text-gold-300 transition-colors text-left">{t('nav.hubKategori')}</button></li>
                <li><button onClick={() => onNavigate('glossary')} className="hover:text-gold-300 transition-colors text-left">{t('nav.pustaka')}</button></li>
                <li><button onClick={() => onNavigate('pasal')} className="hover:text-gold-300 transition-colors text-left">{t('nav.cariPasal')}</button></li>
                <li><button onClick={() => onNavigate('regulasi')} className="hover:text-gold-300 transition-colors text-left">{t('nav.ringkasanRegulasi')}</button></li>
                <li><button onClick={() => onNavigate('linimasa')} className="hover:text-gold-300 transition-colors text-left">Linimasa Hukum</button></li>
                <li><button onClick={() => onNavigate('yurisprudensi')} className="hover:text-gold-300 transition-colors text-left">Putusan &amp; Yurisprudensi</button></li>
                <li><button onClick={() => onNavigate('flashcard')} className="hover:text-gold-300 transition-colors text-left">Flashcard Istilah</button></li>
                <li><button onClick={() => onNavigate('hierarki-hukum')} className="hover:text-gold-300 transition-colors text-left">Hierarki Hukum</button></li>
                <li><button onClick={() => onNavigate('alur-peradilan')} className="hover:text-gold-300 transition-colors text-left">Alur Peradilan</button></li>
                <li><button onClick={() => onNavigate('direktori-resmi')} className="hover:text-gold-300 transition-colors text-left">Direktori Resmi</button></li>
                <li><button onClick={() => onNavigate('belajar-hukum')} className="hover:text-gold-300 transition-colors text-left">Belajar Hukum</button></li>
                <li><button onClick={() => onNavigate('panduan-darurat')} className="hover:text-gold-300 transition-colors text-left">Panduan Darurat</button></li>
                <li><button onClick={() => onNavigate('ruang-tanya')} className="hover:text-gold-300 transition-colors text-left">{t('nav.klinikHukum')}</button></li>
                <li><button onClick={() => onNavigate('guides')} className="hover:text-gold-300 transition-colors text-left">{t('nav.panduanAlur')}</button></li>
                <li><button onClick={() => onNavigate('templates')} className="hover:text-gold-300 transition-colors text-left">{t('nav.contohSurat')}</button></li>
                <li><button onClick={() => onNavigate('quiz')} className="hover:text-gold-300 transition-colors text-left">{t('nav.kuisHukum')}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="kicker text-gold-400 mb-5">Alat</h4>
              <ul className="space-y-3 text-[13px] text-ivory-200/80">
                <li><button onClick={() => onNavigate('calculator')} className="hover:text-gold-300 transition-colors text-left">{t('nav.kalkulatorHukum')}</button></li>
                <li><button onClick={() => onNavigate('kalkulator-properti')} className="hover:text-gold-300 transition-colors text-left">Kalkulator Properti</button></li>
                <li><button onClick={() => onNavigate('laporan-polisi')} className="hover:text-gold-300 transition-colors text-left">Checklist Laporan Polisi</button></li>
                <li><button onClick={() => onNavigate('bantuan-hukum')} className="hover:text-gold-300 transition-colors text-left">Cek Bantuan Hukum</button></li>
                <li><button onClick={() => onNavigate('buat-surat')} className="hover:text-gold-300 transition-colors text-left">Buat Draf Surat</button></li>
                <li><button onClick={() => onNavigate('legal-checkup')} className="hover:text-gold-300 transition-colors text-left">Legal Check-Up</button></li>
                <li><button onClick={() => onNavigate('ai-tools')} className="hover:text-gold-300 transition-colors text-left">Bahasa Awam &amp; Kronologi</button></li>
                <li><button onClick={() => onNavigate('bandingkan-kontrak')} className="hover:text-gold-300 transition-colors text-left">Pembanding Kontrak</button></li>
                <li><button onClick={() => onNavigate('ai-hub')} className="hover:text-gold-300 transition-colors text-left">{t('nav.aiLegalHub')}</button></li>
                <li><button onClick={() => onNavigate('simulation')} className="hover:text-gold-300 transition-colors text-left">{t('nav.simulasiKasus')}</button></li>
                {LAWYER_MARKETPLACE_ENABLED && (
                  <li><button onClick={() => onNavigate('directory')} className="hover:text-gold-300 transition-colors text-left">{t('nav.direktori')}</button></li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="kicker text-gold-400 mb-5">{t('footer.perusahaan')}</h4>
              <ul className="space-y-3 text-[13px] text-ivory-200/80">
                <li><button onClick={() => onNavigate('about')} className="hover:text-gold-300 transition-colors text-left">{t('footer.tentangKami')}</button></li>
                <li><button onClick={() => onNavigate('articles')} className="hover:text-gold-300 transition-colors text-left">{t('footer.blog')}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="kicker text-gold-400 mb-5">{t('footer.dukungan')}</h4>
              <ul className="space-y-3 text-[13px] text-ivory-200/80">
                <li><button onClick={() => onNavigate('contact')} className="hover:text-gold-300 transition-colors text-left">{t('footer.hubungi')}</button></li>
                <li><button onClick={() => onNavigate('terms')} className="hover:text-gold-300 transition-colors text-left">{t('footer.syarat')}</button></li>
                <li><button onClick={() => onNavigate('privacy')} className="hover:text-gold-300 transition-colors text-left">{t('footer.kebijakan')}</button></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline mb-7" style={{ background: 'linear-gradient(90deg, rgba(201,161,90,0.5), rgba(246,243,236,0.08) 50%, transparent)' }} />

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 text-[11px] text-ivory-200/45">
          <p className="text-center md:text-left leading-relaxed">
            &copy; {new Date().getFullYear()} <span className="text-ivory-100">Halopengacara.id</span> · {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Globe size={12} className="text-gold-400" />
              {language === 'zh' ? '中文' : language === 'en' ? 'ENGLISH' : 'INDONESIA'}
            </span>
            <span className="hidden sm:inline text-ivory-50/15">|</span>
            <button onClick={() => onNavigate('privacy')} className="hover:text-gold-300 transition-colors">{t('common.privacy')}</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-gold-300 transition-colors">{t('common.terms')}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
