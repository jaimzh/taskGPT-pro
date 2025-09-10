// frontend/src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// these will come from your .env file (we’ll set that up next)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// create a single supabase client for the whole app
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
