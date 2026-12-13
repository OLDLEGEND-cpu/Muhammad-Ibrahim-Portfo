import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getPublicSiteSettings } from "@/lib/data/portfolio-repository";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth-guard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Inquiry, Project, Service, Skill } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    redirect("/admin/login");
  }

  const client =
    createSupabaseAdminClient() ?? (await createSupabaseServerClient());

  if (!client) {
    redirect("/admin/login");
  }

  const [projectsRes, skillsRes, servicesRes, inquiriesRes, settings] =
    await Promise.all([
      client.from("projects").select("*").order("display_order", { ascending: true }),
      client.from("skills").select("*").order("display_order", { ascending: true }),
      client.from("services").select("*").order("display_order", { ascending: true }),
      client.from("inquiries").select("*").order("created_at", { ascending: false }),
      getPublicSiteSettings(),
    ]);

  return (
    <AdminDashboardClient
      adminEmail={adminUser.email ?? "Administrator"}
      initialProjects={(projectsRes.data ?? []) as Project[]}
      initialSkills={(skillsRes.data ?? []) as Skill[]}
      initialServices={(servicesRes.data ?? []) as Service[]}
      initialInquiries={(inquiriesRes.data ?? []) as Inquiry[]}
      initialSettings={settings}
    />
  );
}
