import { createClient } from '@supabase/supabase-js';

const cleanEnv = (raw?: string) =>
    (raw || '')
        .trim()
        .replace(/^['"]|['"]$/g, '')
        .replace(/\\[rn]/g, '')
        .trim();

const supabaseUrl = cleanEnv(import.meta.env.VITE_SUPABASE_URL).replace(/\/rest\/v1\/?$/i, '');
const supabaseAnonKey = cleanEnv(import.meta.env.VITE_SUPABASE_ANON_KEY);

let supabaseClient;
try {
    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error("Missing Supabase configuration");
    }
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
} catch (e) {
    console.error("FAILED TO INITIALIZE SUPABASE:", e);
    supabaseClient = null;
}

export const supabase = supabaseClient;
