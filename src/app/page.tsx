import { ArrowRight, CheckCircle2, Linkedin, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { HeroSection } from "@/components/hero/HeroSection";
import { PackagesSection } from "@/components/packages/PackagesSection";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SkillCard } from "@/components/skills/SkillCard";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import {
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
} from "@/components/ui/Buttons";
import {
  getPublicSiteSettings,
  getPublishedProjects,
  getVisibleServices,
  getVisibleSkills,
} from "@/lib/data/portfolio-repository";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Clarity",
    description:
      "We align on your business goals, target audience, and key user journeys before writing a single line of code.",
  },
  {
    step: "02",
    title: "Editorial Design & Build",
    description:
      "I craft responsive layouts with warm typography, clean TypeScript architecture, and smooth, accessible motion.",
  },
  {
    step: "03",
    title: "Launch & Refinement",
    description:
      "Thorough cross-device testing, SEO metadata, performance checks, and clean deployment so your site is ready to convert.",
  },
];

const CRAFT_HIGHLIGHTS = [
  "Mobile-first responsive layouts",
  "Type-safe Next.js & React architecture",
  "SEO & accessibility-conscious markup",
];

export default async function HomePage() {
  const [settings, { projects }, { services }, { skills }] = await Promise.all([
    getPublicSiteSettings(),
    getPublishedProjects(),
    getVisibleServices(),
    getVisibleSkills(),
  ]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);
  const previewSkills = skills.slice(0, 8);

  return (
    <>
      {/* 1. Reference-Matched Hero Section */}
      <HeroSection settings={settings} />

      {/* 2. Editorial Introduction */}
      <section className="border-y border-[#C9D2B8]/50 bg-[#FBF8F1] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="About Me"
                  title="Thoughtful engineering meets warm editorial design."
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#292B27]/90 sm:text-lg">
                  {settings.biography}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                  {CRAFT_HIGHLIGHTS.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#465441] sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <SecondaryButton href="/about">
                    More About Me
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SecondaryButton>
                  <Link
                    href="/skills"
                    className="text-sm font-semibold text-[#465441] underline decoration-[#C9D2B8] underline-offset-4 transition-colors hover:text-[#343B2F]"
                  >
                    Explore My Tech Stack
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Work */}
      <section className="bg-[#F5F1E8] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Selected Work"
                title="Concept & personal projects built with care."
                description="Each demonstration project explores a real-world business problem—from luxury e-commerce to SaaS analytics—clearly labeled as concept or personal work."
              />
              <SecondaryButton href="/work" className="shrink-0">
                View All Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SecondaryButton>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayProjects.map((project, index) => (
              <StaggerItem
                key={project.id}
                className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <ProjectCard project={project} featuredLayout />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3b. Social Proof / Testimonials (renders only when non-empty in lib/site-config.ts) */}
      <TestimonialsSection />

      {/* 4. How I Work — 3-Step Editorial Process */}
      <section className="border-t border-[#C9D2B8]/50 bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Process"
              title="A calm, structured path from idea to launch."
              description="Clear milestones, open communication, and attention to detail at every stage."
            />
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#899477] hover:bg-[#F5F1E8]/60">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#343B2F] font-mono text-xs font-semibold text-[#FBF8F1]">
                      {item.step}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#343B2F]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#77786F] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Services Preview */}
      <section className="border-y border-[#C9D2B8]/50 bg-[#FBF8F1] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Services"
                title="How I help businesses stand out online."
                description="Focused digital services tailored for startups, small businesses, and e-commerce brands seeking quality execution."
              />
              <SecondaryButton href="/services" className="shrink-0">
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SecondaryButton>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} compact />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5b. Packages Section */}
      <PackagesSection />

      {/* 6. Skills Preview */}
      <section className="bg-[#F5F1E8] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Capabilities"
                title="The tools behind the work."
                description="Modern frontend, backend, database, and design technologies selected for reliability, maintainability, and clean user experiences."
              />
              <SecondaryButton href="/skills" className="shrink-0">
                View All Skills
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SecondaryButton>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewSkills.map((skill) => (
              <StaggerItem key={skill.id}>
                <SkillCard skill={skill} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. Final Contact CTA */}
      <section className="bg-[#F5F1E8] pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#465441] px-6 py-14 text-[#FBF8F1] shadow-[0_24px_60px_-24px_rgba(52,59,47,0.45)] sm:px-12 sm:py-16 lg:px-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C9D2B8]/15 blur-2xl"
              />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#C9D2B8]/35 bg-[#343B2F]/60 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-[#C9D2B8] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Let&apos;s Collaborate
                  </span>
                  <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#FBF8F1] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                    Have a website or web application in mind?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#C9D2B8]/95 sm:text-lg">
                    Share a few details about your project goals and timeline.
                    I&apos;d be glad to discuss how we can bring it to life.
                  </p>

                  {(settings.show_phone && settings.phone) ||
                  (settings.show_linkedin && settings.linkedin_url) ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-[#FBF8F1]/90">
                      {settings.show_phone && settings.phone && (
                        <a
                          href={`tel:${settings.phone}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9D2B8]/30 bg-[#343B2F]/50 px-3.5 py-1.5 transition-colors hover:bg-[#343B2F]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#C9D2B8]" />
                          {settings.phone}
                        </a>
                      )}
                      {settings.show_linkedin && settings.linkedin_url && (
                        <a
                          href={settings.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9D2B8]/30 bg-[#343B2F]/50 px-3.5 py-1.5 transition-colors hover:bg-[#343B2F]"
                        >
                          <Linkedin className="h-3.5 w-3.5 text-[#C9D2B8]" />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-4">
                  <PrimaryButton
                    href="/contact"
                    className="bg-[#F5F1E8] px-8 py-4 text-base text-[#343B2F] hover:bg-[#FFFFFF]"
                  >
                    Start an Inquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
