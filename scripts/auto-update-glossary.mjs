#!/usr/bin/env node
/**
 * Otomatis menambahkan minimal 5 istilah hukum Indonesia baru (klasik maupun modern)
 * setiap hari ke tabel public.glossary_terms di Supabase tanpa duplikasi.
 *
 * Pemakaian:
 *   node scripts/auto-update-glossary.mjs
 *   node scripts/auto-update-glossary.mjs --dry-run
 *   node scripts/auto-update-glossary.mjs --count 5
 */

import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';

function cleanEnv(raw) {
  return String(raw || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/\\[rn]/g, '')
    .trim();
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = cleanEnv(trimmed.slice(eq + 1));
    if (key && !(key in process.env)) process.env[key] = val;
  }
}

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
loadEnvFile(path.join(rootDir, '.env.local'));

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const countIdx = args.indexOf('--count');
const TARGET_COUNT = Math.max(5, Number(countIdx !== -1 ? args[countIdx + 1] : 5) || 5);

const GEMINI_API_KEY = cleanEnv(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY);
const GEMINI_MODEL = cleanEnv(process.env.GEMINI_MODEL || 'gemini-4-hydrogen');
const SUPABASE_URL = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL).replace(/\/rest\/v1\/?$/i, '');
const SUPABASE_KEY = cleanEnv(
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY
);

if (!GEMINI_API_KEY) {
  console.error('[ERROR] GEMINI_API_KEY / VITE_GEMINI_API_KEY belum diset.');
  process.exit(1);
}
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('[ERROR] SUPABASE_URL dan SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY belum diset.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const FALLBACK_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
];

