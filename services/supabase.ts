import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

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
