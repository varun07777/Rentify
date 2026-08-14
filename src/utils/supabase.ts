import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const fallbackSupabaseUrl = 'https://jdvtjtxykvmkmuzzusgh.supabase.co';
const fallbackSupabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkdnRqdHh5a3Zta211enp1c2doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0MzUwNDEsImV4cCI6MjA5MjAxMTA0MX0.1_XML38QKhKqft0y2V2yS56AwydSLNOfoecVMJ818Ds';
export const SUPABASE_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL || fallbackSupabaseUrl).trim();
export const SUPABASE_ANON_KEY = (process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || fallbackSupabaseAnonKey).trim();
export const SUPABASE_CONFIG_SOURCE = process.env.EXPO_PUBLIC_SUPABASE_URL ? 'env' : 'fallback';
export const SUPABASE_HOST = (() => {
  try {
    return new URL(SUPABASE_URL).host;
  } catch (_error) {
    return 'invalid-url';
  }
})();
export const AUTH_REDIRECT_URL = 'rentify://auth/callback';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
