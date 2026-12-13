import { createBrowserClient } from "@supabase/ssr";
import { getNormalizedSupabaseOrigin } from "./url";

export function createSupabaseBrowserClient() {
  const url = getNormalizedSupabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    throw new Error(
      "Supabase public environment variables are not configured."
    );
  }

  return createBrowserClient(url, anonKey);
}
