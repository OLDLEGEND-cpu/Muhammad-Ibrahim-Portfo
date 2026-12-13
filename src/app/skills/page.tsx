import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SkillsShowcaseClient } from "@/components/skills/SkillsShowcaseClient";
import { PrimaryButton, SectionHeading } from "@/components/ui/Buttons";
import { getVisibleSkills } from "@/lib/data/portfolio-repository";

export const metadata: Metadata = {
  title: "Skills & Technologies",
  description:
    "Explore the frontend, backend, database, version control, design, and AI development tools used by Muhammad Ibrahim.",
};

export default async function SkillsPage() {
  const { skills } = await getVisibleSkills();

  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technology Stack"
            title="The tools behind the work."
            description="A transparent overview of the languages, frameworks, databases, version control systems, and design tools I use to build modern web experiences—without arbitrary percentage bars."
          />
        </Reveal>

        <div className="mt-12">
          <SkillsShowcaseClient skills={skills} />
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#C9D2B8] bg-[#FBF8F1] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#343B2F]">
                Want to see these tools in action?
              </h2>
              <p className="mt-1 text-sm text-[#77786F]">
                Browse my concept and personal projects or reach out to discuss your build.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/work">
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