const VALID_CATEGORIES = [
  'Pidana',
  'Perdata',
  'Hukum Keluarga',
  'Bisnis & Korporasi',
  'Ketenagakerjaan',
  'Properti',
  'Hak Kekayaan Intelektual',
  'Hukum Pajak',
  'Umum',
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function readStaticTerms() {
  const glossaryFile = path.join(rootDir, 'constants', 'glossary.ts');
  if (!fs.existsSync(glossaryFile)) return [];
  const text = fs.readFileSync(glossaryFile, 'utf-8');
  const matches = [...text.matchAll(/term:\s*'((?:\\'|[^'])*)'/g)];
  return matches.map((m) => m[1].replace(/\\'/g, "'").trim()).filter(Boolean);
}

async function fetchDbTerms() {
  const { data, error } = await supabase
    .from('glossary_terms')
    .select('term')
    .limit(1000);
  if (error) {
    if (error.message?.includes('does not exist') || error.code === 'PGRST205') {
      throw new Error(
        'Tabel public.glossary_terms belum dibuat di Supabase. Jalankan file supabase_glossary_migration.sql di Supabase SQL Editor terlebih dahulu.'
      );
    }
    throw new Error(`Gagal membaca glossary_terms: ${error.message}`);
  }
  return (data || []).map((r) => String(r.term || '').trim()).filter(Boolean);
}

async function askGeminiText(prompt) {
  try {
    const res = await fetch(INTERACTIONS_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(180000),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': GEMINI_API_KEY,
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        input: prompt,
        generation_config: { thinking_level: 'low' },
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(`Interactions API HTTP ${res.status}: ${data?.error?.message || ''}`);
    }
    const outputs = (data?.steps || [])
      .filter((s) => s?.type === 'model_output')
      .flatMap((s) => s?.content || [])
      .filter((c) => c?.type === 'text' && typeof c?.text === 'string')
      .map((c) => c.text);
    const text = outputs.join('\n').trim();
    if (text) return text;
  } catch (err) {
    console.warn('[WARN] Interactions API gagal, mencoba fallback generateContent:', err?.message || err);
  }

  let lastErr = null;
  for (const model of FALLBACK_MODELS) {
    try {
      const res = await ai.models.generateContent({ model, contents: prompt });
      const text = (res?.text || '').trim();
      if (text) return text;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Semua model Gemini gagal merespons.');
}

function parseJsonArray(rawText) {
  const cleaned = String(rawText || '').trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : cleaned;
  const start = candidate.indexOf('[');
  const end = candidate.lastIndexOf(']');
  if (start === -1 || end === -1) {
    throw new Error(`Respons AI bukan JSON array valid: ${candidate.slice(0, 200)}`);
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

async function main() {
  console.log(`[AUTO-GLOSSARY] Mulai (${DRY_RUN ? 'DRY RUN' : 'LIVE'}) | Target: ${TARGET_COUNT} istilah`);

  const staticTerms = readStaticTerms();
  const dbTerms = DRY_RUN ? [] : await fetchDbTerms();
  const allExisting = [...staticTerms, ...dbTerms];
  const existingSet = new Set(allExisting.map((t) => t.toLowerCase()));
  console.log(`[AUTO-GLOSSARY] Total istilah saat ini: ${existingSet.size} (statis: ${staticTerms.length}, Supabase: ${dbTerms.length})`);

  const existingSample = allExisting.join(', ');
  const prompt = `Kamu adalah leksikograf dan editor hukum Indonesia senior untuk Halopengacara.id.

TUGAS: Usulkan tepat ${TARGET_COUNT + 2} istilah hukum Indonesia yang NYATA, akurat, dan edukatif (campuran istilah klasik/Latin/Belanda di pengadilan dan istilah peraturan modern seperti UU PDP, KUHP Nasional UU 1/2023, Cipta Kerja, Pajak, HKI, Agraria, Ketenagakerjaan, Perdata, Pidana, Bisnis, dan Hukum Keluarga) yang BELUM ADA dalam daftar berikut:

${existingSample}

ATURAN AKURASI (WAJIB):
- JANGAN mengarang istilah fiktif, nomor undang-undang, atau nomor pasal.
- Gunakan Bahasa Indonesia yang jelas dan mudah dipahami masyarakat awam.
- Jangan memakai tanda pisah panjang (em-dash "—").
- Kategori HARUS salah satu dari: ${VALID_CATEGORIES.join(', ')}.

Balas HANYA dengan JSON array murni tanpa teks lain:
[
  {
    "term": "Nama Istilah Hukum",
    "category": "Salah satu dari 9 kategori valid",
    "definition": "Definisi singkat, padat, dan akurat (1-2 kalimat)",
    "example": "Contoh penerapan singkat (opsional, boleh kosong)",
    "legalBasis": "Dasar hukum/doktrin umum yang nyata (mis. KUHP, KUHPerdata, UU No. 1 Tahun 2023, UU PT)"
  }
]`;

  const raw = await askGeminiText(prompt);
  const items = parseJsonArray(raw);

  const uniqueNew = [];
  for (const item of items) {
    if (!item || !item.term || !item.definition) continue;
    const cleanTerm = String(item.term).trim();
    const key = cleanTerm.toLowerCase();
    if (existingSet.has(key)) continue;
    existingSet.add(key);

    const cat = VALID_CATEGORIES.includes(item.category) ? item.category : 'Umum';
    uniqueNew.push({
      id: `gl-${slugify(cleanTerm)}-${Date.now().toString(36).slice(-4)}`,
      term: cleanTerm,
      category: cat,
      definition: String(item.definition).trim(),
      example: item.example ? String(item.example).trim() : null,
      legalBasis: item.legalBasis ? String(item.legalBasis).trim() : null,
    });
    if (uniqueNew.length >= TARGET_COUNT) break;
  }

  console.log(`[AUTO-GLOSSARY] Istilah baru valid & unik ditemukan: ${uniqueNew.length}`);
  uniqueNew.forEach((it, i) => console.log(`  ${i + 1}. [${it.category}] ${it.term}`));

  if (uniqueNew.length < TARGET_COUNT) {
    console.warn(`[WARN] Hanya menemukan ${uniqueNew.length} istilah unik dari target ${TARGET_COUNT}.`);
  }

  if (DRY_RUN) {
    console.log('[DRY RUN] Tidak disimpan ke Supabase.');
    return;
  }

  if (uniqueNew.length === 0) {
    throw new Error('Tidak ada istilah baru yang berhasil dihasilkan.');
  }

  const { data, error } = await supabase
    .from('glossary_terms')
    .insert(uniqueNew)
    .select('id, term, category');

  if (error) {
    throw new Error(`Gagal insert ke glossary_terms: ${error.message}`);
  }

  console.log(`[SUCCESS] ${data.length} istilah baru berhasil ditambahkan ke Supabase!`);
}

main().catch((err) => {
  console.error('[FATAL]', err?.message || err);
  process.exit(1);
});
