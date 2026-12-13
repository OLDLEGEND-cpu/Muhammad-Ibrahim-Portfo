import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "./config";
import { createSupabaseServerClient } from "./server";

export async function getAuthenticatedAdmin() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const role =
    (user.app_metadata?.role as string | undefined) ??
    (user.user_metadata?.role as string | undefined);

  if (role !== "admin") {
    return null;
  }

  return user;
}

export async function requireAdminApi() {
  if (!isSupabaseConfigured()) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        {
          ok: false,
          error: "Supabase is not configured. Add environment variables first.",
        },
        { status: 503 }
      ),
    };
  }

  const user = await getAuthenticatedAdmin();
  if (!user) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { ok: false, error: "Unauthorized. Administrator access required." },
        { status: 401 }
      ),
    };
  }

  return { user, errorResponse: null };
}
