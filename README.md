# Muhammad Ibrahim — Personal Developer Portfolio

A modern, editorial personal portfolio and content-managed web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase (PostgreSQL)**.

---

## Overview

- **Public Portfolio Website:**
  - **Home (`/`):** Warm editorial hero with original developer illustration, introduction, featured concept/personal projects, services preview, skills preview, and contact CTA.
  - **Work (`/work` & `/work/[slug]`):** Filterable and searchable project exhibition with dedicated case-study pages. All demonstration entries are clearly labeled as **Concept Project** or **Personal Project**.
  - **Skills (`/skills`):** Interactive technology showcase organized by category (Frontend, Backend, Databases, E-commerce, UI/UX, Development Workflow, Version Control including Git & GitHub, Deployment, and AI Tools), without fabricated proficiency percentages.
  - **About (`/about`):** Personal introduction, development philosophy, and focus areas.
  - **Services (`/services`):** Structured service offerings with benefits and direct inquiry links.
  - **Contact (`/contact`):** Validated project inquiry form with honeypot spam protection and server-side rate limiting.
- **Protected Admin Dashboard (`/admin` & `/admin/login`):**
  - Authenticated via Supabase Auth (no public registration).
  - Manage Projects, Skills, Services, Inquiries (`new` / `read` / `completed`), and Approved Site Settings.
  - LinkedIn and phone fields remain unpublished until real details are provided and explicitly enabled.

---

## What Works Without External Credentials vs. With Supabase

- **Without Supabase credentials:**
  - The complete public website (`/`, `/work`, `/work/[slug]`, `/skills`, `/about`, `/services`, `/contact`) runs cleanly using clearly labeled local sample data (`src/data/portfolio-data.ts`).
  - Contact form validation runs on both client and server; `/api/inquiries` returns an honest `503` notice explaining that Supabase is not connected yet.
  - `/admin` redirects to `/admin/login`, which displays setup instructions.
- **With Supabase configured:**
  - Public pages read live data from PostgreSQL (`projects`, `skills`, `services`, `site_settings`).
  - Contact form submissions are stored securely in the `inquiries` table.
  - Authorized administrators can sign in at `/admin/login` and manage all portfolio content.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide Icons
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Validation:** Zod
- **Backend & Database:** Next.js API Routes + Supabase PostgreSQL + Row Level Security (RLS)

---

## Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase project values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security Note:** Never commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.

---

## Supabase Database & Admin Setup

1. Create a new project in [Supabase](https://supabase.com/).
2. Run the schema migration in `supabase/migrations/001_initial_schema.sql` using the Supabase SQL Editor.
3. Optionally run `supabase/seed.sql` to populate initial projects, skills, services, and settings.
4. Create an administrator user in **Supabase Auth -> Users**, and set their `app_metadata` to:
   ```json
   {
     "role": "admin"
   }
   ```
   (Public registration is intentionally disabled.)

---

## Deployment (Vercel)

1. Push the repository to GitHub (ensure `.env.local` is ignored).
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`) in Vercel Project Settings.
4. Deploy.
