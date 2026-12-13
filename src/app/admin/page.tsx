import Link from "next/link";
import { Download, ShieldCheck, ShieldX, Users, Calendar, Clock } from "lucide-react";
import {
  createSupabaseServiceClient,
  getVerifiedAdminUser,
  RegistrationRow,
} from "@/lib/supabase/admin";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminSignOutButton } from "@/components/AdminSignOutButton";

export const dynamic = "force-dynamic";

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(new Date(isoString));
}

export default async function AdminPage() {
  const auth = await getVerifiedAdminUser();

  if (auth.status === "unconfigured") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#05070B] px-6 py-16">
        <div className="glass-panel w-full max-w-lg rounded-3xl p-8">
          <p className="font-mono-tech text-xs tracking-[0.2em] text-sky-400 uppercase">
            KSHANIKA // ADMIN CONSOLE
          </p>
          <h1 className="font-display mt-3 text-2xl font-semibold text-white">
            Supabase Not Configured
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Configure <code className="text-sky-300">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code className="text-sky-300">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,{" "}
            <code className="text-sky-300">SUPABASE_SERVICE_ROLE_KEY</code>, and{" "}
            <code className="text-sky-300">ADMIN_EMAIL</code> in your environment
            to enable private waitlist analytics and authentication.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-xs tracking-[0.16em] text-sky-400 uppercase hover:text-sky-300"
          >
            &larr; Return to KSHANIKA
          </Link>
        </div>
      </main>
    );
  }

  if (auth.status === "unauthenticated") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#05070B] px-6 py-16">
        <div className="glass-panel w-full max-w-md rounded-3xl p-8">
          <p className="font-mono-tech text-xs tracking-[0.2em] text-sky-400 uppercase">
            KSHANIKA // RESTRICTED ACCESS
          </p>
          <h1 className="font-display mt-3 text-2xl font-semibold text-white">
            Administrator Sign In
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in with your authorized Supabase administrator account to view
            waitlist registrations.
          </p>
          <AdminLoginForm />
          <Link
            href="/"
            className="mt-6 inline-block text-xs tracking-[0.16em] text-slate-500 uppercase hover:text-slate-300"
          >
            &larr; Back to landing page
          </Link>
        </div>
      </main>
    );
  }

  if (auth.status === "forbidden") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#05070B] px-6 py-16">
        <div className="glass-panel w-full max-w-md rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/10 text-rose-400">
            <ShieldX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-display mt-5 text-2xl font-semibold text-white">
            Access Denied
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Signed in as <span className="text-slate-200">{auth.user?.email}</span>,
            which is not authorized for the KSHANIKA administrator dashboard.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <AdminSignOutButton />
          </div>
        </div>
      </main>
    );
  }

  const serviceClient = createSupabaseServiceClient();
  if (!serviceClient) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#05070B] px-6 py-16">
        <div className="glass-panel w-full max-w-lg rounded-3xl p-8">
          <h1 className="font-display text-2xl font-semibold text-white">
            Service Role Key Missing
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Set <code className="text-sky-300">SUPABASE_SERVICE_ROLE_KEY</code> on
            the server to query waitlist statistics.
          </p>
        </div>
      </main>
    );
  }

  const now = new Date();
  const startOfTodayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  ).toISOString();
  const sevenDaysAgoUtc = new Date(
    now.getTime() - 7 * 24 * 60 * 60 * 1000
  ).toISOString();

  const [totalResult, todayResult, last7DaysResult, recentResult] =
    await Promise.all([
      serviceClient
        .from("registrations")
        .select("*", { count: "exact", head: true }),
      serviceClient
        .from("registrations")
        .select("*", { count: "exact", head: true })
        .gte("created_at", startOfTodayUtc),
      serviceClient
        .from("registrations")
        .select("*", { count: "exact", head: true })
        .gte("created_at", sevenDaysAgoUtc),
      serviceClient
        .from("registrations")
        .select("id, full_name, email, created_at")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);

  const queryError =
    totalResult.error ||
    todayResult.error ||
    last7DaysResult.error ||
    recentResult.error;

  const totalCount = totalResult.count ?? 0;
  const todayCount = todayResult.count ?? 0;
  const last7DaysCount = last7DaysResult.count ?? 0;
  const recentRows = (recentResult.data ?? []) as RegistrationRow[];

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      <header className="border-b border-white/[0.06] bg-[#05070B]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-display text-sm font-semibold tracking-[0.26em] text-white"
            >
              KSHANIKA
            </Link>
            <span className="font-mono-tech rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-sky-300 uppercase">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-xs text-slate-400 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              {auth.user?.email}
            </span>
            <AdminSignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-sky-400 uppercase">
              Waitlist Telemetry
            </p>
            <h1 className="font-display mt-2 text-3xl font-semibold text-white">
              Early-Access Registrations
            </h1>
          </div>

          <a
            href="/api/admin/export"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-slate-950 uppercase transition hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </a>
        </div>

        {queryError && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200"
          >
            Database query error: {queryError.message}. Verify that the{" "}
            <code>registrations</code> table migration has been applied.
          </div>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium tracking-[0.16em] uppercase">
                Total Registered
              </span>
              <Users className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </div>
            <p className="font-display mt-4 text-4xl font-semibold text-white">
              {totalCount}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium tracking-[0.16em] uppercase">
                Registrations Today (UTC)
              </span>
              <Clock className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </div>
            <p className="font-display mt-4 text-4xl font-semibold text-white">
              {todayCount}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium tracking-[0.16em] uppercase">
                Last 7 Days
              </span>
              <Calendar className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </div>
            <p className="font-display mt-4 text-4xl font-semibold text-white">
              {last7DaysCount}
            </p>
          </div>
        </div>

        <section className="glass-panel mt-10 overflow-hidden rounded-3xl">
          <div className="border-b border-white/[0.06] px-6 py-5">
            <h2 className="font-display text-lg font-semibold text-white">
              Recent Registrations
            </h2>
          </div>

          {recentRows.length === 0 ? (
            <div className="px-6 py-14 text-center text-sm text-slate-400">
              No waitlist registrations recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.06] bg-white/[0.02] text-xs tracking-[0.14em] text-slate-400 uppercase">
                  <tr>
                    <th className="px-6 py-4 font-medium">Full Name</th>
                    <th className="px-6 py-4 font-medium">Email</th>
                    <th className="px-6 py-4 font-medium">Registration Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {recentRows.map((row) => (
                    <tr key={row.id} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-white">
                        {row.full_name}
                      </td>
                      <td className="font-mono-tech px-6 py-4 text-xs text-sky-200">
                        {row.email}
                      </td>
                      <td className="px-6 py-4 text-slate-400">
                        {formatDate(row.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
