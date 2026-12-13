export function getNormalizedSupabaseOrigin(rawUrl?: string): string | null {
  if (!rawUrl) return null;

  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    if (
      parsed.hostname === "supabase.com" ||
      parsed.pathname.startsWith("/dashboard")
    ) {
      return null;
    }

    return parsed.origin;
  } catch {
    return null;
  }
}
