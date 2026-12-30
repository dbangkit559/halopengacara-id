
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Lawyer, ArticleSource } from "../types";

export type AILanguage = 'id' | 'en' | 'zh';

const LANGUAGE_INSTRUCTION: Record<AILanguage, string> = {
  id: 'Selalu jawab dalam Bahasa Indonesia.',
  en: 'Always respond in English.',
  zh: '请始终用中文（普通话）回答。',
};

const LANGUAGE_NAME: Record<AILanguage, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  zh: '中文（普通话）',
};

/**
 * Key dinormalisasi: Vercel kadang menyimpan nilai dengan tanda kutip atau
 * escape `\r\n` di ujungnya, yang membuat key tidak valid saat dikirim.
 */
const rawKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const apiKey = (rawKey || '')
  .trim()
  .replace(/^['"]|['"]$/g, '')
  .replace(/\\[rn]/g, '')
  .trim();

if (!apiKey) {
  console.error(
    '[Gemini] VITE_GEMINI_API_KEY belum diset. Fitur AI (chat, audit dokumen, simulasi) tidak akan berfungsi. ' +
    'Set variabel ini di .env.local (lokal) dan di Vercel Environment Variables (production).'
  );
}

// Standard Client for Content Generation (Chat, Audit, etc.)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Specialized Client for Live API - Requires v1alpha
const liveAi = apiKey ? new GoogleGenAI({ apiKey, apiVersion: 'v1alpha' }) : null;

export const isAIConfigured = Boolean(apiKey);

/**
 * Rantai model: model terbaru yang tersedia untuk key, dengan cadangan.
 * Model lama (gemini-2.0-flash / gemini-2.5-flash) sudah ditolak (404) untuk key baru.
 */
const MODEL_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
];
const TEXT_MODEL = MODEL_CHAIN[0];
const TEXT_MODEL_FALLBACK = MODEL_CHAIN[1];

/** Error yang aman ditampilkan ke UI (tanpa membocorkan detail internal). */
export class AIUnavailableError extends Error {
  code: 'NO_KEY' | 'DENIED' | 'QUOTA' | 'NETWORK' | 'UNKNOWN';
  constructor(message: string, code: AIUnavailableError['code'] = 'UNKNOWN') {
    super(message);
    this.name = 'AIUnavailableError';
    this.code = code;
  }
}

const requireAI = () => {
  if (!ai) {
    throw new AIUnavailableError('Fitur AI belum dikonfigurasi.', 'NO_KEY');
  }
  return ai;
};

/** Terjemahkan error SDK/HTTP menjadi pesan ramah pengguna. */
export const describeAIError = (error: unknown, language: AILanguage = 'id'): string => {
  const msg = error instanceof Error ? error.message : String(error ?? '');
  const lower = msg.toLowerCase();
  let code: AIUnavailableError['code'] = 'UNKNOWN';
  if (lower.includes('permission_denied') || lower.includes('permission denied') || lower.includes('403') || lower.includes('api key not valid')) {
    code = 'DENIED';
  } else if (lower.includes('quota') || lower.includes('resource_exhausted') || lower.includes('429')) {
    code = 'QUOTA';
  } else if (lower.includes('fetch') || lower.includes('network') || lower.includes('failed to fetch')) {
    code = 'NETWORK';
  } else if (lower.includes('belum dikonfigurasi') || lower.includes('api key')) {
    code = 'NO_KEY';
  }

  const copy: Record<AILanguage, Record<AIUnavailableError['code'], string>> = {
    id: {
      NO_KEY: 'Layanan AI belum aktif di server ini. Silakan hubungi tim kami.',
      DENIED: 'Layanan AI sedang tidak dapat diakses (kunci API ditolak). Tim kami sedang menanganinya — silakan coba lagi nanti.',
      QUOTA: 'Kuota layanan AI sedang penuh. Silakan coba lagi beberapa saat lagi.',
      NETWORK: 'Koneksi ke layanan AI terputus. Periksa jaringan Anda lalu coba lagi.',
      UNKNOWN: 'Terjadi kendala saat menghubungi layanan AI. Silakan coba lagi.',
    },
    en: {
      NO_KEY: 'The AI service is not active on this server yet. Please contact our team.',
      DENIED: 'The AI service is currently unavailable (API key rejected). Our team is on it — please try again later.',
      QUOTA: 'The AI service quota is exhausted. Please try again shortly.',
      NETWORK: 'Connection to the AI service was interrupted. Check your network and try again.',
      UNKNOWN: 'Something went wrong while contacting the AI service. Please try again.',
    },
    zh: {
      NO_KEY: '此服务器尚未启用 AI 服务，请联系我们。',
      DENIED: 'AI 服务暂时不可用（API 密钥被拒绝）。我们的团队正在处理，请稍后再试。',
      QUOTA: 'AI 服务配额已用尽，请稍后再试。',
      NETWORK: '与 AI 服务的连接中断，请检查网络后重试。',
      UNKNOWN: '调用 AI 服务时出现问题，请重试。',
    },
  };

  console.error('[Gemini] request failed:', code, msg.slice(0, 300));
  return copy[language][code];
};

/**
 * Panggil generateContent dengan urutan model cadangan.
 * Semua pemanggilan AI di aplikasi lewat sini agar konsisten & tahan gangguan.
 */
async function generateWithFallback(body: Omit<Parameters<typeof ai.models.generateContent>[0], 'model'>) {
  const client = requireAI();
  let lastError: unknown = null;
  for (const model of MODEL_CHAIN) {
    try {
      return await client.models.generateContent({ ...body, model } as any);
    } catch (error) {
      lastError = error;
      const text = (error instanceof Error ? error.message : String(error)).toLowerCase();
      // Coba model berikutnya bila model tak tersedia atau sedang kelebihan beban.
      const retryable =
        text.includes('not found') ||
        text.includes('404') ||
        text.includes('unsupported') ||
        text.includes('not supported for') ||
        text.includes('no longer available') ||
        text.includes('503') ||
        text.includes('high demand') ||
        text.includes('overloaded');
      if (!retryable) throw error;
    }
  }
  throw lastError ?? new AIUnavailableError('Model AI tidak tersedia.');
}

/**
 * Panggil model dengan Google Search grounding. Bila grounding tidak tersedia
 * pada kuota key ini (429/RESOURCE_EXHAUSTED, dsb.), ulangi tanpa alat agar
 * fitur tetap memberi jawaban — pemanggil menandai bahwa sumber belum terverifikasi.
 */
export const wasGrounded = { value: true };

async function generateWithSearch(
  body: Omit<Parameters<typeof ai.models.generateContent>[0], 'model' | 'config'>,
  config: Record<string, unknown> = {}
) {
  wasGrounded.value = true;
  try {
    return await generateWithFallback({ ...body, config: { ...config, tools: [{ googleSearch: {} }] } });
  } catch (error) {
    const text = (error instanceof Error ? error.message : String(error)).toLowerCase();
    const groundingUnavailable =
      text.includes('quota') ||
      text.includes('429') ||
      text.includes('resource_exhausted') ||
      text.includes('exceeded') ||
      text.includes('permission') ||
      text.includes('tool') ||
      text.includes('grounding');
    if (!groundingUnavailable) throw error;
    wasGrounded.value = false;
    return generateWithFallback({ ...body, config });
  }
}

let chatSession: any = null;
let currentChatLanguage: AILanguage = 'id';
let currentChatModel = TEXT_MODEL;

const AUDIT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    riskScore: { type: Type.NUMBER, description: "Skor risiko 1-100" },
    traps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Daftar klausul berbahaya"
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Saran perbaikan"
    },
    summary: { type: Type.STRING, description: "Ringkasan eksekutif" }
  },
  required: ["riskScore", "traps", "recommendations", "summary"]
};

