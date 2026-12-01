import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Values come from .env.local on your computer, and from Vercel's
// Environment Variables once the app is deployed. Never commit real keys.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(url && key && !key.startsWith("paste-"));

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(url!, key!)
  : null;

export type Split = {
  id: string;
  created_at: string;
  bill_total: number;
  tip_percent: number;
  people: number;
  tip_amount: number;
  total_with_tip: number;
  per_person: number;
};
