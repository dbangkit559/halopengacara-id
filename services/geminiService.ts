
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Lawyer } from "../types";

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

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error(
    '[Gemini] VITE_GEMINI_API_KEY belum diset. Fitur AI (chat, audit dokumen, simulasi) tidak akan berfungsi. ' +
    'Set variabel ini di .env.local (lokal) dan di Vercel Environment Variables (production).'
  );
}

// Standard Client for Content Generation (Chat, Audit, etc.) - Uses stable API versions automatically or v1beta
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Specialized Client for Live API - Requires v1alpha
const liveAi = apiKey ? new GoogleGenAI({ apiKey, apiVersion: 'v1alpha' }) : null;

export const isAIConfigured = Boolean(apiKey);

let chatSession: any = null;
let currentChatLanguage: AILanguage = 'id';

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
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `${langInstr}\nAnalyze the following contract and provide a detailed report in JSON format. All text fields (summary, traps, recommendations) MUST be written in ${LANGUAGE_NAME[language]}:\n"${contractText}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: AUDIT_SCHEMA
    }
  });

  return JSON.parse(response.text || '{}');
};

export const auditContractFile = async (fileData: string, mimeType: string, language: AILanguage = 'id') => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `${langInstr}\nAnalyze the contract document in this image/file. Identify risks, trap clauses, and provide legal improvement recommendations. All text fields MUST be written in ${LANGUAGE_NAME[language]}. Provide result in JSON.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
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
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const prompt = `
    Lakukan simulasi hukum mendalam untuk kasus berikut di Indonesia:
    Kategori: ${category}
    Deskripsi Awal: ${description}
    Detail Tambahan: ${JSON.stringify(details)}
 
    Berikan hasil dalam format JSON yang mencakup estimasi biaya (IDR), estimasi waktu, tingkat kompleksitas, klasifikasi jenis kasus (Perdata/Pidana/Tata Usaha Negara), dan langkah-langkah strategis.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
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
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `${langInstr}\nProvide the latest legal news or legal basis in Indonesia regarding: ${query}. Your entire response MUST be in ${LANGUAGE_NAME[language]}.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const groundingSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text,
    sources: groundingSources
  };
};

export const getLegalAdvice = async (message: string, language: AILanguage = 'id') => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  // Reset session if language changed
  if (!chatSession || currentChatLanguage !== language) {
    currentChatLanguage = language;
    const sysInstructions: Record<AILanguage, string> = {
      id: "Anda adalah Mitra Hukum AI, asisten hukum virtual dari Halopengacara.id. Berikan saran hukum awal yang empati dan cerdas dalam Bahasa Indonesia. Selalu ingatkan pengguna untuk melakukan verifikasi dengan pengacara asli.",
      en: "You are Legal AI Partner, a virtual legal assistant from Halopengacara.id. Provide empathetic and intelligent initial legal advice in English. Always remind users to verify with a real lawyer.",
      zh: "您是AI法律伙伴，来自Halopengacara.id的虚拟法律助手。请用中文（普通话）提供富有同理心的初步法律建议。始终提醒用户与真正的律师核实。",
    };
    chatSession = ai.chats.create({
      model: 'gemini-2.0-flash',
      config: {
        systemInstruction: sysInstructions[language]
      }
    });
  }
  const response = await chatSession.sendMessage({ message });
  return response.text;
};

export const resetChatSession = () => {
  chatSession = null;
  currentChatLanguage = 'id';
};

export const generateArticleDraft = async (title: string) => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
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

export const generateLawyerSummary = async (lawyer: Lawyer, criteria?: { term: string, location: string, spec: string }) => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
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

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt
  });

  return response.text;
};

export const summarizeConsultation = async (chatHistory: string) => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `Rangkum poin-poin utama dan langkah selanjutnya dari percakapan konsultasi hukum berikut:\n\n${chatHistory}`,
  });
  return response.text;
};

export const connectToLegalLive = (callbacks: any) => {
  if (!liveAi) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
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

export const findLegalDocuments = async (query: string, language: AILanguage = 'id') => {
  if (!ai) throw new Error("Fitur AI belum dikonfigurasi. Set VITE_GEMINI_API_KEY.");
  const langInstr = LANGUAGE_INSTRUCTION[language];
  const prompt = `
    ${langInstr}
    Search for official Indonesian government legal documents (Laws, Government Regulations, Presidential Regulations, Ministerial Regulations, Supreme Court Decisions) relevant to the topic: "${query}".
    
    All descriptive text fields (about, summary, title) MUST be written in ${LANGUAGE_NAME[language]}.
    Provide results in JSON format containing a list of documents. Focus on valid and currently applicable documents if possible.
    Try to include links to official sources such as JDIH (Jaringan Dokumentasi dan Informasi Hukum) or ministry websites if available.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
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
    }
  });

  return JSON.parse(response.text || '{ "documents": [] }');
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
