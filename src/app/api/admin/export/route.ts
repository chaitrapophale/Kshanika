import { NextResponse } from "next/server";
import {
  createSupabaseServiceClient,
  getVerifiedAdminUser,
  RegistrationRow,
} from "@/lib/supabase/admin";

function escapeCsvCell(value: string): string {
  const safeValue = /^[=+\-@]/.test(value) ? `'${value}` : value;
  const escaped = safeValue.replace(/"/g, '""');
  return `"${escaped}"`;
}

export async function GET() {
  const auth = await getVerifiedAdminUser();

  if (auth.status === "unconfigured") {
    return NextResponse.json(
      { error: "Supabase authentication is not configured." },
      { status: 503 }
    );
  }

  if (auth.status === "unauthenticated") {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (auth.status === "forbidden") {
    return NextResponse.json(
      { error: "You are not authorized to export waitlist records." },
      { status: 403 }
    );
  }

  const serviceClient = createSupabaseServiceClient();
  if (!serviceClient) {
    return NextResponse.json(
      { error: "Supabase service credentials are not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await serviceClient
    .from("registrations")
    .select("id, full_name, email, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Admin CSV export error:", error.code, error.message);
    return NextResponse.json(
      { error: "Failed to export registrations." },
      { status: 500 }
    );
  }

  const rows = (data ?? []) as RegistrationRow[];
  const header = ["id", "full_name", "email", "created_at"].join(",");
  const lines = rows.map((row) =>
    [
      escapeCsvCell(row.id),
      escapeCsvCell(row.full_name),
      escapeCsvCell(row.email),
      escapeCsvCell(row.created_at),
    ].join(",")
  );

  const csvContent = [header, ...lines].join("\r\n");
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kshanika-waitlist-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
