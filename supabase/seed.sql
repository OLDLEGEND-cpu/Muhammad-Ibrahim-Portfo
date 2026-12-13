-- ============================================================================
-- Muhammad Ibrahim Portfolio — Initial Seed Data
-- All demonstration projects are clearly labeled as Concept Project or Personal Project.
-- No fabricated client results, testimonials, or unapproved contact details.
-- ============================================================================

-- Profile
INSERT INTO public.profiles (
  full_name,
  professional_title,
  headline,
  biography,
  linkedin_url,
  phone,
  show_linkedin,
  show_phone
)
VALUES (
  'Muhammad Ibrahim',
  'Web Developer & Digital Experience Creator',
  'I build digital experiences that help businesses grow.',
  'I am a web developer focused on crafting clean, responsive, and thoughtfully engineered websites, e-commerce storefronts, and custom web applications. My approach blends warm editorial design with modern full-stack engineering so businesses can present their work clearly and convert visitors into genuine inquiries.',
  'https://www.linkedin.com/in/muhammad-ibrahim-046183456/',
  '03304341156',
  TRUE,
  TRUE
)
ON CONFLICT DO NOTHING;

-- Site Settings
INSERT INTO public.site_settings (setting_key, setting_value) VALUES
  ('site_title', 'Muhammad Ibrahim — Web Developer & Digital Experience Creator'),
  ('meta_description', 'Personal portfolio of Muhammad Ibrahim. Professional website development, e-commerce storefronts, business websites, and custom web applications.'),
  ('hero_greeting', 'Hello, I''m Muhammad Ibrahim'),
  ('hero_headline', 'I build digital experiences that help businesses grow.'),
  ('hero_description', 'Creative web developer building modern websites, digital experiences and interactive products.'),
  ('availability_status', 'Available for select projects & collaborations'),
  ('linkedin_url', 'https://www.linkedin.com/in/muhammad-ibrahim-046183456/'),
  ('github_url', ''),
  ('phone', '03304341156'),
  ('show_linkedin', 'true'),
  ('show_phone', 'true')
ON CONFLICT (setting_key) DO NOTHING;

