import type { Metadata } from "next";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { WorkShowcaseClient } from "@/components/projects/WorkShowcaseClient";
import { SectionHeading } from "@/components/ui/Buttons";
import { getPublishedProjects } from "@/lib/data/portfolio-repository";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore concept and personal web development projects by Muhammad Ibrahim, including e-commerce stores, SaaS dashboards, and editorial websites.",
};

export default async function WorkPage() {
  const { projects } = await getPublishedProjects();

  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio Exhibition"
            title="Selected Work."
            description="A curated showcase of concept and personal projects demonstrating e-commerce storefronts, business websites, SaaS dashboards, and modern web applications."
          />
        </Reveal>

        <div className="mt-12">
          <WorkShowcaseClient projects={projects} />
        </div>
      </div>
    </section>
  );
}
