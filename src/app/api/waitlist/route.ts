import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import { getNormalizedSupabaseOrigin } from "@/lib/supabase/url";
import { validateWaitlistInput } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: { fullName?: unknown; email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateWaitlistInput({
    fullName: body.fullName,
    email: body.email,
  });

  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Waitlist database is not configured properly. Check your Supabase Project API URL and server credentials.",
      },
      { status: 503 }
    );
  }

  const { fullName, email } = validation.data;

  const { data, error } = await supabase
    .from("registrations")
    .insert({
      full_name: fullName,
      email,
    })
    .select("id, full_name, email, created_at")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        {
          error:
            "This email address is already reserved on the KSHANIKA early-access waitlist.",
        },
        { status: 409 }
      );
    }

    const safeMessage =
      typeof error.message === "string" && error.message.startsWith("<!DOCTYPE")
        ? "Received HTML instead of JSON from Supabase (check NEXT_PUBLIC_SUPABASE_URL)."
        : error.message || "Unknown Supabase error";

    const origin = getNormalizedSupabaseOrigin(
      process.env.NEXT_PUBLIC_SUPABASE_URL
    );
    const requestUrl = origin ? `${origin}/rest/v1/registrations` : null;

    console.error("Waitlist registration error:", {
      code: error.code ?? null,
      message: safeMessage,
      details: error.details ?? null,
      hint: error.hint ?? null,
      requestUrl,
    });

    return NextResponse.json(
      { error: "Unable to complete registration right now. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message:
        "Your place in time has been reserved. We will notify you ahead of the KSHANIKA reveal.",
      registration: {
        id: data.id,
        fullName: data.full_name,
        email: data.email,
        createdAt: data.created_at,
      },
    },
    { status: 201 }
  );
}
