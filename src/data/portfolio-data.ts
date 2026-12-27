import type {
  Profile,
  Project,
  PublicSiteSettings,
  Service,
  Skill,
} from "@/types/database";

const NOW = "2026-12-12T00:00:00.000Z";

export const DEFAULT_PROFILE: Profile = {
  id: "local-profile-1",
  full_name: "Muhammad Ibrahim",
  professional_title: "Web Developer & Digital Experience Creator",
  headline: "I build digital experiences that help businesses grow.",
  biography:
    "I am a web developer focused on crafting clean, responsive, and thoughtfully engineered websites, e-commerce storefronts, and custom web applications. My approach blends warm editorial design with modern full-stack engineering so businesses can present their work clearly and convert visitors into genuine inquiries.",
  profile_image: "/images/hero/developer-illustration.jpg",
  location: null,
  linkedin_url: "https://www.linkedin.com/in/muhammad-ibrahim-046183456/",
  github_url: null,
  phone: "03304341156",
  show_linkedin: true,
  show_phone: true,
  created_at: NOW,
  updated_at: NOW,
};

export const DEFAULT_SITE_SETTINGS: PublicSiteSettings = {
  site_title: "Muhammad Ibrahim — Web Developer & Digital Experience Creator",
  meta_description:
    "Personal portfolio of Muhammad Ibrahim. Professional website development, e-commerce storefronts, business websites, and custom web applications.",
  hero_greeting: "Hello, I'm Muhammad Ibrahim",
  hero_headline: "I build digital experiences that help businesses grow.",
  hero_description:
    "Creative web developer building modern websites, digital experiences and interactive products.",
  availability_status: "Available for select projects & collaborations",
  linkedin_url: "https://www.linkedin.com/in/muhammad-ibrahim-046183456/",
  github_url: "",
  phone: "03304341156",
  show_linkedin: true,
  show_phone: true,
  biography: DEFAULT_PROFILE.biography,
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj-atelier-nord",
    title: "Atelier Nord — Luxury Furniture Store",
    slug: "atelier-nord-furniture",
    short_description:
      "An editorial e-commerce concept for handcrafted Scandinavian furniture with tactile product storytelling and streamlined checkout.",
    full_description:
      "Atelier Nord is a concept e-commerce storefront designed to elevate high-craft furniture through calm editorial pacing, generous whitespace, and intuitive variant selection.",
    category: "E-commerce",
    thumbnail: "/images/projects/atelier-nord.jpg",
    gallery: ["/images/projects/atelier-nord.jpg"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
    live_url: "/demos/atelier-nord",
    github_url: null,
    project_type: "Concept Project",
    featured: true,
    display_order: 1,
    published: true,
    case_study: {
      overview:
        "Atelier Nord was conceived as an editorial-first e-commerce experience for a bespoke furniture studio. Rather than crowding shoppers with aggressive promotional banners, the layout lets craftsmanship, material textures, and clear product specifications lead the conversation.",
      objectives: [
        "Present high-ticket furniture pieces with editorial clarity and generous breathing room.",
        "Streamline material and finish selection without overwhelming the product page.",
        "Ensure fast, responsive browsing across mobile, tablet, and desktop viewports.",
      ],
      problem_statement:
        "Many online furniture stores rely on dense, cluttered templates that undermine the perceived quality of handcrafted products and make mobile browsing tedious.",
      solution:
        "Designed a warm ivory and sage visual system pairing serif display headings with crisp product cards, interactive finish swatches, and a slide-over shopping bag drawer.",
      features: [
        "Editorial collection landing pages with structured visual hierarchy",
        "Interactive wood and fabric finish selector with instant preview updates",
        "Responsive category and material filtering without page reloads",
        "Slide-over cart summary with quantity controls and clear subtotal feedback",
      ],
      design_decisions: [
        "Warm neutral surfaces (#F5F1E8 and #FBF8F1) mirror natural oak and linen tones.",
        "Deep olive typography preserves strong contrast while feeling softer than pure black.",
        "Consistent 16:10 imagery ratios prevent layout shift during image loading.",
      ],
      development_process: [
        "Defined reusable product, cart, and filter TypeScript interfaces.",
        "Built modular UI components in React and Tailwind CSS with Framer Motion transitions.",
        "Structured PostgreSQL product and variant schemas in Supabase for future live inventory.",
      ],
    },
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "proj-saffron-cedar",
    title: "Saffron & Cedar — Fine Dining Experience",
    slug: "saffron-cedar-restaurant",
    short_description:
      "A warm, atmospheric restaurant website concept featuring seasonal tasting menus, story-driven sections, and an intuitive table reservation flow.",
    full_description:
      "Saffron & Cedar explores how hospitality brands can translate physical ambiance into a responsive digital experience with clear typography and frictionless booking.",
    category: "Business Websites",
    thumbnail: "/images/projects/saffron-cedar.jpg",
    gallery: ["/images/projects/saffron-cedar.jpg"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live_url: null,
    github_url: null,
    project_type: "Concept Project",
    featured: true,
    display_order: 2,
    published: true,
    case_study: {
      overview:
        "Saffron & Cedar is a concept website for a contemporary Mediterranean and Levantine dining room. The experience focuses on helping guests explore seasonal menus, understand dietary options, and reserve a table in seconds.",
      objectives: [
        "Capture the warmth and hospitality of an evening dining room online.",
        "Make seasonal menus effortless to read on mobile devices without PDF downloads.",
        "Provide a clear, accessible table reservation request flow.",
      ],
      problem_statement:
        "Hospitality websites often lock menus inside hard-to-read PDF files and bury reservation actions behind slow third-party popups.",
      solution:
        "Crafted an HTML-first menu showcase with course tabs, allergen badges, and an integrated reservation section with clear validation and confirmation states.",
      features: [
        "Interactive seasonal tasting menu with course filtering",
        "Responsive mobile-first layout with thumb-friendly reservation actions",
        "Subtle scroll-triggered image reveals respecting reduced-motion preferences",
        "Structured semantic HTML for local search discoverability",
      ],
      design_decisions: [
        "Warm taupe and forest green accents echo natural wood, herbs, and stoneware.",
        "Large serif course headings paired with highly legible sans-serif descriptions.",
      ],
      development_process: [
        "Mapped guest user journeys from discovery to table booking.",
        "Implemented accessible tab navigation and form validation.",
        "Optimized image sizes and lazy-loaded below-the-fold gallery assets.",
      ],
    },
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "proj-verdant-metrics",
    title: "Verdant Metrics — SaaS Analytics Dashboard",
    slug: "verdant-metrics-saas",
    short_description:
      "A calm, high-clarity SaaS analytics interface concept built for founders to track retention, cohort health, and revenue trends without visual clutter.",
    full_description:
      "Verdant Metrics reimagines business intelligence dashboards using an earthy, low-fatigue palette, structured KPI hierarchies, and responsive data views.",
    category: "SaaS",
    thumbnail: "/images/projects/verdant-metrics.jpg",
    gallery: ["/images/projects/verdant-metrics.jpg"],
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL", "Supabase"],
    live_url: null,
    github_url: null,
    project_type: "Concept Project",
    featured: true,
    display_order: 3,
    published: true,
    case_study: {
      overview:
        "Verdant Metrics is a SaaS product interface concept designed for small product teams who want actionable metrics without the visual noise of overloaded enterprise dashboards.",
      objectives: [
        "Present key SaaS health metrics with clear visual hierarchy.",
        "Design a low-fatigue, warm-light dashboard palette suitable for daily review.",
        "Support responsive table and chart inspection on laptops and tablets.",
      ],
      problem_statement:
        "Many analytics tools overwhelm users with competing neon colors, dense widgets, and poor mobile responsiveness.",
      solution:
        "Built a structured sidebar workspace with focused KPI summary cards, clean cohort retention tables, and interactive timeframe filters.",
      features: [
        "Time-range and segment filtering across dashboard views",
        "Clean KPI summary cards with contextual trend indicators",
        "Responsive collapsible sidebar navigation for smaller viewports",
        "Role-aware data access architecture backed by PostgreSQL RLS patterns",
      ],
      design_decisions: [
        "Forest green and muted moss replace harsh neon chart colors.",
        "Generous card padding keeps dense numerical tables scannable.",
      ],
      development_process: [
        "Modeled relational analytics and user workspace tables in PostgreSQL.",
        "Built reusable KPI card, data table, and filter bar components.",
        "Verified keyboard navigation and focus states across all interactive controls.",
      ],
    },
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "proj-kestrel-studio",
    title: "Kestrel Studio — Creative Agency Showcase",
    slug: "kestrel-studio-agency",
    short_description:
      "An asymmetric editorial website concept for a multidisciplinary design and architecture studio with fluid scroll choreography.",
    full_description:
      "Kestrel Studio demonstrates expressive serif display typography paired with structured grid layouts and refined micro-interactions for creative agencies.",
    category: "Landing Pages",
    thumbnail: "/images/projects/kestrel-studio.jpg",
    gallery: ["/images/projects/kestrel-studio.jpg"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live_url: null,
    github_url: null,
    project_type: "Concept Project",
    featured: false,
    display_order: 4,
    published: true,
    case_study: {
      overview:
        "Kestrel Studio is a landing page and portfolio concept for an architectural and brand design practice. It balances bold typographic statements with calm, deliberate negative space.",
      objectives: [
        "Create a memorable first impression using editorial typography.",
        "Showcase architectural photography within a balanced asymmetric grid.",
        "Maintain smooth 60fps scroll animations without layout shift.",
      ],
      problem_statement:
        "Creative agency sites frequently sacrifice readability and performance for heavy, disorienting motion effects.",
      solution:
        "Used GPU-composited transform and opacity transitions in Framer Motion alongside a disciplined 12-column grid and clear inquiry CTAs.",
      features: [
        "Editorial split-hero with staggered headline reveal",
        "Asymmetric case-study preview grid",
        "Accessible reduced-motion fallback for all scroll reveals",
      ],
      design_decisions: [
        "High-contrast olive headings on warm ivory evoke architectural print monographs.",
        "Restrained motion timing (0.5s–0.7s ease-out) keeps the experience composed.",
      ],
      development_process: [
        "Established typographic scale and spacing tokens first.",
        "Built reusable reveal wrappers that honor prefers-reduced-motion.",
      ],
    },
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "proj-cadence-flow",
    title: "Cadence Flow — Daily Focus Workspace",
    slug: "cadence-flow-productivity",
    short_description:
      "A personal productivity web application concept combining a calm Pomodoro focus timer with a lightweight Kanban task board.",
    full_description:
      "Cadence Flow is a personal project exploring distraction-free daily planning, keyboard-first task management, and gentle motion feedback.",
    category: "Web Applications",
    thumbnail: "/images/projects/cadence-flow.jpg",
    gallery: ["/images/projects/cadence-flow.jpg"],
    technologies: ["React", "TypeScript", "Next.js", "Node.js", "Tailwind CSS"],
    live_url: null,
    github_url: null,
    project_type: "Personal Project",
    featured: false,
    display_order: 5,
    published: true,
    case_study: {
      overview:
        "Cadence Flow is a personal productivity web application built to test calm UI patterns for deep work. It pairs a 25-minute focus timer with a three-column daily task board.",
      objectives: [
        "Eliminate visual clutter common in complex project management tools.",
        "Support quick task creation, status updates, and focus sessions.",
        "Provide crisp visual feedback for completed tasks and timer intervals.",
      ],
      problem_statement:
        "Over-engineered productivity apps often create more friction than focus when all you need is a clear plan for today.",
      solution:
        "Designed a focused single-screen workspace with a clean timer ring, tactile status pills, and keyboard-accessible task cards.",
      features: [
        "Interactive Pomodoro focus timer with pause, reset, and session tracking",
        "Three-column daily board (To Do, In Focus, Done)",
        "Warm cream and sage visual palette designed to reduce eye strain",
      ],
      design_decisions: [
        "Kept task metadata minimal: title, priority tag, and estimated blocks.",
        "Used subtle spring transitions for state changes.",
      ],
      development_process: [
        "Architected clean React state hooks for timer precision and task updates.",
        "Tested responsive stacking on mobile viewports.",
      ],
    },
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: "skill-html",
    name: "HTML",
    category: "Frontend Development",
    icon: "file-code",
    description:
      "Semantic markup, accessible document structure, and SEO-ready page foundations.",
    website_url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    display_order: 1,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-css",
    name: "CSS",
    category: "Frontend Development",
    icon: "palette",
    description:
      "Responsive layouts, CSS Grid, Flexbox, custom properties, and Tailwind CSS architecture.",
    website_url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    display_order: 2,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-js",
    name: "JavaScript",
    category: "Frontend Development",
    icon: "braces",
    description:
      "Modern ES6+ application logic, asynchronous workflows, and interactive browser experiences.",
    website_url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    display_order: 3,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-ts",
    name: "TypeScript",
    category: "Frontend Development",
    icon: "shield-check",
    description:
      "Type-safe component contracts, API schemas, and maintainable full-stack codebases.",
    website_url: "https://www.typescriptlang.org/",
    display_order: 4,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-react",
    name: "React",
    category: "Frontend Development",
    icon: "atom",
    description:
      "Component-driven user interfaces, custom hooks, and predictable state architecture.",
    website_url: "https://react.dev/",
    display_order: 5,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-nextjs",
    name: "Next.js",
    category: "Frontend Development",
    icon: "layers",
    description:
      "App Router, Server Components, API routes, metadata SEO, and production optimization.",
    website_url: "https://nextjs.org/",
    display_order: 6,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-nodejs",
    name: "Node.js",
    category: "Backend Development",
    icon: "server",
    description:
      "Server-side JavaScript runtime, RESTful API handlers, and backend request validation.",
    website_url: "https://nodejs.org/",
    display_order: 7,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-supabase",
    name: "Supabase",
    category: "Database & Backend Platforms",
    icon: "database",
    description:
      "PostgreSQL database hosting, authentication, Row Level Security, and media storage.",
    website_url: "https://supabase.com/",
    display_order: 8,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-postgres",
    name: "PostgreSQL",
    category: "Database & Backend Platforms",
    icon: "table",
    description:
      "Relational schema design, SQL migrations, indexing, and secure access policies.",
    website_url: "https://www.postgresql.org/",
    display_order: 9,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-ecommerce",
    name: "E-commerce Architecture",
    category: "E-commerce & CMS",
    icon: "shopping-bag",
    description:
      "Product catalogs, variant selectors, cart drawers, and conversion-focused storefront flows.",
    website_url: null,
    display_order: 10,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-figma",
    name: "Figma",
    category: "UI/UX & Design",
    icon: "pen-tool",
    description:
      "Interface wireframing, design systems, typography scales, and responsive prototyping.",
    website_url: "https://www.figma.com/",
    display_order: 11,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-git",
    name: "Git",
    category: "Version Control",
    icon: "git-branch",
    description:
      "Distributed version control for tracking changes, branching safely, and maintaining clean commit history.",
    website_url: "https://git-scm.com/",
    display_order: 12,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-github",
    name: "GitHub",
    category: "Version Control",
    icon: "github",
    description:
      "Remote repository hosting, pull requests, code reviews, and collaborative release workflows.",
    website_url: "https://github.com/",
    display_order: 13,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-workflow",
    name: "Modern Dev Workflow",
    category: "Development Workflow",
    icon: "terminal",
    description:
      "Linting, TypeScript checks, environment isolation, and structured modular codebases.",
    website_url: null,
    display_order: 14,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-vercel",
    name: "Vercel",
    category: "Deployment & Hosting",
    icon: "cloud",
    description:
      "Zero-config Next.js deployments, preview URLs, edge caching, and environment management.",
    website_url: "https://vercel.com/",
    display_order: 15,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "skill-antigravity",
    name: "Google Antigravity",
    category: "AI Development Tools",
    icon: "sparkles",
    description:
      "AI-assisted architecture, rapid prototyping, and full-stack engineering workflows.",
    website_url: null,
    display_order: 16,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "svc-website-dev",
    title: "Website Development",
    description:
      "End-to-end custom websites engineered for speed, clarity, and effortless navigation across desktop, tablet, and mobile.",
    icon: "globe",
    benefits: [
      "Tailored to your brand identity",
      "Fast load times and clean SEO structure",
      "Responsive across all screen sizes",
    ],
    features: [
      "Custom responsive layouts",
      "Semantic HTML & metadata",
      "Smooth scroll & micro-interactions",
    ],
    related_project_slugs: ["kestrel-studio-agency"],
    display_order: 1,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "svc-ecommerce-dev",
    title: "E-commerce Development",
    description:
      "Refined online storefronts designed to present products beautifully and guide shoppers smoothly from discovery to checkout.",
    icon: "shopping-bag",
    benefits: [
      "Editorial product presentation",
      "Intuitive filtering and cart flows",
      "Mobile-first shopping experience",
    ],
    features: [
      "Product catalog architecture",
      "Variant & category filtering",
      "Clean checkout UX",
    ],
    related_project_slugs: ["atelier-nord-furniture"],
    display_order: 2,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "svc-business-websites",
    title: "Business Websites",
    description:
      "Credible, conversion-focused digital homes for small businesses, hospitality brands, and growing companies.",
    icon: "building-2",
    benefits: [
      "Clear value proposition above the fold",
      "Builds trust with prospective clients",
      "Easy-to-update content structure",
    ],
    features: [
      "Service & capability showcases",
      "Lead capture inquiry forms",
      "Accessible typography & contrast",
    ],
    related_project_slugs: ["saffron-cedar-restaurant"],
    display_order: 3,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "svc-landing-pages",
    title: "Landing Page Development",
    description:
      "Focused, high-impact campaign and product launch pages crafted to communicate one clear message and drive action.",
    icon: "layout-template",
    benefits: [
      "Strong visual hierarchy",
      "Distraction-free conversion paths",
      "Polished entrance & scroll animations",
    ],
    features: [
      "Editorial hero composition",
      "Clear CTA placement",
      "Performance-tuned media",
    ],
    related_project_slugs: ["kestrel-studio-agency"],
    display_order: 4,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "svc-web-apps",
    title: "Custom Web Applications",
    description:
      "Interactive dashboards, productivity tools, and database-backed web apps built with React, Next.js, and PostgreSQL.",
    icon: "cpu",
    benefits: [
      "Structured data modeling & security",
      "Clean, low-fatigue interfaces",
      "Scalable modular codebase",
    ],
    features: [
      "Authentication & role protection",
      "API routes & server validation",
      "Interactive data views",
    ],
    related_project_slugs: ["verdant-metrics-saas", "cadence-flow-productivity"],
    display_order: 5,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "svc-ui-ux",
    title: "UI/UX Implementation",
    description:
      "Translating design systems and Figma concepts into pixel-accurate, accessible, motion-enhanced frontend interfaces.",
    icon: "palette",
    benefits: [
      "Consistent spacing & typography",
      "WCAG-conscious focus & contrast",
      "Respects reduced-motion preferences",
    ],
    features: [
      "Reusable component libraries",
      "Framer Motion choreography",
      "Responsive grid adaptation",
    ],
    related_project_slugs: ["atelier-nord-furniture", "verdant-metrics-saas"],
    display_order: 6,
    visible: true,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "E-commerce",
  "Business Websites",
  "SaaS",
  "Landing Pages",
  "Web Applications",
] as const;

export const SKILL_CATEGORIES = [
  "All",
  "Frontend Development",
  "Backend Development",
  "Database & Backend Platforms",
  "E-commerce & CMS",
  "UI/UX & Design",
  "Development Workflow",
  "Version Control",
  "Deployment & Hosting",
  "AI Development Tools",
] as const;
