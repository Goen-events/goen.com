import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client using the publishable key.
 *
 * `public.signups` has RLS enabled with no policies, so this key can neither
 * read nor write the table directly. It can only call two SECURITY DEFINER
 * functions: `join_waitlist(name, email)` to save a signup, and
 * `waitlist_ping()` for the keepalive cron. Email addresses stay unreadable
 * with this key, even if it ends up in a browser.
 */
export function supabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be set. See the Environment section of README.md.",
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
