import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from './env';

const supabaseUrl = config.supabaseUrl || process.env.SUPABASE_URL || '';
const supabaseKey = config.supabaseServiceRoleKey || config.supabaseAnonKey || process.env.SUPABASE_ANON_KEY || '';

export const supabase: SupabaseClient | null = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;
