import { createClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "./server";
import { normalizeEmail } from "../validation";
import { getNormalizedSupabaseOrigin } from "./url";

export interface RegistrationRow {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
}

export function hasSupabaseServiceConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function hasSupabasePublicConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function createSupabaseServiceClient() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!rawUrl || !serviceRoleKey) {
    return null;
  }

  const origin = getNormalizedSupabaseOrigin(rawUrl);
  if (!origin) {
    console.error(
      "Supabase configuration error: NEXT_PUBLIC_SUPABASE_URL must be your Project API URL (https://<project-ref>.supabase.co)."
    );
    return null;
  }

  return createClient(origin, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function isAuthorizedAdminEmail(email?: string | null): boolean {
  const configuredAdmin = process.env.ADMIN_EMAIL;
  if (!configuredAdmin || !email) {
    return false;
  }

  return normalizeEmail(email) === normalizeEmail(configuredAdmin);
}

export async function getVerifiedAdminUser() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: "unconfigured" as const, user: null };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { status: "unauthenticated" as const, user: null };
  }

  if (!isAuthorizedAdminEmail(user.email)) {
    return { status: "forbidden" as const, user };
  }

  return { status: "authorized" as const, user };
}
