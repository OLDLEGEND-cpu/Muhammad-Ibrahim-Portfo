"use client";

import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !data.user) {
        setError(authError?.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      const role =
        (data.user.app_metadata?.role as string | undefined) ??
        (data.user.user_metadata?.role as string | undefined);

      if (role !== "admin") {
        await supabase.auth.signOut();
        setError("This account does not have administrator permissions.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F5F6] px-4 py-12 text-[#1F2421]">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/branding/mi-logo.svg"
              alt="MI Logo"
              className="h-10 w-10 rounded-xl"
            />
            <div>
              <h1 className="text-lg font-semibold text-slate-900">
                Admin Console
              </h1>
              <p className="text-xs text-slate-500">
                Muhammad Ibrahim Portfolio
              </p>
            </div>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <Lock className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        {!configured && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <p className="font-semibold">Supabase Not Configured</p>
            <p className="mt-1">
              To enable admin authentication and database management, configure{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                NEXT_PUBLIC_SUPABASE_URL
              </code>
              ,{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>
              , and{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                SUPABASE_SERVICE_ROLE_KEY
              </code>{" "}
              in <code className="rounded bg-amber-100 px-1 py-0.5">.env.local</code>,
              apply the SQL migrations, and provision an admin user with{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5">
                role: &quot;admin&quot;
              </code>{" "}
              in app_metadata.
            </p>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourdomain.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#465441] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold tracking-wider text-slate-700 uppercase"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#465441] focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !configured}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#343B2F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#465441] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Signing In...
              </>
            ) : (
              "Sign In to Dashboard"
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
