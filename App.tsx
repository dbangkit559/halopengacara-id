import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import LawyerShopCard from './components/LawyerShopCard';
import LawyerDetail from './components/LawyerDetail';
import AILegalHub from './components/AILegalHub';
import AdminDashboard from './components/AdminDashboard';
import LawyerDashboard from './components/LawyerDashboard';
import Login from './components/Login';
import RegisterLawyer from './components/RegisterLawyer';
import RegisterClient from './components/RegisterClient';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import ArticlesList from './components/ArticlesList';
import ArticleDetail from './components/ArticleDetail';
import PublishArticle from './components/PublishArticle';
import ConsultationList from './components/ConsultationList';
import ConsultationRoom from './components/ConsultationRoom';
import ConsultationSimulator from './components/ConsultationSimulator';
import About from './components/About';
import Contact from './components/Contact';
import AdvocateDirectory from './components/AdvocateDirectory';

import StaticPage from './components/StaticPage';
import ChatWidget from './components/ChatWidget';
import LiteracyHome from './components/LiteracyHome';
import GlossaryPage from './components/GlossaryPage';
import LegalGuidesPage from './components/LegalGuidesPage';
import LegalTemplatesPage from './components/LegalTemplatesPage';
import LegalArticleLookupPage from './components/LegalArticleLookupPage';
import LegalCalculatorPage from './components/LegalCalculatorPage';
import KlinikHukumPage from './components/KlinikHukumPage';
import RegulasiBriefPage from './components/RegulasiBriefPage';
import LegalTimelinePage from './components/LegalTimelinePage';
import YurisprudensiPage from './components/YurisprudensiPage';
import FlashcardPage from './components/FlashcardPage';
import HierarkiHukumPage from './components/HierarkiHukumPage';
import AlurPeradilanPage from './components/AlurPeradilanPage';
import AIToolsPage from './components/AIToolsPage';
import OfficialDirectoryPage from './components/OfficialDirectoryPage';
import LegalAidCheckerPage from './components/LegalAidCheckerPage';
import LetterGeneratorPage from './components/LetterGeneratorPage';
import LegalCheckupPage from './components/LegalCheckupPage';
import SurvivalKitPage from './components/SurvivalKitPage';
import FoundationsPage from './components/FoundationsPage';
import PropertyTaxCalculatorPage from './components/PropertyTaxCalculatorPage';
import PoliceReportChecklistPage from './components/PoliceReportChecklistPage';
import ContractComparePage from './components/ContractComparePage';
import LegalQuizPage from './components/LegalQuizPage';
import CategoryHubPage from './components/CategoryHubPage';
import GlobalSearchModal from './components/GlobalSearchModal';
import ComingSoonPage from './components/ComingSoonPage';
import { LAWYER_MARKETPLACE_ENABLED, AUTH_ENABLED } from './config/features';
import { MOCK_LAWYERS, MOCK_SERVICES, MOCK_ARTICLES, MOCK_BOOKINGS, MOCK_REGISTRATIONS } from './constants';
import { Lawyer, User, Booking, Article, LawyerRegistration, ServicePackage } from './types';
import { Sparkles, ArrowRight, FileSearch, Zap, Search, Filter, SortAsc, Star, ChevronDown, CheckCircle2 } from 'lucide-react';
import { supabase } from './services/supabase';

type Page =
  | 'home' | 'directory' | 'ai-hub' | 'admin' | 'login' | 'register'
  | 'services' | 'service-detail' | 'lawyer-detail' | 'articles' | 'article-detail'
  | 'publish-article' | 'consultation-list' | 'consultation-room' | 'simulation'
  | 'about' | 'contact' | 'terms' | 'privacy' | 'lawyer-portal' | 'register-client'
  | 'glossary' | 'guides' | 'templates' | 'pasal' | 'calculator' | 'ruang-tanya' | 'regulasi' | 'linimasa' | 'yurisprudensi' | 'flashcard' | 'hierarki-hukum' | 'alur-peradilan' | 'direktori-resmi' | 'bantuan-hukum' | 'buat-surat' | 'legal-checkup' | 'panduan-darurat' | 'belajar-hukum' | 'kalkulator-properti' | 'laporan-polisi' | 'bandingkan-kontrak' | 'ai-tools' | 'quiz' | 'category-hub';

type SortOption = 'default' | 'rating-desc';

const PAGE_TO_PATH: Partial<Record<Page, string>> = {
  home: '/',
  articles: '/artikel',
  'category-hub': '/kategori',
  glossary: '/pustaka-istilah',
  pasal: '/cari-pasal',
  calculator: '/kalkulator-hukum',
  'ruang-tanya': '/ruang-tanya',
  regulasi: '/regulasi',
  linimasa: '/linimasa',
  yurisprudensi: '/yurisprudensi',
  flashcard: '/flashcard',
  'hierarki-hukum': '/hierarki-hukum',
  'alur-peradilan': '/alur-peradilan',
  'direktori-resmi': '/direktori-resmi',
  'bantuan-hukum': '/bantuan-hukum',
  'buat-surat': '/buat-surat',
  'legal-checkup': '/legal-checkup',
  'panduan-darurat': '/panduan-darurat',
  'belajar-hukum': '/belajar-hukum',
  'kalkulator-properti': '/kalkulator-properti',
  'laporan-polisi': '/laporan-polisi',
  'bandingkan-kontrak': '/bandingkan-kontrak',
  quiz: '/kuis',
  guides: '/panduan',
  templates: '/contoh-surat',
  'ai-hub': '/ai-hub',
  'ai-tools': '/ai-tools',
  simulation: '/simulasi',
  about: '/tentang-kami',
  contact: '/kontak',
  terms: '/syarat-ketentuan',
  privacy: '/kebijakan-privasi',
};

const PATH_TO_PAGE: Record<string, Page> = Object.entries(PAGE_TO_PATH).reduce(
  (acc, [page, path]) => {
    if (path) acc[path] = page as Page;
    return acc;
  },
  {} as Record<string, Page>
);

