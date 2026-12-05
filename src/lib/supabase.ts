import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

let browser: SupabaseClient | null = null;
/** Browser client (session persisted in localStorage). Used by the dashboard and the contact form. */
export function supabaseBrowser(): SupabaseClient {
  if (!browser) browser = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  return browser;
}

/** Stateless client for server-side reads (RLS: public can only read content). */
export function supabaseServer(accessToken?: string): SupabaseClient {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: accessToken ? { headers: { Authorization: `Bearer ${accessToken}` } } : undefined,
  });
}
