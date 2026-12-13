import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireAdminApi } from "@/lib/supabase/auth-guard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { serviceSchema } from "@/lib/validations/schemas";

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const client =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());
  if (!client) {
    return NextResponse.json({ ok: false, error: "Client unavailable." }, { status: 503 });
  }

  const { data, error } = await client
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, data });
}

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const client =
      createSupabaseAdminClient() ?? (await createSupabaseServerClient());
    if (!client) {
      return NextResponse.json({ ok: false, error: "Client unavailable." }, { status: 503 });
    }

    const { data, error } = await client
      .from("services")
      .insert(parsed.data)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, data }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }
}