const App: React.FC = () => {
  function handleLogout() {
    setUser(null);
    setCurrentPage('home');
    localStorage.removeItem('halopengacara_user_session');
  }

  // Navigation & View State with Clean URL Deep-Link & Backward-Compat ?halaman=
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    if (PATH_TO_PAGE[pathname]) {
      return PATH_TO_PAGE[pathname];
    }
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('halaman');
    const validPages: Page[] = [
      'home', 'articles', 'glossary', 'pasal', 'calculator', 'ruang-tanya', 'regulasi', 'linimasa', 'yurisprudensi', 'flashcard', 'hierarki-hukum', 'alur-peradilan', 'direktori-resmi', 'bantuan-hukum', 'buat-surat', 'legal-checkup', 'panduan-darurat', 'belajar-hukum', 'kalkulator-properti', 'laporan-polisi', 'bandingkan-kontrak', 'ai-tools', 'quiz', 'guides',
      'templates', 'category-hub', 'ai-hub', 'simulation', 'about', 'contact', 'terms', 'privacy'
    ];
    if (pageParam && validPages.includes(pageParam as Page)) {
      return pageParam as Page;
    }
    const saved = localStorage.getItem('halopengacara_current_page');
    return (saved as Page) || 'home';
  });
  const [prevPage, setPrevPage] = useState<Page>('home');

  // Data State with Persistence (LocalStorage + Supabase Sync)
  const [lawyers, setLawyers] = useState<Lawyer[]>(() => {
    try {
      const saved = localStorage.getItem('hp_lawyers');
      if (saved && saved.startsWith('[')) return JSON.parse(saved);
    } catch (e) {
      console.warn("Lawyer state parse failed:", e);
    }
    return MOCK_LAWYERS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('hp_bookings');
      if (saved && saved.startsWith('[')) return JSON.parse(saved);
    } catch (e) {
      console.warn("Booking state parse failed:", e);
    }
    return MOCK_BOOKINGS;
  });

  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [registrations, setRegistrations] = useState<LawyerRegistration[]>(() => {
    try {
      const saved = localStorage.getItem('hp_registrations');
      if (saved && saved.startsWith('[')) return JSON.parse(saved);
    } catch (e) {
      console.warn("Registration state parse failed:", e);
    }
    return MOCK_REGISTRATIONS;
  });
  const [clients, setClients] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('hp_clients');
      if (saved && saved.startsWith('[')) return JSON.parse(saved);
    } catch (e) {
      console.warn("Client state parse failed:", e);
    }
    return [
      { id: 'C001', name: 'Budi Santoso', email: 'budi.santoso@email.com', password: 'client123', status: 'PENDING', date: '2026-01-11' },
      { id: 'C002', name: 'Sari Wijaya', email: 'sari.wijaya@email.com', password: 'client123', status: 'APPROVED', date: '2026-01-10' }
    ];
  });

  // SUPABASE REALTIME SYNC
  useEffect(() => {
    if (!supabase) return;

    // 1. Initial Fetch
    const fetchData = async () => {
      try {
        const { data: dbLawyers } = await supabase.from('lawyers').select('*');
        if (dbLawyers && dbLawyers.length > 0) setLawyers(dbLawyers as any);

        const { data: dbBookings } = await supabase.from('bookings').select('*');
        if (dbBookings && dbBookings.length > 0) setBookings(dbBookings as any);

        const { data: dbArticles, error: articlesErr } = await supabase
          .from('articles')
          .select('*')
          .order('created_at', { ascending: false });
        if (articlesErr) {
          console.error("Supabase articles fetch failed:", articlesErr.message);
        } else if (dbArticles && dbArticles.length > 0) {
          setArticles(dbArticles as Article[]);
        }

        const { data: dbRegistrations } = await supabase.from('registrations').select('*');
        if (dbRegistrations && dbRegistrations.length > 0) setRegistrations(dbRegistrations as any);

        const { data: dbClients } = await supabase.from('clients').select('*');
        if (dbClients && dbClients.length > 0) setClients(dbClients as any);
      } catch (e) {
        console.error("Supabase initial fetch failed:", e);
      }
    };

    fetchData();

    // 2. Realtime Subscriptions
    try {
      const channels = [
        supabase.channel('public:lawyers').on('postgres_changes', { event: '*', schema: 'public', table: 'lawyers' }, (payload) => {
          if (payload.eventType === 'INSERT') setLawyers(prev => [payload.new as any, ...prev]);
          if (payload.eventType === 'UPDATE') setLawyers(prev => prev.map(item => item.id === payload.new.id ? payload.new as any : item));
          if (payload.eventType === 'DELETE') setLawyers(prev => prev.filter(item => item.id !== payload.old.id));
        }).subscribe(),

        supabase.channel('public:bookings').on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, (payload) => {
          if (payload.eventType === 'INSERT') setBookings(prev => [payload.new as any, ...prev]);
          if (payload.eventType === 'UPDATE') setBookings(prev => prev.map(item => item.id === payload.new.id ? payload.new as any : item));
        }).subscribe(),

        supabase.channel('public:articles').on('postgres_changes', { event: '*', schema: 'public', table: 'articles' }, (payload) => {
          if (payload.eventType === 'INSERT') {
            setArticles(prev => {
              const incoming = payload.new as Article;
              if (prev.some(item => item.id === incoming.id)) return prev;
              return [incoming, ...prev];
            });
          }
          if (payload.eventType === 'UPDATE') setArticles(prev => prev.map(item => item.id === payload.new.id ? payload.new as Article : item));
          if (payload.eventType === 'DELETE') setArticles(prev => prev.filter(item => item.id !== payload.old.id));
        }).subscribe(),

        supabase.channel('public:registrations').on('postgres_changes', { event: '*', schema: 'public', table: 'registrations' }, (payload) => {
          if (payload.eventType === 'INSERT') setRegistrations(prev => [payload.new as any, ...prev]);
          if (payload.eventType === 'UPDATE') setRegistrations(prev => prev.map(item => item.id === payload.new.id ? payload.new as any : item));
        }).subscribe(),

        supabase.channel('public:clients').on('postgres_changes', { event: '*', schema: 'public', table: 'clients' }, (payload) => {
          if (payload.eventType === 'INSERT') setClients(prev => [payload.new as any, ...prev]);
          if (payload.eventType === 'UPDATE') setClients(prev => prev.map(item => item.id === payload.new.id ? payload.new as any : item));
        }).subscribe(),
      ];

      return () => {
        channels.forEach(channel => supabase.removeChannel(channel));
      };
    } catch (e) {
      console.error("Supabase subscription setup failed:", e);
    }
  }, []);

  // Persist state changes (Keep LocalStorage as Backup/Cache)
  useEffect(() => { localStorage.setItem('hp_lawyers', JSON.stringify(lawyers)); }, [lawyers]);
  useEffect(() => { localStorage.setItem('hp_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('hp_registrations', JSON.stringify(registrations)); }, [registrations]);
  useEffect(() => { localStorage.setItem('hp_clients', JSON.stringify(clients)); }, [clients]);

  // Selection State
  // Selection State
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('halopengacara_user_session');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('halopengacara_user_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('halopengacara_user_session');
    }
  }, [user]);

  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [selectedService, setSelectedService] = useState<ServicePackage | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeConsultation, setActiveConsultation] = useState<Booking | null>(null);

  // Deep link SEO: buka artikel langsung bila URL /artikel/<slug> atau ?artikel=<slug|id>
  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/+$/, '');
    const pathMatch = pathname.match(/^\/artikel\/([^/]+)$/);
    const params = new URLSearchParams(window.location.search);
    const slugParam = pathMatch ? decodeURIComponent(pathMatch[1]) : params.get('artikel');
    if (!slugParam) return;
    const found = articles.find((a) => a.slug === slugParam || a.id === slugParam);
    if (found) {
      setSelectedArticle(found);
      setCurrentPage('article-detail');
    }
  }, [articles]);

  // Sinkronisasi tombol Back/Forward browser dengan clean URL
  useEffect(() => {
    const onPopState = () => {
      const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
      if (PATH_TO_PAGE[pathname]) {
        setCurrentPage(PATH_TO_PAGE[pathname]);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // UI Global State
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Search & Filter State for Directory
  const [searchCriteria, setSearchCriteria] = useState({ term: '', location: '', spec: '' });
  const [sortBy, setSortBy] = useState<SortOption>('default');

  useEffect(() => {
    localStorage.setItem('halopengacara_current_page', currentPage);
    window.scrollTo(0, 0);
    console.log(`[Navigation] Transitioned from ${prevPage} to ${currentPage}`);

    // Dynamic SEO title, meta description & canonical per halaman publik
    // (halaman article-detail mengatur meta/canonical-nya sendiri di ArticleDetail.tsx)
    if (currentPage === 'article-detail') return;

    const seoByPage: Record<string, { title: string; desc: string }> = {
      home: {
        title: 'Halopengacara.id | Pusat Literasi & Edukasi Hukum Indonesia',
        desc: 'Halopengacara.id adalah pusat literasi dan edukasi hukum Indonesia: artikel hukum, pustaka istilah, cari pasal UU, panduan alur, dan alat bantu AI.',
      },
      articles: {
        title: 'Artikel Literasi Hukum Indonesia | Halopengacara.id',
        desc: 'Kumpulan artikel edukasi hukum Indonesia terbaru yang berbobot dan bersumber resmi di 8 kategori hukum utama.',
      },
      glossary: {
        title: 'Pustaka Istilah Hukum Indonesia (A-Z) | Halopengacara.id',
        desc: 'Kamus lengkap istilah hukum Indonesia (pidana, perdata, keluarga, bisnis, ketenagakerjaan, properti, HKI, pajak, Latin & Belanda) beserta dasar hukumnya.',
      },
      pasal: {
        title: 'Cari Pasal Undang-Undang Indonesia & Contoh Kasus | Halopengacara.id',
        desc: 'Telusuri isi pasal undang-undang Indonesia lengkap dengan nama peraturan, tahun, penjelasan makna, dan contoh kasus penerapannya.',
      },
      calculator: {
        title: 'Kalkulator Pesangon PHK & Simulasi Waris Indonesia | Halopengacara.id',
        desc: 'Hitung estimasi uang pesangon dan hak PHK sesuai PP 35/2021 serta simulasi pembagian waris menurut Kompilasi Hukum Islam (KHI) dan KUHPerdata.',
      },
      'ruang-tanya': {
        title: 'Ruang Tanya Halopengacara — Tanya-Jawab Hukum Indonesia | Halopengacara.id',
        desc: 'Arsip tanya-jawab persoalan hukum sehari-hari di Indonesia lengkap dengan pembahasan ringkas dan dasar hukum resmi.',
      },
      regulasi: {
        title: 'Ringkasan Regulasi Halopengacara — Intisari Peraturan & Status | Halopengacara.id',
        desc: 'Ringkasan undang-undang dan peraturan pokok Indonesia lengkap dengan status keberlakuan, pihak terdampak, poin kunci, dan tautan resmi JDIH BPK.',
      },
      linimasa: {
        title: 'Peta & Timeline Perubahan Hukum Indonesia | Halopengacara.id',
        desc: 'Garis waktu perubahan regulasi besar Indonesia: perjalanan KUHP, evolusi UU ITE & UU PDP, serta hukum ketenagakerjaan.',
      },
      yurisprudensi: {
        title: 'Ringkasan Putusan & Yurisprudensi Penting | Halopengacara.id',
        desc: 'Kurasi putusan Mahkamah Konstitusi (MK) dan prinsip yurisprudensi Mahkamah Agung (MA) lengkap dengan kaidah hukumnya.',
      },
      flashcard: {
        title: 'Flashcard Istilah Hukum (Latin & Belanda) | Halopengacara.id',
        desc: 'Belajar istilah hukum populer secara interaktif dengan kartu bolak-balik (flashcard) dari Pustaka Istilah Halopengacara.id.',
      },
      'hierarki-hukum': {
        title: 'Hierarki Peraturan Perundang-Undangan Indonesia | Halopengacara.id',
        desc: 'Piramida interaktif tata urutan peraturan perundang-undangan Indonesia sesuai UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022.',
      },
      'alur-peradilan': {
        title: 'Peta & Alur Peradilan di Indonesia | Halopengacara.id',
        desc: 'Mengenal 4 lingkungan peradilan di bawah Mahkamah Agung serta alur upaya hukum dari tingkat pertama hingga Peninjauan Kembali (PK).',
      },
      'direktori-resmi': {
        title: 'Direktori Lembaga Hukum & Kanal Resmi Indonesia | Halopengacara.id',
        desc: 'Daftar tautan resmi BPHN/LBH, Ombudsman, Komnas HAM, OJK, CekRekening, YLKI, Kemnaker, BPJS TK, BPN, DJKI, OSS, DJP, JDIH BPK, MK, dan MA.',
      },
      'bantuan-hukum': {
        title: 'Cek Kelayakan Bantuan Hukum Gratis (UU 16/2011) | Halopengacara.id',
        desc: 'Cek kriteria awal kelayakan bantuan hukum gratis melalui LBH/OBH terakreditasi Kemenkumham berdasarkan UU No. 16 Tahun 2011.',
      },
      'buat-surat': {
        title: 'Generator Draf Surat Resmi Hukum (PDF) | Halopengacara.id',
        desc: 'Buat draf surat somasi, permohonan bipartit, atau surat kuasa sederhana dalam format PDF resmi yang rapi.',
      },
      'legal-checkup': {
        title: 'Legal Check-Up Mandiri UMKM & Bisnis | Halopengacara.id',
        desc: 'Diagnostik mandiri 8 poin kesiapan hukum usaha lengkap dengan skor dan checklist prioritas pembenahan.',
      },
      'panduan-darurat': {
        title: 'Survival Kit / Panduan Darurat Hukum | Halopengacara.id',
        desc: 'Panduan langkah demi langkah menghadapi situasi darurat hukum seperti PHK mendadak dan penipuan online.',
      },
      'belajar-hukum': {
        title: 'Jalur Belajar Hukum Dasar untuk Pemula | Halopengacara.id',
        desc: 'Pelajari fondasi hukum perdata, pidana, kontrak, dan ketenagakerjaan secara ringkas lengkap dengan kuis pemahaman.',
      },
      'kalkulator-properti': {
        title: 'Kalkulator PPh Final & BPHTB Properti | Halopengacara.id',
        desc: 'Hitung estimasi pajak penjual (PPh Final), pajak pembeli (BPHTB sesuai UU HKPD), dan biaya akta jual beli (PPAT/AJB).',
      },
      'laporan-polisi': {
        title: 'Checklist Bukti & Tahapan Laporan Polisi | Halopengacara.id',
        desc: 'Checklist interaktif bukti yang perlu disiapkan sebelum melapor ke SPKT beserta tahapan penyelidikan, penyidikan, dan SP2HP.',
      },
      'bandingkan-kontrak': {
        title: 'Pembanding Klausul Kontrak AI | Halopengacara.id',
        desc: 'Bandingkan dua versi draf kontrak untuk menyoroti perubahan klausul dan potensi risiko hukum barunya.',
      },
      quiz: {
        title: 'Kuis Mitos vs Fakta Hukum Indonesia | Halopengacara.id',
        desc: 'Uji pemahaman hukum Indonesia lewat kuis interaktif Mitos vs Fakta lengkap dengan pembahasan dan dasar hukum resmi.',
      },
      guides: {
        title: 'Panduan Alur & Checklist Masalah Hukum Indonesia | Halopengacara.id',
        desc: 'Panduan langkah demi langkah, checklist dokumen bukti, dan lembaga tujuan resmi untuk kasus PHK, wanprestasi, penipuan online, properti, perceraian, dan laporan polisi.',
      },
      templates: {
        title: 'Bedah Contoh Surat & Klausul Hukum Indonesia | Halopengacara.id',
        desc: 'Contoh edukatif dan bedah klausul Surat Somasi, Permohonan Bipartit, Perjanjian Sewa, Surat Kuasa Khusus, dan NDA.',
      },
      'category-hub': {
        title: 'Hub Kategori Hukum Indonesia | Halopengacara.id',
        desc: 'Pusat rujukan terpadu artikel, istilah, pasal UU, panduan alur, contoh surat, dan kuis per kategori hukum Indonesia.',
      },
      'ai-hub': {
        title: 'AI Legal Hub — Audit Dokumen & Riset Hukum | Halopengacara.id',
        desc: 'Alat bantu edukasi berbasis AI untuk memahami klausul kontrak dan melakukan riset dasar hukum Indonesia.',
      },
      'ai-tools': {
        title: 'Penyederhana Bahasa Hukum & Penyusun Kronologi AI | Halopengacara.id',
        desc: 'Ubah bahasa hukum yang rumit menjadi bahasa awam atau rapikan cerita Anda menjadi kronologi perkara yang runtut dengan bantuan AI.',
      },
      simulation: {
        title: 'Simulasi Alur & Langkah Hukum Indonesia | Halopengacara.id',
        desc: 'Simulasi edukatif untuk memetakan langkah awal, estimasi waktu, dan kompleksitas persoalan hukum di Indonesia.',
      },
      about: {
        title: 'Tentang Kami | Halopengacara.id',
        desc: 'Mengenal visi dan misi Halopengacara.id sebagai pusat literasi dan edukasi hukum Indonesia.',
      },
      contact: {
        title: 'Hubungi Kami | Halopengacara.id',
        desc: 'Hubungi tim redaksi Halopengacara.id untuk koreksi materi, saran topik, atau pertanyaan seputar platform.',
      },
      terms: {
        title: 'Syarat & Ketentuan | Halopengacara.id',
        desc: 'Syarat dan ketentuan penggunaan platform literasi dan edukasi hukum Halopengacara.id.',
      },
      privacy: {
        title: 'Kebijakan Privasi | Halopengacara.id',
        desc: 'Kebijakan privasi dan pengelolaan data pengguna di Halopengacara.id.',
      },
    };

    const info = seoByPage[currentPage] || seoByPage.home;
    document.title = info.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', info.desc);

    const cleanPath = PAGE_TO_PATH[currentPage];
    const canonicalUrl = cleanPath
      ? `https://www.halopengacara.id${cleanPath}`
      : 'https://www.halopengacara.id/';
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    if (cleanPath && window.location.pathname !== cleanPath) {
      window.history.replaceState({}, '', cleanPath);
    }
  }, [currentPage, prevPage]);

  const handleNavigate = (page: string) => {
    console.log(`[Navigation] handleNavigate called for: ${page}`);
    if (page !== 'article-detail') {
      const cleanPath = PAGE_TO_PATH[page as Page];
      if (cleanPath && window.location.pathname !== cleanPath) {
        window.history.pushState({}, '', cleanPath);
      }
    }

    setPrevPage(currentPage);
    setCurrentPage(page as Page);
  };

  const handleSearch = (term: string, location: string, spec: string) => {
    setSearchCriteria({ term, location, spec });
    setCurrentPage('directory');
  };

  const addBooking = async (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]); // Optimistic Update
    if (supabase) {
      await supabase.from('bookings').insert([newBooking]);
    }
  };


  const handleUpdateRegistration = async (id: string, status: LawyerRegistration['status']) => {
    console.log(`[Admin] Updating registration ${id} to ${status}`);

    // Synced Update logic
    let updatedRegistrations = registrations.map(r => r.id === id ? { ...r, status } : r);
    setRegistrations(updatedRegistrations);

    if (supabase) {
      await supabase.from('registrations').update({ status }).eq('id', id);
    }

    // If approved, create the active lawyer profile
    if (status === 'APPROVED') {
      const reg = registrations.find(r => r.id === id);
      if (reg) {
        console.log('[Admin] Found registration for approval:', reg.name);

        // Generate unique credentials
        const generatedUsername = `adv_${reg.name.split(',')[0].toLowerCase().replace(/\s+/g, '')}_${Math.floor(1000 + Math.random() * 9000)}`;
        const generatedPassword = Math.random().toString(36).slice(-8).toUpperCase();

        const newLawyer: Lawyer = {
          id: `L-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
          role: 'LAWYER',
          email: reg.email,
          name: reg.name,
          username: generatedUsername,
          password: generatedPassword,
          title: (reg as any).title || 'Advokat Partner',
          specialization: [reg.specialization],
          location: (reg as any).location || 'Jakarta',
          experienceYears: (reg as any).metadata?.experienceYears || 5,
          rating: 0,
          reviewCount: 0,
          hourlyRate: (reg as any).hourlyRate || 1000000,
          imageUrl: (reg as any).imageUrl || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(reg.name) + '&background=random',
          about: (reg as any).about || 'Menunggu pembaruan profil oleh Advokat.',
          summary: '',
          isVerified: true,
          isFeatured: false,
          education: (reg as any).metadata?.education || [],
          languages: (reg as any).metadata?.languages || ['Indonesia'],
          address: 'Diverifikasi oleh Platform',
          reviews: []
        };

        setLawyers(prevLawyers => {
          console.log('[Admin] Adding new lawyer to active directory:', generatedUsername);
          return [newLawyer, ...prevLawyers];
        });

        if (supabase) {
          await supabase.from('lawyers').insert([newLawyer]);
        }

        // Show VERY EXPLICIT Success Message
        alert(`✅ BERHASIL DISETUJUI!\n\nNama: ${reg.name}\nUsername: ${generatedUsername}\nPassword: ${generatedPassword}\n\nKirimkan data ini ke Advokat.`);

        // Send Credentials via Email
        import('@emailjs/browser').then(emailjs => {
          const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
          const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
          const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
          if (!serviceID || !templateID || !publicKey) return;

          emailjs.send(
            serviceID, templateID,
            {
              to_email: reg.email,
              to_name: reg.name,
              from_name: 'Halopengacara.id Admin',
              message: `Akun Anda disetujui. Login dengan User: ${generatedUsername}, Pass: ${generatedPassword}`
            },
            publicKey
          );
        });
      }
    }
  };

  const handleClientRegister = async (clientData: any) => {
    const newClient = { ...clientData, status: 'PENDING' };
    setClients(prev => [...prev, newClient]);
    if (supabase) {
      await supabase.from('clients').insert([newClient]);
    }
  };

  const handleUpdateClient = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    if (supabase) {
      await supabase.from('clients').update({ status }).eq('id', id);
    }
  };

  const handleLoginSuccess = (role: 'CLIENT' | 'ADMIN' | 'LAWYER', userData?: any) => {
    let user: User;

    if (role === 'ADMIN') {
      user = { id: 'U1', role: 'ADMIN', name: 'Super Admin', email: 'admin@halopengacara.id' };
    } else if (role === 'LAWYER') {
      // For lawyer, we need to find their lawyer profile or use provided data
      const lawyerProfile = userData?.lawyerId ? lawyers.find(l => l.id === userData.lawyerId) : lawyers[0];
      user = {
        id: lawyerProfile?.id || 'L1',
        role: 'LAWYER',
        name: userData?.name || lawyerProfile?.name || 'Advokat Partner',
        email: userData?.email || lawyerProfile?.email || 'lawyer@halopengacara.id',
        ...lawyerProfile
      };
    } else {
      // CLIENT
      user = {
        id: 'U2',
        role: 'CLIENT',
        name: userData?.name || 'Klien Dimas',
        email: userData?.email || 'klien@gmail.com',
        avatar: userData?.avatar
      };
    }

    setUser(user);

    // Redirect logic
    if (role === 'ADMIN') {
      setCurrentPage('admin');
    } else if (role === 'LAWYER') {
      setCurrentPage('lawyer-portal');
    } else {
      setCurrentPage('consultation-list');
    }
  };

  return (
    <LanguageProvider>
      <AppContent
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        prevPage={prevPage}
        handleNavigate={handleNavigate}
        lawyers={lawyers}
        bookings={bookings}
        articles={articles}
        registrations={registrations}
        clients={clients}
        user={user}
        setUser={setUser}
        selectedLawyer={selectedLawyer}
        setSelectedLawyer={setSelectedLawyer}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        selectedArticle={selectedArticle}
        setSelectedArticle={setSelectedArticle}
        activeConsultation={activeConsultation}
        setActiveConsultation={setActiveConsultation}
        isChatOpen={isChatOpen}
        setIsChatOpen={setIsChatOpen}
        searchCriteria={searchCriteria}
        handleSearch={handleSearch}
        addBooking={addBooking}
        handleUpdateRegistration={handleUpdateRegistration}
        handleClientRegister={handleClientRegister}
        handleUpdateClient={handleUpdateClient}
        handleLoginSuccess={handleLoginSuccess}
        handleLogout={handleLogout}
      />
    </LanguageProvider>
  );
};

interface AppContentProps {
  currentPage: Page;
  setCurrentPage: (p: Page) => void;
  prevPage: Page;
  handleNavigate: (p: string) => void;
  lawyers: Lawyer[];
  bookings: Booking[];
  articles: Article[];
  registrations: LawyerRegistration[];
  clients: any[];
  user: User | null;
  setUser: (u: User | null) => void;
  selectedLawyer: Lawyer | null;
  setSelectedLawyer: (l: Lawyer | null) => void;
  selectedService: ServicePackage | null;
  setSelectedService: (s: ServicePackage | null) => void;
  selectedArticle: Article | null;
  setSelectedArticle: (a: Article | null) => void;
  activeConsultation: Booking | null;
  setActiveConsultation: (b: Booking | null) => void;
  isChatOpen: boolean;
  setIsChatOpen: (o: boolean) => void;
  searchCriteria: any;
  handleSearch: (term: string, location: string, spec: string) => void;
  addBooking: (b: Booking) => void;
  handleUpdateRegistration: (id: string, s: any) => void;
  handleClientRegister: (d: any) => void;
  handleUpdateClient: (id: string, s: any) => void;
  handleLoginSuccess: (role: any, data: any) => void;
  handleLogout: () => void;
}

const AppContent: React.FC<AppContentProps> = ({
  currentPage, setCurrentPage, prevPage, handleNavigate, lawyers, bookings, articles, registrations, clients, user, setUser,
  selectedLawyer, setSelectedLawyer, selectedService, setSelectedService, selectedArticle, setSelectedArticle,
  activeConsultation, setActiveConsultation, isChatOpen, setIsChatOpen, searchCriteria, handleSearch,
  addBooking, handleUpdateRegistration, handleClientRegister, handleUpdateClient, handleLoginSuccess, handleLogout
}) => {
  console.log('AppContent rendering, current page:', currentPage);
  const { t } = useLanguage();
  const [articleCategory, setArticleCategory] = React.useState<string | undefined>(undefined);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderPage = () => {
    // Fitur marketplace advokat (direktori, booking, konsultasi, pendaftaran advokat)
    // sementara diarahkan ke halaman "Segera Hadir" sampai kandidat advokat siap.
    const marketplacePage = !LAWYER_MARKETPLACE_ENABLED && [
      'directory', 'lawyer-detail', 'services', 'service-detail',
      'consultation-list', 'consultation-room', 'lawyer-portal', 'register',
    ].includes(currentPage);
    const authPage = !AUTH_ENABLED && [
      'login', 'register', 'register-client', 'admin', 'lawyer-portal',
    ].includes(currentPage);
    if ((marketplacePage && currentPage !== 'admin') || authPage) {
      return (
        <ComingSoonPage
          onBack={() => setCurrentPage('home')}
          onReadLiteracy={() => setCurrentPage('articles')}
        />
      );
    }

    switch (currentPage) {
      case 'yurisprudensi':
        return <YurisprudensiPage onBack={() => setCurrentPage('home')} />;

      case 'hierarki-hukum':
        return <HierarkiHukumPage onBack={() => setCurrentPage('home')} />;

      case 'direktori-resmi':
        return <OfficialDirectoryPage onBack={() => setCurrentPage('home')} />;

      case 'bantuan-hukum':
        return <LegalAidCheckerPage onBack={() => setCurrentPage('home')} onNavigate={(page) => handleNavigate(page)} />;

      case 'buat-surat':
        return <LetterGeneratorPage onBack={() => setCurrentPage('home')} />;

      case 'legal-checkup':
        return <LegalCheckupPage onBack={() => setCurrentPage('home')} onNavigate={(page) => handleNavigate(page)} />;

      case 'panduan-darurat':
        return <SurvivalKitPage onBack={() => setCurrentPage('home')} onNavigate={(page) => handleNavigate(page)} />;

      case 'belajar-hukum':
        return <FoundationsPage onBack={() => setCurrentPage('home')} />;

      case 'kalkulator-properti':
        return <PropertyTaxCalculatorPage onBack={() => setCurrentPage('home')} />;

      case 'laporan-polisi':
        return <PoliceReportChecklistPage onBack={() => setCurrentPage('home')} onNavigate={(page) => handleNavigate(page)} />;

      case 'bandingkan-kontrak':
        return <ContractComparePage onBack={() => setCurrentPage('home')} />;

      case 'ai-tools':
        return <AIToolsPage onBack={() => setCurrentPage('home')} />;

      case 'alur-peradilan':
        return <AlurPeradilanPage onBack={() => setCurrentPage('home')} />;

      case 'flashcard':
        return <FlashcardPage onBack={() => setCurrentPage('home')} />;

      case 'linimasa':
        return (
          <LegalTimelinePage
            onBack={() => setCurrentPage('home')}
            onNavigate={(page) => setCurrentPage(page as Page)}
          />
        );

      case 'regulasi':
        return (
          <RegulasiBriefPage
            onBack={() => setCurrentPage('home')}
            onNavigate={(page) => setCurrentPage(page as Page)}
          />
        );

      case 'ruang-tanya':
        return (
          <KlinikHukumPage
            onBack={() => setCurrentPage('home')}
            onNavigate={(page) => setCurrentPage(page as Page)}
          />
        );

      case 'calculator':
        return (
          <LegalCalculatorPage
            onBack={() => setCurrentPage('home')}
            onNavigate={(page) => setCurrentPage(page as Page)}
          />
        );

      case 'glossary':
        return (
          <GlossaryPage
            onBack={() => setCurrentPage('home')}
            onExploreArticles={() => setCurrentPage('articles')}
          />
        );

      case 'guides':
        return (
          <LegalGuidesPage
            onBack={() => setCurrentPage('home')}
            onExploreArticles={(spec) => {
              setArticleCategory(spec);
              setCurrentPage('articles');
            }}
            onOpenTemplates={() => setCurrentPage('templates')}
          />
        );

      case 'templates':
        return (
          <LegalTemplatesPage
            onBack={() => setCurrentPage('home')}
            onOpenGuides={() => setCurrentPage('guides')}
          />
        );

      case 'pasal':
        return <LegalArticleLookupPage onBack={() => setCurrentPage('home')} />;

      case 'quiz':
        return (
          <LegalQuizPage
            onBack={() => setCurrentPage('home')}
            onExploreArticles={(spec) => {
              if (spec) setArticleCategory(spec);
              setCurrentPage('articles');
            }}
          />
        );

      case 'category-hub':
        return (
          <CategoryHubPage
            articles={articles}
            onBack={() => setCurrentPage('home')}
            onArticleClick={(a) => {
              setSelectedArticle(a);
              setCurrentPage('article-detail');
              const url = new URL(window.location.href);
              url.searchParams.set('artikel', a.slug || a.id);
              window.history.replaceState({}, '', url.toString());
            }}
            onNavigate={(page) => handleNavigate(page)}
          />
        );

      case 'directory':
        return (
          <AdvocateDirectory
            lawyers={lawyers}
            onNavigate={(page) => setCurrentPage(page as Page)}
            onSelectLawyer={setSelectedLawyer}
          />
        );

      case 'lawyer-detail':
        return selectedLawyer && (
          <LawyerDetail
            lawyer={selectedLawyer}
            searchCriteria={searchCriteria}
            onBack={() => setCurrentPage(prevPage === 'directory' ? 'directory' : 'home')}
            onBook={addBooking}
            onOpenChat={(l) => {
              if (l) setSelectedLawyer(l);
              setIsChatOpen(true);
            }}
          />
        );

      case 'services':
        return <Services onServiceClick={(s) => { setSelectedService(s); setCurrentPage('service-detail'); }} />;

      case 'service-detail':
        return selectedService && <ServiceDetail service={selectedService} onBack={() => setCurrentPage('services')} />;

      case 'articles':
        return <ArticlesList articles={articles} initialCategory={articleCategory} onArticleClick={(a) => {
          setSelectedArticle(a);
          setCurrentPage('article-detail');
          const url = new URL(window.location.href);
          url.searchParams.set('artikel', a.slug || a.id);
          window.history.replaceState({}, '', url.toString());
        }} onPublishClick={() => setCurrentPage('publish-article')} />;

      case 'article-detail': {
        if (!selectedArticle) return null;
        const sameCat = articles.filter((a) => a.category === selectedArticle.category);
        const pool = sameCat.length > 1 ? sameCat : articles;
        const idx = pool.findIndex((a) => a.id === selectedArticle.id);
        const prevArticle = idx > 0 ? pool[idx - 1] : null;
        const nextArticle = idx >= 0 && idx < pool.length - 1 ? pool[idx + 1] : null;
        return (
          <ArticleDetail
            article={selectedArticle}
            onHome={() => handleNavigate('home')}
            prevArticle={prevArticle}
            nextArticle={nextArticle}
            onSelectArticle={(a) => {
              setSelectedArticle(a);
              const slug = a.slug || a.id;
              window.history.pushState({}, '', `/artikel/${encodeURIComponent(slug)}`);
              window.scrollTo(0, 0);
            }}
            onBack={() => {
              window.history.pushState({}, '', '/artikel');
              setCurrentPage('articles');
            }}
          />
        );
      }

      case 'publish-article':
        return <PublishArticle onBack={() => setCurrentPage('articles')} onSuccess={() => setCurrentPage('articles')} />;


      case 'simulation':
        return <ConsultationSimulator
          onBack={() => setCurrentPage('home')}
          onFindLawyer={(spec) => {
            if (LAWYER_MARKETPLACE_ENABLED) {
              handleSearch('', '', spec);
            } else {
              setArticleCategory(spec);
              setCurrentPage('articles');
            }
          }}
        />;

      case 'ai-hub':
        return <AILegalHub />;

      case 'consultation-list':
        if (!user) {
          return (
            <Login
              onLoginSuccess={(role, data) => handleLoginSuccess(role, data)}
              onRegisterClick={() => setCurrentPage('register')}
              onClientRegisterClick={() => setCurrentPage('register-client')}
              lawyers={lawyers}
              clients={clients}
            />
          );
        }
        return <ConsultationList bookings={bookings} onSelectConsultation={(b) => { setActiveConsultation(b); setCurrentPage('consultation-room'); }} onBack={() => setCurrentPage('home')} user={user} />;

      case 'consultation-room':
        return activeConsultation && <ConsultationRoom booking={activeConsultation} onExit={() => setCurrentPage('consultation-list')} />;

      case 'admin':
        if (!user || user.role !== 'ADMIN') {
          return (
            <Login
              onLoginSuccess={(role, data) => handleLoginSuccess(role, data)}
              onRegisterClick={() => setCurrentPage('register')}
              onClientRegisterClick={() => setCurrentPage('register-client')}
              lawyers={lawyers}
              clients={clients}
            />
          );
        }
        return (
          <AdminDashboard
            bookings={bookings}
            registrations={registrations}
            articles={articles}
            lawyers={lawyers}
            onUpdateBooking={async (id, status) => {
              const updatedBookings = bookings.map(b => b.id === id ? { ...b, status } : b);
              if (supabase) await supabase.from('bookings').update({ status }).eq('id', id);
            }}
            onUpdateRegistration={handleUpdateRegistration}
            onUpdateArticle={async (id, status) => {
              const updatedArticles = articles.map(a => a.id === id ? { ...a, status } : a);
              if (supabase) await supabase.from('articles').update({ status }).eq('id', id);
            }}
            onToggleLawyerFeature={async (id) => {
              const lawyer = lawyers.find(l => l.id === id);
              if (lawyer) {
                const newStatus = !lawyer.isFeatured;
                if (supabase) await supabase.from('lawyers').update({ isFeatured: newStatus }).eq('id', id);
              }
            }}
            onUpdateLawyer={async (lawyer) => {
              if (supabase) await supabase.from('lawyers').update(lawyer).eq('id', lawyer.id);
            }}
            onUpdateClient={handleUpdateClient}
          />
        );

      case 'lawyer-portal':
        if (!user || user.role !== 'LAWYER') {
          return (
            <Login
              onLoginSuccess={(role, data) => handleLoginSuccess(role, data)}
              onRegisterClick={() => setCurrentPage('register')}
              onClientRegisterClick={() => setCurrentPage('register-client')}
              lawyers={lawyers}
              clients={clients}
            />
          );
        }
        return (
          <LawyerDashboard
            lawyer={user}
            bookings={bookings}
            onUpdateBooking={async (id, status) => {
              if (supabase) await supabase.from('bookings').update({ status }).eq('id', id);
            }}
            onLogout={() => { setUser(null); setCurrentPage('home'); }}
          />
        );

      case 'login':
        return <Login onLoginSuccess={(role, data) => handleLoginSuccess(role, data)} onRegisterClick={() => setCurrentPage('register')} onClientRegisterClick={() => setCurrentPage('register-client')} lawyers={lawyers} clients={clients} />;

      case 'register':
        return <RegisterLawyer onBack={() => setCurrentPage('login')} onRegister={async (reg) => {
          if (supabase) await supabase.from('registrations').insert([reg]);
        }} onSuccess={() => setCurrentPage('home')} />;

      case 'register-client':
        return <RegisterClient onBack={() => setCurrentPage('login')} onRegister={handleClientRegister} onSuccess={() => setCurrentPage('login')} />;

      case 'about': return <About onNavigate={(page) => setCurrentPage(page as Page)} />;
      case 'contact': return <Contact />;
      case 'terms': return <StaticPage title="Syarat & Ketentuan" type="terms" onNavigate={(page) => setCurrentPage(page as Page)} />;
      case 'privacy': return <StaticPage title="Kebijakan Privasi" type="privacy" onNavigate={(page) => setCurrentPage(page as Page)} />;

      case 'home':
      default:
        return (
          <LiteracyHome
            articles={articles}
            onNavigate={(page) => { if (page === 'articles') setArticleCategory(undefined); setCurrentPage(page as Page); }}
            onArticleClick={(a) => { setSelectedArticle(a); setCurrentPage('article-detail'); }}
            onCategoryClick={(category) => { setArticleCategory(category); setCurrentPage('articles'); }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-gold-500/30 selection:text-navy-900 relative overflow-x-hidden">
      <Navbar
        onNavigate={handleNavigate}
        pendingBookings={bookings.filter(b => b.status === 'PENDING').length}
        user={user}
        onLogout={handleLogout}
        onOpenSearch={() => setIsGlobalSearchOpen(true)}
        darkHeader={['glossary', 'articles', 'article-detail', 'about', 'terms', 'privacy', 'pasal', 'calculator', 'ruang-tanya', 'regulasi', 'linimasa', 'yurisprudensi', 'flashcard', 'hierarki-hukum', 'alur-peradilan', 'direktori-resmi', 'bantuan-hukum', 'buat-surat', 'legal-checkup', 'panduan-darurat', 'belajar-hukum', 'kalkulator-properti', 'laporan-polisi', 'bandingkan-kontrak', 'ai-tools', 'guides', 'templates', 'quiz', 'category-hub', 'contact', 'ai-hub'].includes(currentPage)}
      />
      <main className="flex-grow">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />

      <GlobalSearchModal
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        articles={articles}
        onSelectArticle={(a) => {
          setSelectedArticle(a);
          setCurrentPage('article-detail');
          const url = new URL(window.location.href);
          url.searchParams.set('artikel', a.slug || a.id);
          window.history.replaceState({}, '', url.toString());
        }}
        onNavigate={(page) => handleNavigate(page)}
      />

      <ChatWidget
        isOpen={isChatOpen}
        setIsOpen={setIsChatOpen}
        initialContext={selectedLawyer}
        onContextClear={() => { }}
      />
    </div>
  );
};

export default App;
