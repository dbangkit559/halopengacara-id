
export enum Specialization {
  CRIMINAL = 'Pidana',
  CIVIL = 'Perdata',
  FAMILY = 'Hukum Keluarga',
  CORPORATE = 'Bisnis & Korporasi',
  LABOR = 'Ketenagakerjaan',
  PROPERTY = 'Properti',
  INTELLECTUAL_PROPERTY = 'Hak Kekayaan Intelektual',
  TAX = 'Hukum Pajak',
  GENERAL = 'Umum'
}

export type UserRole = 'CLIENT' | 'LAWYER' | 'ADMIN';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  avatar?: string;
}

// Added Review interface
export interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Lawyer extends User {
  title: string;
  specialization: Specialization[];
  location: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  about: string;
  summary: string;
  isVerified: boolean;
  isFeatured?: boolean;
  education: string[];
  languages: string[];
  address: string;
  imageUrl: string;
  reviews: Review[];
  username?: string; // Admin-generated username
  password?: string; // Admin-generated password
}

// Added Article interface
/** Sumber rujukan resmi yang dicantumkan dalam artikel (undang-undang, putusan, dsb.). */
export interface ArticleSource {
  title: string;
  url?: string;
  /** Nama peraturan/putusan, misal "UU No. 13 Tahun 2003". */
  regulation?: string;
  note?: string;
  /** true bila tautan berasal dari grounding pencarian online. */
  verified?: boolean;
}

export interface Article {
  id: string;
  slug?: string;
  title: string;
  excerpt: string;
  content: string;
  summary?: string;
  authorId: string;
  authorName: string;
  authorImageUrl: string;
  category: Specialization;
  imageUrl: string;
  publishedAt: string;
  readTime: string;
  status: 'DRAFT' | 'PUBLISHED' | 'REJECTED';
  /** Kata kunci SEO (meta keywords). */
  keywords?: string[];
  /** Sumber rujukan resmi yang diverifikasi oleh penulis/editor. */
  sources?: ArticleSource[];
  /** true bila dibuat dengan AI dan sudah diverifikasi editor. */
  aiAssisted?: boolean;
  /** true bila AI tidak dapat memverifikasi sumber secara online. */
  sourcesUnverified?: boolean;
}

// Added LawyerRegistration interface
export interface LawyerRegistration {
  id: string;
  name: string;
  email: string;
  phone: string;
  nia: string;
  organization: string;
  specialization: Specialization;
  yearSworn: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submittedAt: string;
  documentsUrl: string;
  username?: string;
  password?: string;
}

export interface LegalDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  riskScore?: number;
  aiAnalysis?: string;
}

export interface Booking {
  id: string;
  clientId?: string;
  clientName: string;
  clientEmail: string; // Added missing property
  clientPhone: string; // Added missing property
  lawyerId: string;
  lawyerName: string;
  date: string;
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  amount: number;
  note: string;
  createdAt: string; // Added missing property
}

// Added ConsultationMessage interface
export interface ConsultationMessage {
  id: string;
  sender: 'client' | 'lawyer';
  text: string;
  timestamp: string;
  type: 'text' | 'file';
}

// Added ChatMessage interface
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type ServiceCategory = 'BUSINESS' | 'IP' | 'CONTRACT' | 'LITIGATION';

export interface ServicePackage {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  iconId: string;
  price: number;
  features: string[];
  processingTime: string;
  priceNote?: string; // Added missing property
  requirements?: string[]; // Added missing property
}
