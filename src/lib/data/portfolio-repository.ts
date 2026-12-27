import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
} from "@/data/portfolio-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  Project,
  PublicSiteSettings,
  Service,
  SiteSetting,
  Skill,
} from "@/types/database";

export async function getPublishedProjects(): Promise<{
  projects: Project[];
  source: "supabase" | "local";
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { projects: DEFAULT_PROJECTS, source: "local" };
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { projects: DEFAULT_PROJECTS, source: "local" };
    }

    const merged = (data as Project[]).map((proj) => {
      if (proj.live_url) return proj;
      const localMatch = DEFAULT_PROJECTS.find((d) => d.slug === proj.slug);
      return localMatch?.live_url
        ? { ...proj, live_url: localMatch.live_url }
        : proj;
    });

    return { projects: merged, source: "supabase" };
  } catch {
    return { projects: DEFAULT_PROJECTS, source: "local" };
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const { projects } = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getVisibleSkills(): Promise<{
  skills: Skill[];
  source: "supabase" | "local";
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { skills: DEFAULT_SKILLS, source: "local" };
  }

  try {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("visible", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { skills: DEFAULT_SKILLS, source: "local" };
    }

    return { skills: data as Skill[], source: "supabase" };
  } catch {
    return { skills: DEFAULT_SKILLS, source: "local" };
  }
}

export async function getVisibleServices(): Promise<{
  services: Service[];
  source: "supabase" | "local";
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { services: DEFAULT_SERVICES, source: "local" };
  }

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("visible", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return { services: DEFAULT_SERVICES, source: "local" };
    }

    return { services: data as Service[], source: "supabase" };
  } catch {
    return { services: DEFAULT_SERVICES, source: "local" };
  }
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error || !data || data.length === 0) {
      return DEFAULT_SITE_SETTINGS;
    }

    const map = new Map<string, string>();
    (data as SiteSetting[]).forEach((row) => {
      map.set(row.setting_key, row.setting_value);
    });

    const rawLinkedin = (map.get("linkedin_url") ?? "").trim();
    const rawPhone = (map.get("phone") ?? "").trim();

    const linkedinUrl = rawLinkedin || DEFAULT_SITE_SETTINGS.linkedin_url;
    const phone = rawPhone || DEFAULT_SITE_SETTINGS.phone;

    const showLinkedin = rawLinkedin
      ? map.get("show_linkedin") === "true"
      : DEFAULT_SITE_SETTINGS.show_linkedin && linkedinUrl.length > 0;

    const showPhone = rawPhone
      ? map.get("show_phone") === "true"
      : DEFAULT_SITE_SETTINGS.show_phone && phone.length > 0;

    return {
      site_title: map.get("site_title") || DEFAULT_SITE_SETTINGS.site_title,
      meta_description:
        map.get("meta_description") || DEFAULT_SITE_SETTINGS.meta_description,
      hero_greeting:
        map.get("hero_greeting") || DEFAULT_SITE_SETTINGS.hero_greeting,
      hero_headline:
        map.get("hero_headline") || DEFAULT_SITE_SETTINGS.hero_headline,
      hero_description:
        map.get("hero_description") || DEFAULT_SITE_SETTINGS.hero_description,
      availability_status:
        map.get("availability_status") ||
        DEFAULT_SITE_SETTINGS.availability_status,
      linkedin_url: linkedinUrl,
      github_url: map.get("github_url") ?? "",
      phone,
      show_linkedin: showLinkedin,
      show_phone: showPhone,
      biography: map.get("biography") || DEFAULT_SITE_SETTINGS.biography,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}
