export type ProjectType = "Concept Project" | "Personal Project" | "Client Project";

export type ProjectCategory =
  | "E-commerce"
  | "Business Websites"
  | "SaaS"
  | "Landing Pages"
  | "Web Applications";

export type SkillCategory =
  | "Frontend Development"
  | "Backend Development"
  | "Database & Backend Platforms"
  | "E-commerce & CMS"
  | "UI/UX & Design"
  | "Development Workflow"
  | "Version Control"
  | "Deployment & Hosting"
  | "AI Development Tools";

export type InquiryStatus = "new" | "read" | "completed";

export interface Profile {
  id: string;
  full_name: string;
  professional_title: string;
  headline: string;
  biography: string;
  profile_image: string | null;
  location: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  phone: string | null;
  show_linkedin: boolean;
  show_phone: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectCaseStudy {
  overview: string;
  objectives: string[];
  problem_statement: string;
  solution: string;
  features: string[];
  design_decisions: string[];
  development_process: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: ProjectCategory | string;
  thumbnail: string;
  gallery: string[];
  technologies: string[];
  live_url: string | null;
  github_url: string | null;
  project_type: ProjectType;
  featured: boolean;
  display_order: number;
  published: boolean;
  case_study?: ProjectCaseStudy;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory | string;
  icon: string;
  description: string;
  website_url?: string | null;
  display_order: number;
  visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
  features: string[];
  related_project_slugs?: string[];
  display_order: number;
  visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Inquiry {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  project_type?: string | null;
  budget_range?: string | null;
  message: string;
  additional_info?: string | null;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  setting_key: string;
  setting_value: string;
  updated_at: string;
}

export interface PublicSiteSettings {
  site_title: string;
  meta_description: string;
  hero_greeting: string;
  hero_headline: string;
  hero_description: string;
  availability_status: string;
  linkedin_url: string;
  github_url: string;
  phone: string;
  show_linkedin: boolean;
  show_phone: boolean;
  biography: string;
}

export interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalSkills: number;
  totalServices: number;
  totalInquiries: number;
  newInquiries: number;
}