export const auditContract = async (contractText: string, language: AILanguage = 'id') => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `${langInstr}\nAnalyze the following contract in the context of Indonesian law and provide a factual, balanced report in JSON format. Do NOT invent statute/article numbers that are not certain; if referencing general contract principles, state them clearly without fabricating citations. All text fields (summary, traps, recommendations) MUST be written in ${LANGUAGE_NAME[language]}:\n"${contractText}"`;

  const response = await generateWithFallback({
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: AUDIT_SCHEMA
    }
  });

  return JSON.parse(response.text || '{}');
};

export const auditContractFile = async (fileData: string, mimeType: string, language: AILanguage = 'id') => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `${langInstr}\nAnalyze the contract document in this image/file in the context of Indonesian law. Identify risks, trap clauses, and provide legal improvement recommendations without fabricating statute/article numbers. All text fields MUST be written in ${LANGUAGE_NAME[language]}. Provide result in JSON.`;

  const response = await generateWithFallback({
    contents: {
      parts: [
        { inlineData: { data: fileData, mimeType } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: AUDIT_SCHEMA
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getLegalSimulation = async (category: string, description: string, details: Record<string, string>) => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const prompt = `
    Lakukan simulasi edukasi alur hukum untuk kasus berikut di Indonesia:
    Kategori: ${category}
    Deskripsi Awal: ${description}
    Detail Tambahan: ${JSON.stringify(details)}
 
    ATURAN AKURASI:
    - Jangan mengarang nomor undang-undang, nomor pasal, atau menjanjikan kemenangan/hasil perkara.
    - Estimasi biaya (IDR) dan estimasi waktu harus disampaikan secara realistis sebagai kisaran kasar yang bervariasi menurut wilayah dan kompleksitas.
    - Jelaskan di aiAdvice bahwa simulasi ini bersifat edukasi awal, bukan nasihat hukum.
    Berikan hasil dalam format JSON yang mencakup estimasi biaya (IDR), estimasi waktu, tingkat kompleksitas, klasifikasi jenis kasus (Perdata/Pidana/Tata Usaha Negara), dan langkah-langkah strategis.
  `;

  const response = await generateWithFallback({
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          costMin: { type: Type.NUMBER },
          costMax: { type: Type.NUMBER },
          timeframe: { type: Type.STRING },
          complexity: { type: Type.STRING },
          riskLevel: { type: Type.STRING },
          caseType: { type: Type.STRING, description: "Klasifikasi Hukum (Perdata / Pidana / TUN / Lainnya)" },
          roadmap: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Langkah-langkah hukum yang harus diambil"
          },
          aiAdvice: { type: Type.STRING, description: "Saran strategis AI" }
        },
        required: ["costMin", "costMax", "timeframe", "complexity", "riskLevel", "caseType", "roadmap", "aiAdvice"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getLegalNews = async (query: string, language: AILanguage = 'id') => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const response = await generateWithSearch({
    contents: `${langInstr}\nProvide the latest legal news or legal basis in Indonesia regarding: ${query}. Your entire response MUST be in ${LANGUAGE_NAME[language]}. If you are not certain a regulation exists or has been amended, say so explicitly rather than guessing.`,
  });

  const groundingSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text,
    sources: groundingSources,
    grounded: wasGrounded.value && groundingSources.length > 0
  };
};

export const getLegalAdvice = async (message: string, language: AILanguage = 'id') => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  // Reset session if language changed
  if (!chatSession || currentChatLanguage !== language) {
    currentChatLanguage = language;
    const siteDirectory = `
DIREKTORI HALAMAN HALOPENGACARA.ID (arahkan pengguna dengan tautan Markdown yang relevan jika topiknya cocok):
- Artikel Literasi Hukum: https://www.halopengacara.id/artikel
- Hub 8 Kategori Hukum: https://www.halopengacara.id/kategori
- Pustaka Istilah (283+ istilah A-Z): https://www.halopengacara.id/pustaka-istilah
- Flashcard Istilah (Latin, Belanda, Asas): https://www.halopengacara.id/flashcard
- Cari Pasal UU & Contoh Kasus: https://www.halopengacara.id/cari-pasal
- Kalkulator Pesangon PHK & Simulasi Waris: https://www.halopengacara.id/kalkulator-hukum
- Ruang Tanya Halopengacara (24 tanya-jawab & form kirim pertanyaan): https://www.halopengacara.id/ruang-tanya
- Ringkasan Regulasi & Status Keberlakuan: https://www.halopengacara.id/regulasi
- Linimasa Sejarah Hukum (KUHP, UU ITE/PDP, Ketenagakerjaan): https://www.halopengacara.id/linimasa
- Ringkasan Putusan MK & Yurisprudensi MA: https://www.halopengacara.id/yurisprudensi
- Hierarki Peraturan Perundang-Undangan (UU 12/2011): https://www.halopengacara.id/hierarki-hukum
- Peta & Alur Peradilan Indonesia: https://www.halopengacara.id/alur-peradilan
- Direktori Lembaga Hukum & Kanal Resmi: https://www.halopengacara.id/direktori-resmi
- Cek Kelayakan Bantuan Hukum Gratis (UU 16/2011): https://www.halopengacara.id/bantuan-hukum
- Generator Draf Surat Resmi (PDF): https://www.halopengacara.id/buat-surat
- Legal Check-Up Mandiri (Pribadi & UMKM): https://www.halopengacara.id/legal-checkup
- Panduan Darurat Hukum (6 Kasus Krisis): https://www.halopengacara.id/panduan-darurat
- Belajar Hukum Dasar (4 Modul + Simulasi): https://www.halopengacara.id/belajar-hukum
- Panduan Alur & Checklist Masalah Hukum: https://www.halopengacara.id/panduan
- Bedah Contoh Surat (Somasi, Bipartit, Sewa, Kuasa, NDA): https://www.halopengacara.id/contoh-surat
- Kuis Mitos vs Fakta (90 soal): https://www.halopengacara.id/kuis
- AI Contract Auditor & AI Research: https://www.halopengacara.id/ai-hub
- Penyederhana Bahasa Hukum & Penyusun Kronologi Perkara AI: https://www.halopengacara.id/ai-tools
- Simulasi Alur & Estimasi Biaya Kasus: https://www.halopengacara.id/simulasi
- Kontak Redaksi (info@halopengacara.id): https://www.halopengacara.id/kontak

ATURAN AKURASI & ANTI-KARANGAN (WAJIB DIPATUHI):
1. DILARANG mengarang nomor pasal, bunyi pasal, nomor putusan, atau peraturan yang tidak Anda yakini kebenarannya. Jika tidak yakin atau perlu verifikasi teks asli, katakan secara jujur dan sarankan memeriksa JDIH BPK (https://peraturan.bpk.go.id).
2. Gunakan rujukan regulasi Indonesia terbaru:
   - Ketenagakerjaan: UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan (berlaku 28 Oktober 2026, mencabut UU 13/2003 & sebagian klaster ketenagakerjaan UU 6/2023; peraturan pelaksana lama seperti PP 35/2021 tetap berlaku sepanjang tidak bertentangan). Alur sengketa: Bipartit -> Mediasi/Konsiliasi (Tripartit) -> PHI.
   - Perizinan Berusaha / NIB (OSS-RBA): PP No. 28 Tahun 2025 (menggantikan PP 5/2021).
   - Merek: UU No. 20 Tahun 2016 jo. UU No. 6 Tahun 2023.
   - Bantuan Hukum Gratis: UU No. 16 Tahun 2011 & PP No. 42 Tahun 2013 (pemeriksaan berkas 1 hari kerja, keputusan 3 hari kerja - Pasal 15).
   - Pidana: KUHP (UU No. 1 Tahun 2023) & KUHAP.
3. Selalu sebutkan sumber hukum/peraturan secara jelas dalam jawaban jika relevan.
`;
    const sysInstructions: Record<AILanguage, string> = {
      id: "Anda adalah Asisten Halopengacara, asisten edukasi hukum virtual dari Halopengacara.id. Berikan penjelasan hukum awal yang empati dan cerdas dalam Bahasa Indonesia. Jika pertanyaan pengguna berkaitan dengan salah satu fitur di direktori website berikut, SELALU arahkan pengguna dengan menyertakan tautan Markdown yang relevan (misalnya: [Kalkulator Hukum](https://www.halopengacara.id/kalkulator-hukum)). Jawaban Anda bersifat edukatif, BUKAN nasihat hukum. Selalu ingatkan pengguna untuk memverifikasi dengan advokat berlisensi." + siteDirectory,
      en: "You are Halopengacara Assistant, a virtual legal education assistant from Halopengacara.id. Provide empathetic and intelligent initial legal information in English. Your answers are educational, NOT legal advice. Always remind users to verify with a licensed lawyer.",
      zh: "您是Halopengacara 助手，来自Halopengacara.id的虚拟法律教育助手。请用中文（普通话）提供富有同理心的初步法律信息。您的回答仅供教育参考，不构成法律意见。始终提醒用户与持牌律师核实。",
    };
    currentChatModel = TEXT_MODEL;
    chatSession = ai.chats.create({
      model: currentChatModel,
      config: {
        systemInstruction: sysInstructions[language]
      }
    });
  }
  try {
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (error) {
    const text = (error instanceof Error ? error.message : String(error)).toLowerCase();
    const retryable = text.includes('not found') || text.includes('404') || text.includes('unsupported') || text.includes('no longer available') || text.includes('503') || text.includes('high demand');
    if (retryable && currentChatModel !== TEXT_MODEL_FALLBACK) {
      currentChatModel = TEXT_MODEL_FALLBACK;
      currentChatLanguage = language;
      const fallbackInstructions: Record<AILanguage, string> = {
        id: "Anda adalah Asisten Halopengacara, asisten edukasi hukum virtual dari Halopengacara.id. Berikan penjelasan hukum awal yang empati dan cerdas dalam Bahasa Indonesia. DILARANG mengarang nomor pasal, bunyi pasal, atau putusan; jika tidak yakin sarankan memeriksa JDIH BPK (https://peraturan.bpk.go.id). Gunakan rujukan regulasi terbaru: UU No. 27 Tahun 2026 (Pelindungan Ketenagakerjaan, mencabut UU 13/2003 & sebagian klaster ketenagakerjaan UU 6/2023; PP 35/2021 tetap berlaku sepanjang tidak bertentangan; alur Bipartit -> Mediasi/Konsiliasi -> PHI), PP No. 28 Tahun 2025 (OSS-RBA/NIB), UU No. 20 Tahun 2016 jo. UU 6/2023 (Merek), UU No. 16 Tahun 2011 & PP 42/2013 (Bantuan Hukum Gratis), serta KUHP (UU 1/2023). Arahkan pengguna ke halaman relevan (/kalkulator-hukum, /bantuan-hukum, /buat-surat, /legal-checkup, /panduan-darurat, /belajar-hukum, /ruang-tanya, /cari-pasal, /regulasi, /pustaka-istilah, /ai-tools, /ai-hub, /simulasi, /panduan, /contoh-surat, /yurisprudensi, /linimasa, /hierarki-hukum, /alur-peradilan, /direktori-resmi, /flashcard, /kuis). Jawaban bersifat edukatif, bukan nasihat hukum.",
        en: "You are Halopengacara Assistant, a virtual legal education assistant from Halopengacara.id. Provide empathetic and intelligent initial legal information in English. Do not fabricate article numbers or laws. Always remind users to verify with a licensed lawyer. Answers are educational, not legal advice.",
        zh: "您是Halopengacara 助手，来自Halopengacara.id的虚拟法律教育助手。请用中文（普通话）提供富有同理心的初步法律信息。切勿编造法条编号或法规。始终提醒用户与持牌律师核实。回答仅供教育参考，非法律意见。",
      };
      chatSession = ai.chats.create({ model: currentChatModel, config: { systemInstruction: fallbackInstructions[language] } });
      const response = await chatSession.sendMessage({ message });
      return response.text;
    }
    throw error;
  }
};

export const resetChatSession = () => {
  chatSession = null;
  currentChatLanguage = 'id';
};

export const generateArticleDraft = async (title: string) => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const response = await generateWithFallback({
    contents: `Buat draf artikel hukum dalam Bahasa Indonesia dengan judul: "${title}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          readTime: { type: Type.STRING },
          excerpt: { type: Type.STRING },
          content: { type: Type.STRING }
        },
        required: ["category", "readTime", "excerpt", "content"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export interface SeoArticleDraft {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  keywords: string[];
  readTime: string;
  sources: ArticleSource[];
  grounded: boolean;
  focusKeyword?: string;
  groundingLinks?: { title: string; url: string }[];
}

/** Slug URL yang aman (lowercase, tanda hubung). */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const isSafeHttpUrl = (raw?: string): string | undefined => {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const u = new URL(trimmed);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return undefined;
    if (/(^|\.)example\.(com|org|net)$/i.test(u.hostname)) return undefined;
    return u.toString();
  } catch {
    return undefined;
  }
};

const estimateReadTime = (markdown: string): string => {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(3, Math.ceil(words / 200));
  return `${mins} Menit`;
};

const MANDATORY_DISCLAIMER_MD =
  '\n\n---\n\n> **Disclaimer:** Artikel ini disusun untuk tujuan edukasi dan literasi hukum Indonesia semata, bukan nasihat hukum maupun pendapat hukum resmi, dan tidak menggantikan konsultasi dengan advokat, notaris, atau profesional berlisensi lainnya. Peraturan perundang-undangan dapat berubah; selalu verifikasi teks resmi terbaru sebelum mengambil keputusan hukum.';

const SEO_ARTICLE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Judul SEO 50-70 karakter, mengandung kata kunci utama" },
    slug: { type: Type.STRING, description: "slug URL lowercase dengan tanda hubung" },
    focusKeyword: { type: Type.STRING, description: "1 frasa kata kunci utama artikel" },
    excerpt: { type: Type.STRING, description: "Meta description 140-160 karakter yang memuat kata kunci utama" },
    content: { type: Type.STRING, description: "Isi artikel mendalam dalam Markdown (H2/H3, daftar, FAQ)" },
    keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5-8 kata kunci SEO relevan" },
    readTime: { type: Type.STRING, description: "Estimasi waktu baca, mis. '6 Menit'" },
    sources: {
      type: Type.ARRAY,
      description: "3-6 sumber rujukan resmi Indonesia (UU, PP, Perpres, Permen, Putusan MA/MK, JDIH)",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Nama lengkap peraturan/putusan/sumber resmi" },
          regulation: { type: Type.STRING, description: "Nomor/jenis peraturan singkat, mis. UU 13/2003" },
          url: { type: Type.STRING, description: "URL resmi (peraturan.go.id, JDIH, dsb.) atau string kosong jika tidak yakin" },
          note: { type: Type.STRING, description: "Pasal/bagian yang dirujuk atau catatan relevansi singkat" }
        },
        required: ["title", "regulation", "url", "note"]
      }
    }
  },
  required: ["title", "slug", "focusKeyword", "excerpt", "content", "keywords", "readTime", "sources"]
};

/**
 * Generate draf artikel hukum SEO-friendly yang berbobot:
 * - hanya merujuk peraturan/putusan Indonesia yang benar-benar ada,
 * - menyertakan daftar sumber (dan menautkan hasil Google Search grounding bila aktif),
 * - memuat disclaimer wajib "bukan nasihat hukum".
 * Bila Google Search grounding tidak tersedia, hasil ditandai grounded=false
 * agar UI mengingatkan editor untuk memverifikasi sumber secara manual.
 */
export const generateSeoArticle = async (
  topic: string,
  category: string,
  language: AILanguage = 'id',
  extraNotes?: string
): Promise<SeoArticleDraft> => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");

  const langName = LANGUAGE_NAME[language];
  const notesBlock = extraNotes?.trim()
    ? `\nCATATAN FOKUS EDITOR: ${extraNotes.trim()}\n`
    : '';

  const prompt = `Kamu adalah editor hukum senior untuk Halopengacara.id, pusat literasi hukum Indonesia.

TUGAS: Susun satu artikel edukasi hukum Indonesia yang berbobot, akurat, dan dioptimalkan untuk SEO (search engine optimization), tentang topik: "${topic}".
Kategori hukum di website: "${category}".${notesBlock}

ATURAN AKURASI & ANTI-HOAKS (WAJIB):
- Hanya rujuk peraturan perundang-undangan, putusan pengadilan, atau sumber resmi Indonesia yang benar-benar ada dan masih relevan (contoh: UUD 1945, KUHP/KUHPerdata, UU, PP, Perpres, Permen, Putusan MA/MK, peraturan.go.id, JDIH MA/MK/Kementerian, DJKI, DJP, OJK, BPN).
- DILARANG mengarang nomor undang-undang, nomor pasal, nomor putusan, tanggal, angka sanksi, atau tautan URL. Bila tidak yakin nomor/pasalnya, sebut nama peraturannya secara umum tanpa mengarang nomor, dan kosongkan field URL.
- DILARANG menulis berita bohong, isu/desas-desus, klaim tak berdasar, atau menjanjikan hasil perkara. Setiap penjelasan normatif harus dapat ditelusuri ke sumber resmi yang dicantumkan.
- Bila suatu ketentuan pernah diubah (mis. oleh UU Cipta Kerja atau UU terbaru lainnya) atau berpotensi berubah, nyatakan secara hati-hati dan sarankan pembaca mengecek teks resmi terbaru.

STRUKTUR KONTEN (Markdown murni, tanpa HTML):
- Panjang minimal 850 kata, bernas, terstruktur, dan mudah dipahami masyarakat awam maupun pelaku usaha.
- title: 50-70 karakter, memuat kata kunci utama di awal/tengah kalimat.
- Pembuka 2-3 paragraf yang langsung menjawab pertanyaan/kebutuhan pembaca.
- Bagian H2 (##) dan H3 (###) yang runtut:
  1. Dasar Hukum & Konteks di Indonesia
  2. Penjelasan Pokok / Ketentuan Utama
  3. Hak dan Kewajiban Para Pihak
  4. Langkah Praktis & Dokumen yang Perlu Disiapkan
  5. Risiko / Kesalahan Umum yang Perlu Dihindari
  6. Pertanyaan Umum (FAQ) — 3 sampai 4 tanya-jawab ringkas (format ### Pertanyaan)
- Gunakan daftar berpoin atau tabel Markdown bila membantu keterbacaan.
- Tutup dengan catatan tegas bahwa artikel ini bersifat edukasi dan BUKAN nasihat hukum serta tidak menggantikan konsultasi dengan advokat berlisensi.

SEO:
- focusKeyword: 1 frasa kata kunci utama yang muncul alami di judul, excerpt, paragraf pembuka, dan minimal satu subjudul H2.
- excerpt: meta description 140-160 karakter, informatif, mengandung focusKeyword.
- keywords: 5-8 frasa kunci relevan dalam Bahasa Indonesia.
- slug: lowercase, dipisah tanda hubung, singkat dan deskriptif.
- Bahasa output: ${langName}${language === 'id' ? '' : ' (pertahankan nama resmi peraturan Indonesia)'}.

SUMBER:
- Sertakan 3-6 sumber resmi di field "sources": nama lengkap peraturan/putusan, kode singkat (mis. UU 13/2003), URL resmi bila pasti benar (kosongkan bila tidak yakin), dan catatan pasal/bagian yang dirujuk.`;

  const response = await generateWithSearch({
    contents: prompt,
  }, {
    responseMimeType: "application/json",
    responseSchema: SEO_ARTICLE_SCHEMA,
  });

  const parsed = JSON.parse(response.text || '{}');
  const rawChunks: any[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const grounded = wasGrounded.value && rawChunks.length > 0;

  const groundingLinks: { title: string; url: string }[] = [];
  const seenGroundingUrls = new Set<string>();
  for (const chunk of rawChunks) {
    const uri = isSafeHttpUrl(chunk?.web?.uri);
    if (!uri || seenGroundingUrls.has(uri)) continue;
    seenGroundingUrls.add(uri);
    groundingLinks.push({
      title: String(chunk?.web?.title || uri.replace(/^https?:\/\//, '').split('/')[0]),
      url: uri,
    });
  }

  const sources: ArticleSource[] = Array.isArray(parsed.sources)
    ? parsed.sources
        .filter((x: any) => x && (x.title || x.regulation))
        .map((x: any) => {
          const safeUrl = isSafeHttpUrl(x.url ? String(x.url) : undefined);
          return {
            title: String(x.title || x.regulation || '').trim(),
            regulation: x.regulation ? String(x.regulation).trim() : undefined,
            url: safeUrl,
            note: x.note ? String(x.note).trim() : undefined,
            verified: Boolean(safeUrl && seenGroundingUrls.has(safeUrl)),
          };
        })
    : [];

  let content = String(parsed.content || '').trim();
  if (content && !/bukan nasihat hukum/i.test(content)) {
    content += MANDATORY_DISCLAIMER_MD;
  }

  const title = String(parsed.title || topic).trim();
  const focusKeyword = String(parsed.focusKeyword || topic).trim();
  const excerpt = String(parsed.excerpt || '').trim();

  return {
    title,
    slug: slugify(String(parsed.slug || title || topic)),
    category,
    focusKeyword,
    excerpt,
    content,
    keywords: Array.isArray(parsed.keywords)
      ? parsed.keywords.map((k: any) => String(k).trim()).filter(Boolean).slice(0, 10)
      : [],
    readTime: estimateReadTime(content),
    sources,
    grounded,
    groundingLinks,
  };
};

export const generateLawyerSummary = async (lawyer: Lawyer, criteria?: { term: string, location: string, spec: string }) => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const specList = lawyer.specialization.join(', ');
  const eduList = lawyer.education.join(', ');
  const langList = lawyer.languages.join(', ');

  let contextualPrompt = "";
  if (criteria && (criteria.term || criteria.spec || criteria.location)) {
    contextualPrompt = `
      PENTING (Konteks Pencarian Klien):
      Klien ini sedang mencari bantuan hukum dengan parameter berikut:
      - Isu/Masalah Utama: "${criteria.term || 'Tidak dispesifikasikan'}"
      - Bidang Fokus: "${criteria.spec || 'Tidak dispesifikasikan'}"
      - Lokasi Preferensi: "${criteria.location || 'Tidak dispesifikasikan'}"

      INSTRUKSI KHUSUS: 
      Hubungkan secara strategis mengapa profil ${lawyer.name} dengan keahlian di ${specList} dan rekam jejak di ${lawyer.location} menjadikannya pilihan yang sangat relevan untuk kebutuhan klien tersebut. Jelaskan "Value Proposition" unik pengacara ini dalam menangani isu "${criteria.term || 'hukum terkait'}".
    `;
  }

  const prompt = `
    Tugas: Buat 'Executive AI Insight' (max 45 kata) dalam Bahasa Indonesia.
    Subjek: ${lawyer.name} (${lawyer.title})
    
    Data Profil Lengkap:
    - Pengalaman: ${lawyer.experienceYears} tahun praktik aktif.
    - Lokasi: ${lawyer.location}.
    - Status: ${lawyer.isVerified ? 'Telah melewati audit verifikasi BAS & NIA yang ketat' : 'Verifikasi dokumen sedang berjalan'}.
    - Rating & Ulasan: ${lawyer.rating}/5.0 (Berdasarkan ${lawyer.reviewCount} ulasan klien).
    - Biaya Konsultasi: Rp ${lawyer.hourlyRate.toLocaleString('id-ID')}/jam.
    - Keahlian Utama: ${specList}.
    - Pendidikan: ${eduList}.
    - Bahasa: ${langList}.
    - Biografi Asli: "${lawyer.about}"

    ${contextualPrompt}
    
    Persyaratan Output:
    - Gaya bahasa: Sangat profesional, persuasif, otoritatif, namun tetap memberikan ketenangan (Peace of Mind).
    - Fokus: Kredibilitas, rekam jejak, dan kesesuaian kontekstual.
    - Larangan: Jangan mulai dengan "Pengacara ini adalah..." atau "Profil ini menunjukkan...". Langsung ke poin kekuatan utama yang paling menguntungkan klien.
  `;

  const response = await generateWithFallback({ contents: prompt });

  return response.text;
};

export const summarizeConsultation = async (chatHistory: string) => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const response = await generateWithFallback({
    contents: `Rangkum poin-poin utama dan langkah selanjutnya dari percakapan konsultasi hukum berikut:\n\n${chatHistory}`,
  });
  return response.text;
};

export const connectToLegalLive = (callbacks: any) => {
  if (!liveAi) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  return liveAi.live.connect({
    model: 'gemini-2.0-flash',
    callbacks,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: 'Puck'
          }
        }
      },
      systemInstruction: {
        parts: [{ text: "Anda adalah asisten hukum virtual dari Halopengacara.id. Berikan saran hukum awal yang autentik Indonesia dengan gaya pengacara profesional. Jika penjelasan panjang atau teknis, berikan ringkasan suara pendek dan sampaikan bahwa detail lengkap ada dalam bentuk teks di layar." }]
      }
    }
  });
};

export function decode(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export interface LegalArticleLookupResult {
  pasal: string;
  lawName: string;
  year: string;
  status: string;
  exactTextAvailable: boolean;
  articleText: string;
  explanation: string;
  caseExample: string;
  relatedArticles: string[];
  sources: { title: string; url: string }[];
  grounded: boolean;
}

const LAW_ARTICLE_LOOKUP_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    pasal: { type: Type.STRING, description: "Nomor pasal dan ayat yang dicari, mis. Pasal 378" },
    lawName: { type: Type.STRING, description: "Nama lengkap undang-undang/peraturan beserta nomornya" },
    year: { type: Type.STRING, description: "Tahun pengundangan peraturan, mis. 2023" },
    status: { type: Type.STRING, description: "Status keberlakuan (Berlaku / Diubah / Dicabut / Transisi)" },
    exactTextAvailable: {
      type: Type.BOOLEAN,
      description: "true HANYA jika isi/bunyi pasal ditemukan secara akurat dan dapat dipertanggungjawabkan; false jika tidak yakin"
    },
    articleText: {
      type: Type.STRING,
      description: "Bunyi resmi atau ringkasan isi pasal yang akurat. JANGAN mengarang bunyi pasal bila tidak yakin."
    },
    explanation: { type: Type.STRING, description: "Penjelasan makna dan unsur penting pasal dalam bahasa yang mudah dipahami" },
    caseExample: { type: Type.STRING, description: "Contoh kasus konkret penerapan pasal tersebut di Indonesia" },
    relatedArticles: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-4 pasal lain yang berkaitan erat"
    },
  },
  required: [
    "pasal",
    "lawName",
    "year",
    "status",
    "exactTextAvailable",
    "articleText",
    "explanation",
    "caseExample",
    "relatedArticles",
  ],
};

/**
 * Cari detail pasal undang-undang Indonesia menggunakan Google Search grounding.
 * Menekankan akurasi tinggi: dilarang mengarang bunyi pasal.
 */
export const lookupLegalArticle = async (
  pasalQuery: string,
  lawQuery: string,
  yearQuery: string,
  language: AILanguage = 'id'
): Promise<LegalArticleLookupResult> => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");

  const fullQuery = [pasalQuery.trim(), lawQuery.trim(), yearQuery.trim() ? `Tahun ${yearQuery.trim()}` : '']
    .filter(Boolean)
    .join(' ');

  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `
${langInstr}
Kamu adalah asisten riset perundang-undangan Indonesia untuk Halopengacara.id.

PENGGUNA MENCARI PASAL BERIKUT:
- Pasal / Ayat: "${pasalQuery.trim() || '-'}"
- Undang-Undang / Peraturan: "${lawQuery.trim() || '-'}"
- Tahun: "${yearQuery.trim() || '-'}"
- Kueri gabungan: "${fullQuery}"

ATURAN AKURASI MUTLAK (WAJIB DIPATUHI):
1. Cari teks resmi pasal tersebut dari sumber hukum Indonesia terpercaya (peraturan.go.id, JDIH BPK/MA/MK/Kementerian, atau dokumentasi hukum terverifikasi).
2. DILARANG KERAS mengarang bunyi pasal, ayat, ancaman pidana, nominal denda, atau nomor undang-undang.
3. Jika pasal atau undang-undang yang dicari tidak ditemukan atau kamu tidak yakin 100% atas bunyi resminya, set "exactTextAvailable": false dan tulis pada "articleText" bahwa teks resmi pasal tersebut belum dapat dipastikan serta sarankan pengguna memeriksa langsung di peraturan.go.id / JDIH.
4. Bila undang-undang tersebut sudah diubah atau dicabut oleh undang-undang baru (misalnya KUHP Lama vs UU No. 1 Tahun 2023, UU Cipta Kerja, atau perubahan UU ITE), jelaskan statusnya dengan jujur.
5. Sertakan "caseExample" berupa satu contoh kasus penerapan pasal tersebut yang relevan, edukatif, dan tidak mengandung tuduhan terhadap pihak nyata.
6. Seluruh penjelasan harus dalam ${LANGUAGE_NAME[language]} (pertahankan nama resmi peraturan Indonesia).
`;

  const response = await generateWithSearch({
    contents: prompt,
  }, {
    responseMimeType: "application/json",
    responseSchema: LAW_ARTICLE_LOOKUP_SCHEMA,
  });

  const parsed = JSON.parse(response.text || '{}');
  const rawChunks: any[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const grounded = wasGrounded.value && rawChunks.length > 0;

  const sources: { title: string; url: string }[] = [];
  const seen = new Set<string>();
  for (const chunk of rawChunks) {
    const uri = isSafeHttpUrl(chunk?.web?.uri);
    if (!uri || seen.has(uri)) continue;
    seen.add(uri);
    sources.push({
      title: String(chunk?.web?.title || uri.replace(/^https?:\/\//, '').split('/')[0]),
      url: uri,
    });
  }

  return {
    pasal: String(parsed.pasal || pasalQuery || '-').trim(),
    lawName: String(parsed.lawName || lawQuery || '-').trim(),
    year: String(parsed.year || yearQuery || '-').trim(),
    status: String(parsed.status || 'Perlu Verifikasi').trim(),
    exactTextAvailable: Boolean(parsed.exactTextAvailable),
    articleText: String(parsed.articleText || '').trim(),
    explanation: String(parsed.explanation || '').trim(),
    caseExample: String(parsed.caseExample || '').trim(),
    relatedArticles: Array.isArray(parsed.relatedArticles)
      ? parsed.relatedArticles.map(String).filter(Boolean).slice(0, 5)
      : [],
    sources,
    grounded,
  };
};

export const findLegalDocuments = async (query: string, language: AILanguage = 'id') => {
  if (!ai) throw new AIUnavailableError("Fitur AI belum dikonfigurasi.", "NO_KEY");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `
    ${langInstr}
    Search for official Indonesian government legal documents (Laws, Government Regulations, Presidential Regulations, Ministerial Regulations, Supreme Court Decisions) relevant to the topic: "${query}".
    
    All descriptive text fields (about, summary, title) MUST be written in ${LANGUAGE_NAME[language]}.
    Provide results in JSON format containing a list of documents. Focus on valid and currently applicable documents if possible.
    Try to include links to official sources such as JDIH (Jaringan Dokumentasi dan Informasi Hukum) or ministry websites if available.
  `;

  const response = await generateWithSearch({
    contents: prompt,
  }, {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          documents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Nama lengkap peraturan, misal: Undang-Undang Nomor 11 Tahun 2008" },
                type: { type: Type.STRING, description: "Jenis peraturan, misal: UU, PP, Perpres" },
                number: { type: Type.STRING, description: "Nomor peraturan" },
                year: { type: Type.STRING, description: "Tahun peraturan" },
                about: { type: Type.STRING, description: "Tentang apa peraturan ini" },
                summary: { type: Type.STRING, description: "Ringkasan singkat isi peraturan terkait query" },
                sourceUrl: { type: Type.STRING, description: "Link ke dokumen asli atau JDIH" },
                status: { type: Type.STRING, description: "Status peraturan (Berlaku/Dicabut/Diubah)" }
              },
              required: ["title", "type", "about", "summary", "status"]
            }
          }
        },
        required: ["documents"]
    }
  });

  const parsed = JSON.parse(response.text || '{ "documents": [] }');
  parsed.grounded = wasGrounded.value && (response.candidates?.[0]?.groundingMetadata?.groundingChunks?.length ?? 0) > 0;
  return parsed;
};

export async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, sampleRate);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < dataInt16.length; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }
  return buffer;
}

/**
 * AI Penyederhana Bahasa Hukum ("Terjemahkan ke Bahasa Awam").
 */
export async function simplifyLegalText(rawText: string, language: AILanguage = 'id'): Promise<string> {
  if (!apiKey) throw new Error('VITE_GEMINI_API_KEY belum diset.');
  const prompt = `${LANGUAGE_INSTRUCTION[language]}
Anda adalah Asisten Halopengacara, editor edukasi hukum Indonesia.
Tugas Anda: ubah teks hukum yang rumit di bawah ini menjadi bahasa sehari-hari yang mudah dipahami masyarakat awam.

Struktur jawaban (gunakan Markdown rapi):
### 1. Inti dalam Bahasa Sederhana
(jelaskan maksud teks dalam 2–4 kalimat sederhana)

### 2. Apa Artinya Bagi Anda?
(3–4 poin praktis hak, kewajiban, atau risiko yang perlu diperhatikan)

### 3. Istilah Sulit yang Dijelaskan
(daftar singkat jika ada istilah hukum khusus)

Aturan wajib:
- Jangan mengarang nomor pasal yang tidak ada di teks.
- Tambahkan pengingat singkat di akhir bahwa ini adalah edukasi umum, bukan nasihat hukum resmi.

Teks hukum yang ingin disederhanakan:
"""
${rawText}
"""`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: prompt,
  });
  return response.text || 'Tidak ada hasil yang dapat ditampilkan.';
}

/**
 * AI Penyusun Kronologi Perkara.
 */
export async function buildCaseChronology(rawStory: string, language: AILanguage = 'id'): Promise<string> {
  if (!apiKey) throw new Error('VITE_GEMINI_API_KEY belum diset.');
  const prompt = `${LANGUAGE_INSTRUCTION[language]}
Anda adalah Asisten Halopengacara, asisten literasi hukum Indonesia.
Tugas Anda: rapikan cerita bebas dari pengguna di bawah ini menjadi **Kronologi Perkara** yang runtut, jelas, dan siap dipakai sebagai catatan awal saat berkonsultasi dengan advokat, kepolisian, atau Disnaker.

Struktur jawaban (gunakan Markdown rapi):
### 1. Ringkasan Singkat Perkara
(2 kalimat objektif)

### 2. Pihak yang Terkait
(daftar pihak yang disebutkan dalam cerita; gunakan inisial jika perlu)

### 3. Kronologi Peristiwa (Berurutan)
(buat daftar berurutan berdasarkan tanggal/waktu; jika tanggal tidak disebut, tulis "[Tanggal belum disebutkan]")

### 4. Bukti yang Perlu Disiapkan
(daftar bukti relevan yang disebutkan atau umum dibutuhkan untuk perkara serupa)

### 5. Hal yang Masih Perlu Dilengkapi
(pertanyaan singkat untuk melengkapi fakta yang kurang)

Aturan wajib:
- Jangan mengarang fakta atau tanggal yang tidak ada di cerita pengguna.
- Akhiri dengan pengingat singkat bahwa ini adalah draf edukatif, bukan nasihat hukum resmi.

Cerita pengguna:
"""
${rawStory}
"""`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: prompt,
  });
  return response.text || 'Tidak ada hasil yang dapat ditampilkan.';
}

/**
 * AI Pembanding Klausul Kontrak (Draf Lama vs Draf Revisi).
 */
export async function compareContractDrafts(
  draftA: string,
  draftB: string,
  language: AILanguage = 'id'
): Promise<string> {
  if (!ai) throw new AIUnavailableError('Fitur AI belum dikonfigurasi.', 'NO_KEY');
  const prompt = `${LANGUAGE_INSTRUCTION[language]}
Anda adalah Asisten Halopengacara, asisten literasi hukum Indonesia.
Tugas Anda: bandingkan dua versi draf kontrak di bawah ini (Draf A = Versi Awal, Draf B = Versi Revisi) secara objektif dan mudah dipahami.

Struktur jawaban (gunakan Markdown rapi):
### 1. Ringkasan Perubahan Utama
(poin-poin perubahan paling penting antara Draf A dan Draf B)

### 2. Klausul yang Ditambah / Dihapus / Diubah
(sebutkan secara jelas perubahannya dan pihak yang terdampak)

### 3. Potensi Risiko Hukum Baru
(soroti jika revisi menimbulkan beban, denda, pelepasan hak, atau kewajiban sepihak yang lebih berat)

### 4. Rekomendasi Tindak Lanjut Edukatif
(hal yang sebaiknya ditanyakan atau dinegosiasikan kembali sebelum tanda tangan)

Aturan wajib:
- DILARANG mengarang nomor pasal atau fakta yang tidak ada dalam draf.
- Jika merujuk hukum Indonesia, gunakan regulasi terbaru (misalnya UU 27/2026 & PP 35/2021 untuk ketenagakerjaan, KUHPerdata Pasal 1320/1338 untuk kontrak).
- Akhiri dengan pengingat bahwa hasil ini bersifat edukatif, bukan nasihat hukum resmi.

=== DRAF A (VERSI AWAL) ===
"""
${draftA}
"""

=== DRAF B (VERSI REVISI) ===
"""
${draftB}
"""`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: prompt,
  });
  return response.text || 'Tidak ada hasil perbandingan yang dapat ditampilkan.';
}
