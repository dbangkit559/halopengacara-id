import React from 'react';
import {
  BookOpen, Scale, Briefcase, Heart, Home, Copyright,
  Sparkles, ArrowRight, Library, Users, ShieldCheck, Landmark, Calculator, FileText, Gavel,
  Quote, Clock, CheckCircle2, ListChecks, FileSearch, HelpCircle,
  MessageCircleQuestion, ScrollText, History, Layers
} from 'lucide-react';
import { Article, Specialization } from '../types';
import { GLOSSARY_TERMS } from '../constants/glossary';
import { useLanguage } from '../contexts/LanguageContext';
import LiteracyHero from './LiteracyHero';
import LegalDisclaimer from './LegalDisclaimer';
import DailyQuizWidget from './DailyQuizWidget';

interface LiteracyHomeProps {
  articles: Article[];
  onNavigate: (page: string) => void;
  onArticleClick: (article: Article) => void;
  onCategoryClick?: (category: string) => void;
}

const TOPICS: { spec: Specialization; icon: React.ReactNode; tint: string }[] = [
  { spec: Specialization.CIVIL, icon: <Scale size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.FAMILY, icon: <Heart size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.CRIMINAL, icon: <Landmark size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.CORPORATE, icon: <Briefcase size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.LABOR, icon: <Users size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.PROPERTY, icon: <Home size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.INTELLECTUAL_PROPERTY, icon: <Copyright size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
  { spec: Specialization.TAX, icon: <Calculator size={26} strokeWidth={2.3} />, tint: 'bg-navy-900 text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950' },
];

const SectionHead: React.FC<{ kicker: string; title: string; subtitle?: string; light?: boolean; action?: React.ReactNode }> = ({ kicker, title, subtitle, light, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-4">
        <span className={`h-0.5 w-10 ${light ? 'bg-gold-400' : 'bg-gold-500'}`} />
        <span className={`kicker ${light ? 'text-gold-300' : 'text-gold-700'}`}>{kicker}</span>
      </div>
      <h2 className={`serif-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] ${light ? 'text-ivory-50' : 'text-navy-950'}`}>{title}</h2>
      {subtitle && <p className={`mt-4 leading-relaxed ${light ? 'text-ivory-200/80 font-normal' : 'text-slate-600 font-normal'}`}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

const LiteracyHome: React.FC<LiteracyHomeProps> = ({ articles, onNavigate, onArticleClick, onCategoryClick }) => {
  const { t } = useLanguage();

  const published = articles.filter(a => a.status === 'PUBLISHED');
  const [featured, ...rest] = published;
  const sideArticles = rest.slice(0, 2);

  const tools = [
    {
      id: 'pasal',
      title: t('nav.cariPasal'),
      desc: t('nav.cariPasalDesc'),
      icon: <FileSearch size={26} strokeWidth={2.3} />,
    },
    {
      id: 'quiz',
      title: t('nav.kuisHukum'),
      desc: t('nav.kuisHukumDesc'),
      icon: <HelpCircle size={26} strokeWidth={2.3} />,
    },
    {
      id: 'guides',
      title: t('nav.panduanAlur'),
      desc: t('nav.panduanAlurDesc'),
      icon: <ListChecks size={26} strokeWidth={2.3} />,
    },
    {
      id: 'templates',
      title: t('nav.contohSurat'),
      desc: t('nav.contohSuratDesc'),
      icon: <FileText size={26} strokeWidth={2.3} />,
    },
    {
      id: 'ai-hub',
      title: t('lit.toolAuditTitle'),
      desc: t('lit.toolAuditDesc'),
      icon: <ShieldCheck size={26} strokeWidth={2.3} />,
    },
    {
      id: 'simulation',
      title: t('lit.toolSimTitle'),
      desc: t('lit.toolSimDesc'),
      icon: <Sparkles size={26} strokeWidth={2.3} />,
    },
  ];

  return (
    <div className="animate-fade-in bg-ivory-50">
      <LiteracyHero onNavigate={onNavigate} />

      {/* ===== Topics ===== */}
      <section className="relative py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHead kicker={t('nav.literasi')} title={t('lit.catTitle')} subtitle={t('lit.catSubtitle')} />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {TOPICS.map((topic, idx) => (
            <button
              key={topic.spec}
              onClick={() => (onCategoryClick ? onCategoryClick(topic.spec) : onNavigate('articles'))}
              className="group relative bg-white rounded-2xl border border-navy-900/[0.08] p-5 sm:p-7 text-left transition-all duration-500 hover:border-gold-500 hover:shadow-premium hover:-translate-y-1.5 overflow-hidden"
            >
              {/* index watermark */}
              <span className="absolute top-3 right-4 font-display font-bold text-3xl sm:text-4xl text-navy-900/[0.06] group-hover:text-gold-500/25 transition-colors select-none">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <span className={`relative flex items-center justify-center w-14 h-14 rounded-2xl mb-5 shadow-sm transition-all duration-500 ${topic.tint}`}>
                {topic.icon}
              </span>
              <h3 className="font-display font-semibold text-[15px] sm:text-lg text-navy-900 leading-snug mb-2 pr-6">
                {t('spec.' + topic.spec)}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 group-hover:text-gold-700 transition-colors">
                {t('lit.exploreLearning')}
                <ArrowRight size={13} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              {/* bottom accent */}
              <span className="absolute left-0 bottom-0 h-1 w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
            </button>
          ))}
        </div>
      </section>

      {/* ===== Featured reading (magazine layout) ===== */}
      <section className="py-20 sm:py-24 lg:py-28 bg-navy-900 text-ivory-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
        <div className="absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-gold-500/[0.08] blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <SectionHead
            light
            kicker={t('nav.literasi')}
            title={t('lit.artikelTitle')}
            subtitle={t('lit.artikelSubtitle')}
            action={
              <button onClick={() => onNavigate('articles')} className="link-elegant !text-gold-300 hover:!text-gold-200 shrink-0">
                {t('lit.lihatSemua')} <ArrowRight size={13} strokeWidth={2.4} />
              </button>
            }
          />

          {featured ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
              {/* Featured big card */}
              <article
                onClick={() => onArticleClick(featured)}
                className="lg:col-span-7 group cursor-pointer relative rounded-3xl overflow-hidden border border-ivory-50/10 min-h-[340px] sm:min-h-[420px] flex flex-col justify-end"
              >
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 grayscale-[25%] transition-all duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
                <div className="relative p-6 sm:p-9">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[9px] font-bold uppercase tracking-[0.16em]">
                      {t('spec.' + featured.category)}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-200/70">
                      {featured.readTime}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.15] text-ivory-50 mb-3 group-hover:text-gold-300 transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-[13.5px] text-ivory-200/70 leading-relaxed line-clamp-2 max-w-xl mb-5">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5">
                      <img src={featured.authorImageUrl} alt={featured.authorName} className="w-8 h-8 rounded-full object-cover ring-2 ring-gold-500/40" />
                      <span className="text-[11px] font-medium text-ivory-100">{featured.authorName}</span>
                    </span>
                    <span className="w-10 h-10 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center group-hover:bg-ivory-50 transition-colors">
                      <ArrowRight size={16} strokeWidth={2.6} />
                    </span>
                  </div>
                </div>
              </article>

              {/* Side cards */}
              <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-7">
                {sideArticles.map(article => (
                  <article
                    key={article.id}
                    onClick={() => onArticleClick(article)}
                    className="group cursor-pointer flex-1 bg-navy-950/70 border border-ivory-50/10 rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all duration-500 hover:border-gold-500/50"
                  >
                    <div className="relative sm:w-44 shrink-0 h-36 sm:h-auto overflow-hidden">
                      <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-950/40 hidden sm:block" />
                    </div>
                    <div className="p-5 flex flex-col justify-center flex-1 min-w-0">
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-300 mb-2">
                        {t('spec.' + article.category)} · {article.readTime}
                      </span>
                      <h3 className="font-display font-semibold text-[17px] sm:text-lg leading-snug text-ivory-50 mb-2 line-clamp-2 group-hover:text-gold-300 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-[12.5px] text-ivory-200/70 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </article>
                ))}

                {sideArticles.length < 2 && (
                  <div className="flex-1 rounded-2xl border border-dashed border-ivory-50/15 p-6 flex items-center justify-center text-center">
                    <p className="text-ivory-200/70 text-sm font-normal">{t('lit.emptyArticles')}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="border border-ivory-50/[0.1] rounded-2xl p-14 text-center">
              <BookOpen size={40} className="mx-auto text-gold-500/60 mb-4" strokeWidth={1.6} />
              <p className="text-ivory-200/60">{t('lit.emptyArticles')}</p>
            </div>
          )}
        </div>
      </section>

      {/* ===== Tools ===== */}
      <section className="py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHead kicker={t('nav.layanan')} title={t('lit.toolsTitle')} subtitle={t('lit.toolsSubtitle')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          {tools.map(tool => (
            <div
              key={tool.id}
              onClick={() => onNavigate(tool.id)}
              className="group cursor-pointer relative bg-white rounded-3xl border border-navy-900/[0.08] p-7 sm:p-9 overflow-hidden transition-all duration-500 hover:border-gold-500 hover:shadow-premium hover:-translate-y-1.5"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-gold-500/[0.07] blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <div className="relative flex flex-col sm:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:scale-105 shadow-sm">
                  {tool.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-xl sm:text-[1.35rem] text-navy-900 mb-2.5 leading-snug">{tool.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{tool.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700 group-hover:text-navy-900 transition-colors">
                    {t('lit.bukaAlat')}
                    <ArrowRight size={14} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== Glossary band ===== */}
        <div className="mt-7 lg:mt-9 relative rounded-3xl bg-navy-900 text-ivory-100 p-7 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center gap-7 md:gap-10 overflow-hidden">
          <div className="absolute inset-0 bg-law-lines opacity-40 pointer-events-none" />
          <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-gold-500/10 blur-2xl pointer-events-none" />
          <div className="relative w-16 h-16 rounded-2xl bg-gold-500 text-navy-950 flex items-center justify-center shrink-0">
            <FileText size={28} strokeWidth={2.3} />
          </div>
          <div className="flex-1 relative">
            <span className="kicker text-gold-300 block mb-2">{t('nav.pustaka')}</span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ivory-50 mb-2">{t('lit.glossTitle')}</h2>
            <p className="text-ivory-200/65 leading-relaxed max-w-2xl">{t('lit.glossSubtitle')}</p>
          </div>
          <button
            onClick={() => onNavigate('glossary')}
            className="btn btn-gold rounded-full shrink-0 w-full md:w-auto"
          >
            {t('lit.glossLihat')} <ArrowRight size={14} strokeWidth={2.4} />
          </button>
        </div>

        {/* ===== Istilah Hukum Hari Ini (Daily Widget) ===== */}
        {(() => {
          const daySeed = Math.floor(Date.now() / 86400000);
          const daily = GLOSSARY_TERMS[daySeed % GLOSSARY_TERMS.length];
          if (!daily) return null;
          return (
            <div className="mt-8 rounded-2xl border border-gold-500/35 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-5 shadow-sm">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 rounded-full bg-gold-500/15 text-gold-800 text-[10px] font-semibold uppercase tracking-[0.18em] mb-2.5">
                  Istilah Hukum Hari Ini
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-950 mb-1.5">
                  {daily.term}
                </h3>
                <p className="text-sm text-navy-800/85 leading-relaxed">
                  {daily.definition}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('flashcard')}
                  className="px-4 py-2.5 rounded-full bg-navy-950 text-white text-xs font-semibold hover:bg-navy-900 transition-colors"
                >
                  Belajar Flashcard
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('glossary')}
                  className="px-4 py-2.5 rounded-full bg-ivory-100 text-navy-900 border border-navy-950/15 text-xs font-semibold hover:border-gold-500 transition-colors"
                >
                  Buka Kamus
                </button>
              </div>
            </div>
          );
        })()}

        {/* ===== Kuis Cepat 1 Soal Hari Ini ===== */}
        <DailyQuizWidget onOpenFullQuiz={() => onNavigate('quiz')} />

        {/* ===== Quick shortcuts to new Edukasi & Alat features ===== */}
        <div className="mt-10 lg:mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="kicker text-gold-700 block mb-1.5">Jelajahi Fitur</span>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-navy-950">
                Referensi &amp; Alat Bantu Praktis
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                id: 'calculator',
                title: 'Kalkulator Hukum',
                desc: 'Hitung estimasi pesangon PHK (PP 35/2021) dan simulasi waris (KHI & KUHPerdata) lengkap dengan PDF resmi.',
                icon: <Calculator size={20} />,
              },
              {
                id: 'ruang-tanya',
                title: 'Ruang Tanya',
                desc: '24 tanya-jawab persoalan hukum sehari-hari lintas 8 kategori lengkap dengan dasar hukum resmi.',
                icon: <MessageCircleQuestion size={20} />,
              },
              {
                id: 'regulasi',
                title: 'Ringkasan Regulasi',
                desc: 'Intisari UU dan PP penting beserta status keberlakuan, pihak terdampak, dan tautan JDIH BPK.',
                icon: <ScrollText size={20} />,
              },
              {
                id: 'linimasa',
                title: 'Linimasa Hukum',
                desc: 'Cerita sejarah perubahan KUHP, UU ITE & UU PDP, hingga hukum ketenagakerjaan Indonesia.',
                icon: <History size={20} />,
              },
              {
                id: 'yurisprudensi',
                title: 'Putusan & Yurisprudensi',
                desc: '12 putusan penting MK & MA lengkap dengan pertimbangan hakim dan kaidah hukumnya.',
                icon: <Gavel size={20} />,
              },
              {
                id: 'flashcard',
                title: 'Flashcard Istilah',
                desc: 'Belajar 283+ istilah hukum (Latin, Belanda, dan asas hukum) dengan kartu bolak-balik interaktif.',
                icon: <Layers size={20} />,
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="group text-left bg-white border border-navy-950/[0.08] rounded-2xl p-5 sm:p-6 hover:border-gold-500/60 hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-300 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-navy-950 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-700/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-700 group-hover:text-navy-950">
                  Buka Fitur <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Video Pengenalan Platform ===== */}
      <section className="pb-16 sm:pb-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="bg-white border border-navy-950/[0.08] rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="kicker text-gold-700 block mb-1.5">Kenali Platform</span>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-navy-950">
                Video Pengenalan Halopengacara.id
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-navy-700/75 max-w-md">
              Ringkasan 32 detik mengenai fitur edukasi, referensi hukum, dan alat bantu AI di Halopengacara.id.
            </p>
          </div>
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-navy-950 border border-navy-950/10 shadow-md">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
              aria-label="Video pengenalan Halopengacara.id"
            >
              <source src="/halopengacara-promo.mp4" type="video/mp4" />
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>
        </div>
      </section>

      {/* ===== Quote band ===== */}
      <section className="pb-20 sm:pb-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="relative rounded-3xl border border-navy-900/[0.08] bg-white px-7 py-10 sm:px-14 sm:py-14 text-center overflow-hidden">
          <Quote size={44} strokeWidth={1.8} className="mx-auto text-gold-500 mb-5" />
          <p className="font-display font-medium italic text-xl sm:text-2xl md:text-3xl text-navy-900 leading-[1.35] max-w-3xl mx-auto mb-5">
            “Hukum bukan milik ahli hukum saja; setiap warga berhak memahami hak dan kewajibannya.”
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            <span className="kicker text-slate-500">Halopengacara.id</span>
            <span className="h-px w-8 bg-gold-500" />
          </div>
        </div>
      </section>

      {/* ===== Disclaimer ===== */}
      <section className="pb-16 sm:pb-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <LegalDisclaimer />
      </section>

      {/* ===== Coming soon — lawyer services ===== */}
      <section className="pb-20 sm:pb-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="relative bg-navy-950 text-ivory-100 rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="absolute inset-0 bg-law-lines opacity-50 pointer-events-none" />
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-gold-500/[0.1] blur-[100px] pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 kicker text-gold-300 mb-5">
                <Gavel size={14} strokeWidth={2.3} /> {t('lit.soonBadge')}
              </div>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ivory-50 mb-5 leading-[1.15]">{t('lit.soonTitle')}</h2>
              <p className="text-ivory-200/70 leading-relaxed mb-9 max-w-xl">{t('lit.soonDesc')}</p>
              <button onClick={() => onNavigate('articles')} className="btn btn-gold rounded-full w-full sm:w-auto">
                {t('lit.soonCta')}
              </button>
            </div>
            <div className="hidden lg:grid grid-cols-3 gap-3">
              {[
                { icon: <Users size={22} strokeWidth={2.3} />, label: 'Direktori Advokat' },
                { icon: <Clock size={22} strokeWidth={2.3} />, label: 'Booking Konsultasi' },
                { icon: <CheckCircle2 size={22} strokeWidth={2.3} />, label: 'Advokat Terverifikasi' },
              ].map((x, i) => (
                <div key={i} className="rounded-2xl border border-ivory-50/10 bg-navy-900/60 p-5 flex flex-col items-center text-center gap-3">
                  <span className="w-12 h-12 rounded-xl bg-gold-500/15 text-gold-300 flex items-center justify-center">{x.icon}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory-200/70 leading-snug">{x.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LiteracyHome;
