import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Compass, Layers, Shield, Sparkles } from "lucide-react";
import Image from "next/image";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { PrimaryButton, SecondaryButton, SectionHeading } from "@/components/ui/Buttons";
import { getPublicSiteSettings } from "@/lib/data/portfolio-repository";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Muhammad Ibrahim, his approach to web development, user-focused design philosophy, and what he builds.",
};

const PHILOSOPHY_PILLARS = [
  {
    icon: Compass,
    title: "User-Focused Design",
    description:
      "Every layout starts with clarity. Visitors should immediately understand what a business offers and feel guided toward the right action.",
  },
  {
    icon: Layers,
    title: "Clean, Modular Engineering",
    description:
      "Maintainable TypeScript, reusable React components, and structured data models keep projects reliable and easy to evolve.",
  },
  {
    icon: Sparkles,
    title: "Refined Motion & Craft",
    description:
      "Subtle, GPU-friendly animations add warmth and polish while respecting accessibility and reduced-motion preferences.",
  },
  {
    icon: Shield,
    title: "Performance & Accessibility",
    description:
      "Semantic HTML, strong color contrast, keyboard navigation, and responsive layouts across desktop, tablet, and mobile.",
  },
];

const FOCUS_AREAS = [
  "Custom business websites with strong editorial hierarchy",
  "Responsive e-commerce storefronts and product showcases",
  "High-converting landing pages for launches and campaigns",
  "Full-stack web applications powered by Next.js and PostgreSQL",
  "Translating Figma systems into accessible, interactive interfaces",
];

export default async function AboutPage() {
  const settings = await getPublicSiteSettings();

  return (
    <div className="bg-[#F5F1E8]">
      {/* Hero Intro */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow="About Muhammad Ibrahim"
                title="Building calm, credible digital experiences for modern brands."
              />
              <p className="mt-6 text-base leading-relaxed text-[#292B27]/90 sm:text-lg">
                {settings.biography}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#77786F]">
                I care deeply about the intersection of visual taste and sound
                engineering. Whether I am designing an editorial storefront or
                structuring a database-backed dashboard, my goal is to deliver
                work that feels intentional, fast, and effortless to use.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <PrimaryButton href="/work">
                  See Selected Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
                <SecondaryButton href="/contact">Get in Touch</SecondaryButton>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#C9D2B8] bg-[#FBF8F1] p-3 shadow-[0_20px_50px_-24px_rgba(52,59,47,0.2)]">
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#F5F1E8]">
                  <Image
                    src="/images/hero/developer-illustration.jpg"
                    alt="Muhammad Ibrahim editorial developer portrait illustration"
                    fill
                    sizes="(max-width: 1024px) 90vw, 400px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Development Philosophy */}
      <section className="border-y border-[#C9D2B8]/50 bg-[#FBF8F1] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy"
              title="How I approach every build."
              description="Practical principles that guide design decisions, code structure, and user experience."
            />
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="h-full rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] text-[#465441]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#343B2F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#77786F] sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* What I Focus On */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 rounded-3xl border border-[#C9D2B8]/80 bg-[#FFFFFF] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Focus Areas"
                  title="What I build best."
                  description="From first impression to production deployment."
                />
              </div>
              <div className="lg:col-span-7">
                <ul className="space-y-3.5">
                  {FOCUS_AREAS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base text-[#292B27]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#465441]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <PrimaryButton href="/contact">
                    Start a Conversation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