-- Demonstration Projects (Clearly marked Concept Project / Personal Project)
INSERT INTO public.projects (
  title,
  slug,
  short_description,
  full_description,
  category,
  thumbnail,
  gallery,
  technologies,
  project_type,
  featured,
  display_order,
  published
) VALUES
(
  'Atelier Nord — Luxury Furniture Store',
  'atelier-nord-furniture',
  'An editorial e-commerce concept for handcrafted Scandinavian furniture with tactile product storytelling and streamlined checkout.',
  'Atelier Nord is a concept e-commerce storefront designed to elevate high-craft furniture through calm editorial pacing, generous whitespace, and intuitive variant selection.',
  'E-commerce',
  '/images/projects/atelier-nord.jpg',
  ARRAY['/images/projects/atelier-nord.jpg'],
  ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase'],
  'Concept Project',
  TRUE,
  1,
  TRUE
),
(
  'Saffron & Cedar — Fine Dining Experience',
  'saffron-cedar-restaurant',
  'A warm, atmospheric restaurant website concept featuring seasonal tasting menus, story-driven sections, and an intuitive table reservation flow.',
  'Saffron & Cedar explores how hospitality brands can translate physical ambiance into a responsive digital experience with clear typography and frictionless booking.',
  'Business Websites',
  '/images/projects/saffron-cedar.jpg',
  ARRAY['/images/projects/saffron-cedar.jpg'],
  ARRAY['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  'Concept Project',
  TRUE,
  2,
  TRUE
),
(
  'Verdant Metrics — SaaS Analytics Dashboard',
  'verdant-metrics-saas',
  'A calm, high-clarity SaaS analytics interface concept built for founders to track retention, cohort health, and revenue trends without visual clutter.',
  'Verdant Metrics reimagines business intelligence dashboards using an earthy, low-fatigue palette, structured KPI hierarchies, and responsive data views.',
  'SaaS',
  '/images/projects/verdant-metrics.jpg',
  ARRAY['/images/projects/verdant-metrics.jpg'],
  ARRAY['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
  'Concept Project',
  TRUE,
  3,
  TRUE
),
(
  'Kestrel Studio — Creative Agency Showcase',
  'kestrel-studio-agency',
  'An asymmetric editorial website concept for a multidisciplinary design and architecture studio with fluid scroll choreography.',
  'Kestrel Studio demonstrates expressive serif display typography paired with structured grid layouts and refined micro-interactions for creative agencies.',
  'Landing Pages',
  '/images/projects/kestrel-studio.jpg',
  ARRAY['/images/projects/kestrel-studio.jpg'],
  ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  'Concept Project',
  FALSE,
  4,
  TRUE
),
(
  'Cadence Flow — Daily Focus Workspace',
  'cadence-flow-productivity',
  'A personal productivity web application concept combining a calm Pomodoro focus timer with a lightweight Kanban task board.',
  'Cadence Flow is a personal project exploring distraction-free daily planning, keyboard-first task management, and gentle motion feedback.',
  'Web Applications',
  '/images/projects/cadence-flow.jpg',
  ARRAY['/images/projects/cadence-flow.jpg'],
  ARRAY['React', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind CSS'],
  'Personal Project',
  FALSE,
  5,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- Skills (Editable suggested entries — no fabricated percentages)
INSERT INTO public.skills (name, category, icon, description, display_order, visible) VALUES
  ('HTML', 'Frontend Development', 'file-code', 'Semantic markup, accessible document structure, and SEO-ready page foundations.', 1, TRUE),
  ('CSS', 'Frontend Development', 'palette', 'Responsive layouts, Grid, Flexbox, custom properties, and Tailwind CSS architecture.', 2, TRUE),
  ('JavaScript', 'Frontend Development', 'braces', 'Modern ES6+ application logic, asynchronous workflows, and interactive DOM experiences.', 3, TRUE),
  ('TypeScript', 'Frontend Development', 'shield-check', 'Type-safe component contracts, API schemas, and maintainable full-stack codebases.', 4, TRUE),
  ('React', 'Frontend Development', 'atom', 'Component-driven user interfaces, custom hooks, and predictable state architecture.', 5, TRUE),
  ('Next.js', 'Frontend Development', 'layers', 'App Router, server components, API routes, metadata SEO, and production optimization.', 6, TRUE),
  ('Node.js', 'Backend Development', 'server', 'Server-side JavaScript runtime, RESTful API handlers, and backend validation.', 7, TRUE),
  ('Supabase', 'Database & Backend Platforms', 'database', 'PostgreSQL database hosting, authentication, Row Level Security, and media storage.', 8, TRUE),
  ('PostgreSQL', 'Database & Backend Platforms', 'table', 'Relational schema design, SQL migrations, indexing, and secure access policies.', 9, TRUE),
  ('Figma', 'UI/UX & Design', 'pen-tool', 'Interface wireframing, design systems, typography scales, and responsive prototyping.', 10, TRUE),
  ('Git', 'Version Control', 'git-branch', 'Distributed version control, branching workflows, and clean commit history.', 11, TRUE),
  ('GitHub', 'Version Control', 'github', 'Remote repository hosting, pull requests, code review, and collaborative workflows.', 12, TRUE),
  ('Google Antigravity', 'AI Development Tools', 'sparkles', 'AI-assisted architecture, rapid prototyping, and full-stack engineering workflows.', 13, TRUE)
ON CONFLICT DO NOTHING;

-- Services
INSERT INTO public.services (title, description, icon, benefits, features, related_project_slugs, display_order, visible) VALUES
  (
    'Website Development',
    'End-to-end custom websites engineered for speed, clarity, and effortless navigation across desktop, tablet, and mobile.',
    'globe',
    ARRAY['Tailored to your brand identity', 'Fast load times and clean SEO structure', 'Responsive across all screen sizes'],
    ARRAY['Custom responsive layouts', 'Semantic HTML & metadata', 'Smooth scroll & micro-interactions'],
    ARRAY['kestrel-studio-agency'],
    1,
    TRUE
  ),
  (
    'E-commerce Development',
    'Refined online storefronts designed to present products beautifully and guide shoppers smoothly from discovery to checkout.',
    'shopping-bag',
    ARRAY['Editorial product presentation', 'Intuitive filtering and cart flows', 'Mobile-first shopping experience'],
    ARRAY['Product catalog architecture', 'Variant & category filtering', 'Clean checkout UX'],
    ARRAY['atelier-nord-furniture'],
    2,
    TRUE
  ),
  (
    'Business Websites',
    'Credible, conversion-focused digital homes for small businesses, hospitality brands, and growing companies.',
    'building-2',
    ARRAY['Clear value proposition above the fold', 'Builds trust with prospective clients', 'Easy-to-update content structure'],
    ARRAY['Service & capability showcases', 'Lead capture inquiry forms', 'Accessible typography & contrast'],
    ARRAY['saffron-cedar-restaurant'],
    3,
    TRUE
  ),
  (
    'Landing Page Development',
    'Focused, high-impact campaign and product launch pages crafted to communicate one clear message and drive action.',
    'layout-template',
    ARRAY['Strong visual hierarchy', 'Distraction-free conversion paths', 'Polished entrance & scroll animations'],
    ARRAY['Editorial hero composition', 'Clear CTA placement', 'Performance-tuned media'],
    ARRAY['kestrel-studio-agency'],
    4,
    TRUE
  ),
  (
    'Custom Web Applications',
    'Interactive dashboards, productivity tools, and database-backed web apps built with React, Next.js, and PostgreSQL.',
    'cpu',
    ARRAY['Structured data modeling & security', 'Clean, low-fatigue interfaces', 'Scalable modular codebase'],
    ARRAY['Authentication & role protection', 'API routes & server validation', 'Interactive data views'],
    ARRAY['verdant-metrics-saas', 'cadence-flow-productivity'],
    5,
    TRUE
  ),
  (
    'UI/UX Implementation',
    'Translating design systems and Figma concepts into pixel-accurate, accessible, motion-enhanced frontend interfaces.',
    'palette',
    ARRAY['Consistent spacing & typography', 'WCAG-conscious focus & contrast', 'Respects reduced-motion preferences'],
    ARRAY['Reusable component libraries', 'Framer Motion choreography', 'Responsive grid adaptation'],
    ARRAY['atelier-nord-furniture', 'verdant-metrics-saas'],
    6,
    TRUE
  )
ON CONFLICT DO NOTHING;
