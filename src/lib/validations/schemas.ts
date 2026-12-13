import { z } from "zod";

export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

export const inquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  project_type: z
    .string()
    .trim()
    .max(80)
    .optional()
    .nullable(),
  budget_range: z
    .string()
    .trim()
    .max(80)
    .optional()
    .nullable(),
  message: z
    .string()
    .trim()
    .min(15, "Please share a bit more detail about your project (at least 15 characters).")
    .max(3000, "Message must be 3000 characters or fewer."),
  additional_info: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .nullable(),
  // Honeypot field for spam protection (must stay empty)
  website: z.string().max(0, "Spam detected.").optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || /^https?:\/\/.+/i.test(val),
    "URL must start with http:// or https://"
  )
  .optional()
  .nullable();

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required.")
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens."),
  short_description: z.string().trim().min(10, "Short description is required.").max(300),
  full_description: z.string().trim().min(10, "Full description is required.").max(5000),
  category: z.string().trim().min(2, "Category is required.").max(60),
  thumbnail: z.string().trim().min(1, "Thumbnail path or URL is required."),
  gallery: z.array(z.string().trim()).default([]),
  technologies: z.array(z.string().trim()).min(1, "Add at least one technology."),
  live_url: optionalUrl,
  github_url: optionalUrl,
  project_type: z.enum(["Concept Project", "Personal Project", "Client Project"]),
  featured: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
  published: z.boolean().default(true),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required.").max(80),
  category: z.string().trim().min(2, "Category is required.").max(80),
  icon: z.string().trim().min(1).max(60).default("code"),
  description: z.string().trim().max(300).default(""),
  website_url: optionalUrl,
  display_order: z.number().int().min(0).default(0),
  visible: z.boolean().default(true),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Service title is required.").max(100),
  description: z.string().trim().min(10, "Description is required.").max(500),
  icon: z.string().trim().min(1).max(60).default("globe"),
  benefits: z.array(z.string().trim()).default([]),
  features: z.array(z.string().trim()).default([]),
  related_project_slugs: z.array(z.string().trim()).default([]),
  display_order: z.number().int().min(0).default(0),
  visible: z.boolean().default(true),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(["new", "read", "completed"]),
});

export const siteSettingsSchema = z.object({
  site_title: z.string().trim().min(2).max(160),
  meta_description: z.string().trim().min(10).max(320),
  hero_greeting: z.string().trim().min(2).max(100),
  hero_headline: z.string().trim().min(5).max(200),
  hero_description: z.string().trim().min(10).max(500),
  availability_status: z.string().trim().max(120),
  linkedin_url: optionalUrl,
  github_url: optionalUrl,
  phone: z.string().trim().max(40).optional().nullable(),
  show_linkedin: z.boolean(),
  show_phone: z.boolean(),
  biography: z.string().trim().min(20).max(3000),
});
