"use client";

import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PROJECT_CATEGORIES, SKILL_CATEGORIES } from "@/data/portfolio-data";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utilities/cn";
import type {
  Inquiry,
  InquiryStatus,
  Project,
  ProjectType,
  PublicSiteSettings,
  Service,
  Skill,
} from "@/types/database";

type AdminTab =
  | "overview"
  | "projects"
  | "skills"
  | "services"
  | "inquiries"
  | "settings";

export function AdminDashboardClient({
  adminEmail,
  initialProjects,
  initialSkills,
  initialServices,
  initialInquiries,
  initialSettings,
}: {
  adminEmail: string;
  initialProjects: Project[];
  initialSkills: Skill[];
  initialServices: Service[];
  initialInquiries: Inquiry[];
  initialSettings: PublicSiteSettings;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [settings, setSettings] = useState<PublicSiteSettings>(initialSettings);

  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Search & filter states
  const [projectSearch, setProjectSearch] = useState("");
  const [skillSearch, setSkillSearch] = useState("");
  const [inquiryFilter, setInquiryFilter] = useState<"all" | InquiryStatus>("all");
  const [inquirySearch, setInquirySearch] = useState("");

  // Modal states
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);

  function notify(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  }

  const newInquiriesCount = useMemo(
    () => inquiries.filter((i) => i.status === "new").length,
    [inquiries]
  );

  const publishedProjectsCount = useMemo(
    () => projects.filter((p) => p.published).length,
    [projects]
  );

  // --- Project CRUD ---
  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProject) return;
    setSaving(true);

    try {
      const isEdit = Boolean(editingProject.id);
      const url = isEdit
        ? `/api/admin/projects/${editingProject.id}`
        : "/api/admin/projects";
      const method = isEdit ? "PATCH" : "POST";

      const payload = {
        title: editingProject.title ?? "",
        slug: editingProject.slug ?? "",
        short_description: editingProject.short_description ?? "",
        full_description: editingProject.full_description ?? "",
        category: editingProject.category ?? "Web Applications",
        thumbnail: editingProject.thumbnail ?? "/images/projects/atelier-nord.jpg",
        gallery: editingProject.gallery ?? [],
        technologies:
          typeof editingProject.technologies === "string"
            ? (editingProject.technologies as string)
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            : editingProject.technologies ?? [],
        live_url: editingProject.live_url || null,
        github_url: editingProject.github_url || null,
        project_type: editingProject.project_type ?? "Concept Project",
        featured: Boolean(editingProject.featured),
        display_order: Number(editingProject.display_order ?? 0),
        published: editingProject.published ?? true,
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        notify("error", json.error || "Failed to save project.");
        setSaving(false);
        return;
      }

      if (isEdit) {
        setProjects((prev) =>
          prev.map((p) => (p.id === json.data.id ? json.data : p))
        );
        notify("success", "Project updated.");
      } else {
        setProjects((prev) => [...prev, json.data]);
        notify("success", "Project created.");
      }
      setEditingProject(null);
    } catch {
      notify("error", "Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleProjectPublished(project: Project) {
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !project.published }),
    });
    const json = await res.json();
    if (res.ok && json.ok) {
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? json.data : p))
      );
      notify("success", `Project ${json.data.published ? "published" : "unpublished"}.`);
    }
  }

  async function deleteProject(id: string) {
    if (!window.confirm("Delete this project permanently?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("success", "Project deleted.");
    } else {
      notify("error", "Failed to delete project.");
    }
  }

  // --- Skill CRUD ---
  async function saveSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!editingSkill) return;
    setSaving(true);

    try {
      const isEdit = Boolean(editingSkill.id);
      const url = isEdit
        ? `/api/admin/skills/${editingSkill.id}`
        : "/api/admin/skills";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editingSkill.name ?? "",
          category: editingSkill.category ?? "Frontend Development",
          icon: editingSkill.icon ?? "code",
          description: editingSkill.description ?? "",
          website_url: editingSkill.website_url || null,
          display_order: Number(editingSkill.display_order ?? 0),
          visible: editingSkill.visible ?? true,
        }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        notify("error", json.error || "Failed to save skill.");
        setSaving(false);
        return;
      }

      if (isEdit) {
        setSkills((prev) =>
          prev.map((s) => (s.id === json.data.id ? json.data : s))
        );
        notify("success", "Skill updated.");
      } else {
        setSkills((prev) => [...prev, json.data]);
        notify("success", "Skill added.");
      }
      setEditingSkill(null);
    } catch {
      notify("error", "Network error while saving skill.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteSkill(id: string) {
    if (!window.confirm("Remove this skill?")) return;
    const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
      notify("success", "Skill removed.");
    }
  }

  // --- Service CRUD ---
  async function saveService(e: React.FormEvent) {
    e.preventDefault();
    if (!editingService) return;
    setSaving(true);

    try {
      const isEdit = Boolean(editingService.id);
      const url = isEdit
        ? `/api/admin/services/${editingService.id}`
        : "/api/admin/services";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingService.title ?? "",
          description: editingService.description ?? "",
          icon: editingService.icon ?? "globe",
          benefits: editingService.benefits ?? [],
          features: editingService.features ?? [],
          display_order: Number(editingService.display_order ?? 0),
          visible: editingService.visible ?? true,
        }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        notify("error", json.error || "Failed to save service.");
        setSaving(false);
        return;
      }

      if (isEdit) {
        setServices((prev) =>
          prev.map((s) => (s.id === json.data.id ? json.data : s))
        );
        notify("success", "Service updated.");
      } else {
        setServices((prev) => [...prev, json.data]);
        notify("success", "Service created.");
      }
      setEditingService(null);
    } catch {
      notify("error", "Network error while saving service.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteService(id: string) {
    if (!window.confirm("Delete this service?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("success", "Service deleted.");
    }
  }

  // --- Inquiry Management ---
  async function updateInquiryStatus(id: string, status: InquiryStatus) {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (res.ok && json.ok) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? json.data : inq))
      );
      notify("success", `Inquiry marked as ${status}.`);
    }
  }

  async function deleteInquiry(id: string) {
    if (!window.confirm("Delete this inquiry?")) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      notify("success", "Inquiry deleted.");
    }
  }

  // --- Settings Save ---
  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        notify("success", "Site settings saved.");
      } else {
        notify("error", json.error || "Failed to save settings.");
      }
    } catch {
      notify("error", "Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "services", label: "Services", icon: Briefcase },
    { id: "inquiries", label: "Inquiries", icon: Mail, badge: newInquiriesCount },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(projectSearch.toLowerCase())
  );
  const filteredSkills = skills.filter(
    (s) =>
      s.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
      s.category.toLowerCase().includes(skillSearch.toLowerCase())
  );
  const filteredInquiries = inquiries.filter((i) => {
    const matchesStatus = inquiryFilter === "all" || i.status === inquiryFilter;
    const q = inquirySearch.toLowerCase();
    const matchesQuery =
      q === "" ||
      i.sender_name.toLowerCase().includes(q) ||
      i.subject.toLowerCase().includes(q) ||
      i.sender_email.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="flex min-h-screen bg-[#F4F5F6] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <img
            src="/branding/mi-logo.svg"
            alt="MI Logo"
            className="h-9 w-9 rounded-lg"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">Portfolio Admin</p>
            <p className="truncate text-[11px] text-slate-500">{adminEmail}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#343B2F] text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      active
                        ? "bg-white/20 text-white"
                        : "bg-emerald-100 text-emerald-800"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-100 p-4">
          <Link
            href="/"
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            View Live Portfolio
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold capitalize text-slate-900">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-xs font-medium text-slate-600 hover:text-slate-900 sm:inline-flex sm:items-center sm:gap-1"
            >
              Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-200 bg-white p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium",
                    activeTab === item.id
                      ? "bg-[#343B2F] text-white"
                      : "bg-slate-50 text-slate-700"
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge ? <span>({item.badge})</span> : null}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className={cn(
              "fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
              toast.type === "success"
                ? "bg-[#343B2F] text-white"
                : "bg-red-700 text-white"
            )}
          >
            <CheckCircle2 className="h-4 w-4" />
            {toast.text}
          </div>
        )}

        <div className="flex-1 p-4 sm:p-8">
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { label: "Total Projects", value: projects.length },
                  { label: "Published Projects", value: publishedProjectsCount },
                  { label: "Total Skills", value: skills.length },
                  { label: "Total Inquiries", value: inquiries.length },
                  { label: "New Inquiries", value: newInquiriesCount },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Inquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inquiries")}
                    className="text-xs font-semibold text-[#465441] hover:underline"
                  >
                    View all
                  </button>
                </div>
                {inquiries.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-500">
                    No inquiries received yet.
                  </p>
                ) : (
                  <div className="mt-4 divide-y divide-slate-100">
                    {inquiries.slice(0, 5).map((inq) => (
                      <div
                        key={inq.id}
                        className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {inq.subject}
                          </p>
                          <p className="text-xs text-slate-500">
                            {inq.sender_name} ({inq.sender_email})
                          </p>
                        </div>
                        <span
                          className={cn(
                            "w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
                            inq.status === "new"
                              ? "bg-emerald-100 text-emerald-800"
                              : inq.status === "read"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-700"
                          )}
                        >
                          {inq.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === "projects" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Search projects..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm focus:border-[#465441] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProject({
                      title: "",
                      slug: "",
                      short_description: "",
                      full_description: "",
                      category: "Web Applications",
                      thumbnail: "/images/projects/atelier-nord.jpg",
                      technologies: ["Next.js", "TypeScript"],
                      project_type: "Concept Project",
                      featured: false,
                      display_order: projects.length + 1,
                      published: true,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#343B2F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#465441]"
                >
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                    <tr>
                      <th className="px-5 py-3.5">Project</th>
                      <th className="px-5 py-3.5">Type</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProjects.map((project) => (
                      <tr key={project.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-4 font-medium text-slate-900">
                          {project.title}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          {project.project_type}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">
                          {project.category}
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => toggleProjectPublished(project)}
                            className={cn(
                              "rounded-full px-2.5 py-1 text-xs font-semibold",
                              project.published
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-100 text-slate-600"
                            )}
                          >
                            {project.published ? "Published" : "Draft"}
                          </button>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingProject(project)}
                              className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProject(project.id)}
                              aria-label={`Delete ${project.title}`}
                              className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === "skills" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    placeholder="Search skills or categories..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm focus:border-[#465441] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingSkill({
                      name: "",
                      category: "Frontend Development",
                      icon: "code",
                      description: "",
                      website_url: "",
                      display_order: skills.length + 1,
                      visible: true,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#343B2F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#465441]"
                >
                  <Plus className="h-4 w-4" />
                  Add Skill
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-slate-900">
                          {skill.name}
                        </h3>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                            skill.visible
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {skill.visible ? "Visible" : "Hidden"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {skill.category}
                      </p>
                      <p className="mt-2 text-xs text-slate-600">
                        {skill.description}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setEditingSkill(skill)}
                        className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSkill(skill.id)}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === "services" && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      title: "",
                      description: "",
                      icon: "globe",
                      benefits: [],
                      features: [],
                      display_order: services.length + 1,
                      visible: true,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#343B2F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#465441]"
                >
                  <Plus className="h-4 w-4" />
                  Add Service
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-slate-900">
                          {service.title}
                        </h3>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                            service.visible
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-100 text-slate-600"
                          )}
                        >
                          {service.visible ? "Visible" : "Hidden"}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setEditingService(service)}
                        className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteService(service.id)}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === "inquiries" && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="Search by sender or subject..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm focus:border-[#465441] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["all", "new", "read", "completed"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInquiryFilter(st)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize",
                        inquiryFilter === st
                          ? "bg-[#343B2F] text-white"
                          : "border border-slate-200 bg-white text-slate-600"
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  No inquiries match the current filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-2xl border border-slate-200 bg-white p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-slate-900">
                              {inq.subject}
                            </h3>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
                                inq.status === "new"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : inq.status === "read"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-slate-100 text-slate-700"
                              )}
                            >
                              {inq.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            From <span className="font-medium text-slate-700">{inq.sender_name}</span> •{" "}
                            {inq.sender_email}
                            {inq.project_type ? ` • ${inq.project_type}` : ""}
                            {inq.budget_range ? ` • ${inq.budget_range}` : ""}
                          </p>
                          <p className="mt-3 whitespace-pre-line text-sm text-slate-700">
                            {inq.message}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          {(["new", "read", "completed"] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => updateInquiryStatus(inq.id, st)}
                              disabled={inq.status === st}
                              className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium capitalize text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                            >
                              Mark {st}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => deleteInquiry(inq.id)}
                            aria-label="Delete inquiry"
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "settings" && (
            <form
              onSubmit={saveSettings}
              className="max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Approved Website Settings
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  LinkedIn and phone remain hidden on the public site until values
                  are entered and explicitly enabled.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Site Title
                  </label>
                  <input
                    type="text"
                    value={settings.site_title}
                    onChange={(e) =>
                      setSettings({ ...settings, site_title: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={settings.meta_description}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        meta_description: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Hero Greeting
                  </label>
                  <input
                    type="text"
                    value={settings.hero_greeting}
                    onChange={(e) =>
                      setSettings({ ...settings, hero_greeting: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Availability Status
                  </label>
                  <input
                    type="text"
                    value={settings.availability_status}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        availability_status: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={settings.hero_headline}
                    onChange={(e) =>
                      setSettings({ ...settings, hero_headline: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Hero Description
                  </label>
                  <textarea
                    rows={2}
                    value={settings.hero_description}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        hero_description: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Biography
                  </label>
                  <textarea
                    rows={4}
                    value={settings.biography}
                    onChange={(e) =>
                      setSettings({ ...settings, biography: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={settings.github_url}
                    onChange={(e) =>
                      setSettings({ ...settings, github_url: e.target.value })
                    }
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={settings.linkedin_url}
                    onChange={(e) =>
                      setSettings({ ...settings, linkedin_url: e.target.value })
                    }
                    placeholder="https://linkedin.com/in/..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                  <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={settings.show_linkedin}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          show_linkedin: e.target.checked,
                        })
                      }
                    />
                    Publish LinkedIn link publicly
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                  <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={settings.show_phone}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          show_phone: e.target.checked,
                        })
                      }
                    />
                    Publish phone number publicly
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#343B2F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#465441] disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                {saving ? "Saving..." : "Save Settings"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* PROJECT MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-semibold">
                {editingProject.id ? "Edit Project" : "New Project"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveProject} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Title
                  </label>
                  <input
                    required
                    value={editingProject.title ?? ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Slug
                  </label>
                  <input
                    required
                    value={editingProject.slug ?? ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, slug: e.target.value })
                    }
                    placeholder="e.g. my-new-project"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Category
                  </label>
                  <select
                    value={editingProject.category ?? "Web Applications"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    {PROJECT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Project Type
                  </label>
                  <select
                    value={editingProject.project_type ?? "Concept Project"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        project_type: e.target.value as ProjectType,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="Concept Project">Concept Project</option>
                    <option value="Personal Project">Personal Project</option>
                    <option value="Client Project">Client Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Thumbnail URL / Path
                </label>
                <input
                  required
                  value={editingProject.thumbnail ?? ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      thumbnail: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingProject.short_description ?? ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      short_description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingProject.full_description ?? ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      full_description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Technologies (comma-separated)
                </label>
                <input
                  value={
                    Array.isArray(editingProject.technologies)
                      ? editingProject.technologies.join(", ")
                      : editingProject.technologies ?? ""
                  }
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      technologies: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProject.published)}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        published: e.target.checked,
                      })
                    }
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProject.featured)}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        featured: e.target.checked,
                      })
                    }
                  />
                  Featured on Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#343B2F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#465441]"
                >
                  {saving ? "Saving..." : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SKILL MODAL */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-semibold">
                {editingSkill.id ? "Edit Skill" : "New Skill"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveSkill} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Technology Name
                </label>
                <input
                  required
                  value={editingSkill.name ?? ""}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, name: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <select
                  value={editingSkill.category ?? "Frontend Development"}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, category: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {SKILL_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Icon Key (e.g. code, atom, layers, git-branch, github, database)
                </label>
                <input
                  value={editingSkill.icon ?? "code"}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, icon: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editingSkill.description ?? ""}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editingSkill.visible ?? true}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      visible: e.target.checked,
                    })
                  }
                />
                Visible on public Skills page
              </label>
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#343B2F] px-5 py-2 text-sm font-semibold text-white"
                >
                  {saving ? "Saving..." : "Save Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SERVICE MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-semibold">
                {editingService.id ? "Edit Service" : "New Service"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={saveService} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Service Title
                </label>
                <input
                  required
                  value={editingService.title ?? ""}
                  onChange={(e) =>
                    setEditingService({ ...editingService, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingService.description ?? ""}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editingService.visible ?? true}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      visible: e.target.checked,
                    })
                  }
                />
                Visible on public website
              </label>
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#343B2F] px-5 py-2 text-sm font-semibold text-white"
                >
                  {saving ? "Saving..." : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
