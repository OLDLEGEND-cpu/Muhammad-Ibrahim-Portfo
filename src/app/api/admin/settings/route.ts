import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireAdminApi } from "@/lib/supabase/auth-guard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { siteSettingsSchema } from "@/lib/validations/schemas";

export async function PUT(request: Request) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid settings." },
        { status: 400 }
      );
    }

    const client =
      createSupabaseAdminClient() ?? (await createSupabaseServerClient());
    if (!client) {
      return NextResponse.json({ ok: false, error: "Client unavailable." }, { status: 503 });
    }

    const d = parsed.data;
    const entries = [
      { setting_key: "site_title", setting_value: d.site_title },
      { setting_key: "meta_description", setting_value: d.meta_description },
      { setting_key: "hero_greeting", setting_value: d.hero_greeting },
      { setting_key: "hero_headline", setting_value: d.hero_headline },
      { setting_key: "hero_description", setting_value: d.hero_description },
      { setting_key: "availability_status", setting_value: d.availability_status },
      { setting_key: "linkedin_url", setting_value: d.linkedin_url ?? "" },
      { setting_key: "github_url", setting_value: d.github_url ?? "" },
      { setting_key: "phone", setting_value: d.phone ?? "" },
      {
        setting_key: "show_linkedin",
        setting_value: String(Boolean(d.show_linkedin && d.linkedin_url)),
      },
      {
        setting_key: "show_phone",
        setting_value: String(Boolean(d.show_phone && d.phone)),
      },
      { setting_key: "biography", setting_value: d.biography },
    ];

    const { error } = await client
      .from("site_settings")
      .upsert(entries, { onConflict: "setting_key" });

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }
}
