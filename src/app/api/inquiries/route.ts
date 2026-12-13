import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/utilities/rate-limit";
import { inquirySchema, sanitizeText } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
    const rate = checkRateLimit(`inquiry:${ip}`, 5, 15 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many submissions. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Please check your form inputs.";
      return NextResponse.json(
        {
          ok: false,
          error: firstError,
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot triggered -> silently reject as spam
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          code: "BACKEND_NOT_CONFIGURED",
          error:
            "The inquiry database is not connected yet. Configure Supabase environment variables (.env.local) to store contact submissions.",
        },
        { status: 503 }
      );
    }

    const payload = {
      sender_name: sanitizeText(data.sender_name),
      sender_email: sanitizeText(data.sender_email).toLowerCase(),
      subject: sanitizeText(data.subject),
      project_type: data.project_type ? sanitizeText(data.project_type) : null,
      budget_range: data.budget_range ? sanitizeText(data.budget_range) : null,
      message: sanitizeText(data.message),
      additional_info: data.additional_info
        ? sanitizeText(data.additional_info)
        : null,
      status: "new" as const,
    };

    const adminClient = createSupabaseAdminClient();
    const client = adminClient ?? (await createSupabaseServerClient());

    if (!client) {
      return NextResponse.json(
        {
          ok: false,
          code: "BACKEND_NOT_CONFIGURED",
          error: "Supabase client could not be initialized.",
        },
        { status: 503 }
      );
    }

    const { error } = await client.from("inquiries").insert(payload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to save your inquiry right now. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your inquiry has been received.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
