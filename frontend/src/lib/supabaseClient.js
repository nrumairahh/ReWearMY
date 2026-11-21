import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** False until VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in .env */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

/** Supabase client, or null when env vars are missing (so the UI can still run). */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
