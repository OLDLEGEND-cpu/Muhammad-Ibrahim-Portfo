import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { PrimaryButton } from "@/components/ui/Buttons";
import {
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/data/portfolio-repository";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.short_description,
    openGraph: {
      title: project.title,
      description: project.short_description,
      images: [{ url: project.thumbnail }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ projects }, project] = await Promise.all([
    getPublishedProjects(),
    getProjectBySlug(slug),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  const cs = project.case_study;

  return (
    <article className="bg-[#F5F1E8] py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#465441] transition-colors hover:text-[#343B2F]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Selected Work
        </Link>

        {/* Header */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#C9D2B8] bg-[#FBF8F1] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#343B2F]">
              {project.project_type}
            </span>
            <span className="text-xs font-semibold tracking-[0.14em] text-[#92775F] uppercase">
              {project.category}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#343B2F] sm:text-5xl lg:leading-[1.1]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#292B27]/85 sm:text-lg">
            {project.full_description}
          </p>

          {/* Optional Live Demo / External Links */}
          {(project.live_url || project.github_url) && (
            <div className="mt-7 flex flex-wrap gap-4">
              {project.live_url &&
                (project.live_url.startsWith("/") ? (
                  <Link
                    href={project.live_url}
                    className="inline-flex items-center gap-2 rounded-full bg-[#465441] px-6 py-3 text-sm font-semibold text-[#FBF8F1] transition-colors hover:bg-[#343B2F]"
                  >
                    Open Live Website
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#465441] px-6 py-3 text-sm font-semibold text-[#FBF8F1] transition-colors hover:bg-[#343B2F]"
                  >
                    Live Preview
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#92775F]/45 bg-[#FBF8F1] px-6 py-3 text-sm font-semibold text-[#343B2F] transition-colors hover:border-[#343B2F] hover:bg-[#FFFFFF]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </Reveal>

        {/* Hero Visual */}
        <Reveal delay={0.1} className="mt-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#C9D2B8]/80 bg-[#FBF8F1] shadow-[0_24px_60px_-24px_rgba(52,59,47,0.2)]">
            <Image
              src={project.thumbnail}
              alt={`${project.title} interface showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Technology Stack Bar */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-6 sm:p-8">
            <h2 className="text-xs font-semibold tracking-[0.15em] text-[#77786F] uppercase">
              Technologies Used
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#C9D2B8] bg-[#FFFFFF] px-4 py-1.5 text-sm font-medium text-[#343B2F]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Case Study Details */}
        {cs && (
          <div className="mt-12 space-y-10">
            <Reveal>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                  <h2 className="font-serif text-2xl font-semibold text-[#343B2F]">
                    Problem Statement
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#292B27]/85 sm:text-base">
                    {cs.problem_statement}
                  </p>
                </div>
                <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                  <h2 className="font-serif text-2xl font-semibold text-[#343B2F]">
                    Solution &amp; Approach
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#292B27]/85 sm:text-base">
                    {cs.solution}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-7 sm:p-9">
                <h2 className="font-serif text-2xl font-semibold text-[#343B2F]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#292B27]/85">
                  {cs.overview}
                </p>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#465441] uppercase">
                      Objectives
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {cs.objectives.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#292B27]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#465441] uppercase">
                      Key Features
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {cs.features.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#292B27]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                  <h2 className="font-serif text-xl font-semibold text-[#343B2F]">
                    Design Decisions
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#77786F]">
                    {cs.design_decisions.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                  <h2 className="font-serif text-xl font-semibold text-[#343B2F]">
                    Development Process
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#77786F]">
                    {cs.development_process.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* CTA Banner */}
        <Reveal className="mt-14">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#343B2F] p-8 text-[#FBF8F1] sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold">
                Interested in a similar project?
              </h2>
              <p className="mt-1 text-sm text-[#C9D2B8]">
                Let&apos;s discuss your goals and build something tailored to your brand.
              </p>
            </div>
            <PrimaryButton
              href="/contact"
              className="shrink-0 bg-[#F5F1E8] text-[#343B2F] hover:bg-[#FFFFFF]"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </Reveal>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Project Navigation"
          className="mt-12 grid gap-4 border-t border-[#C9D2B8]/70 pt-8 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                href={`/work/${prevProject.slug}`}
                className="group flex flex-col rounded-2xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-5 transition-colors hover:border-[#465441] hover:bg-[#FFFFFF]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#77786F] uppercase">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </span>
                <span className="mt-1.5 font-serif text-lg font-semibold text-[#343B2F] group-hover:text-[#465441]">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>
          <div>
            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col items-end rounded-2xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-5 text-right transition-colors hover:border-[#465441] hover:bg-[#FFFFFF]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#77786F] uppercase">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-serif text-lg font-semibold text-[#343B2F] group-hover:text-[#465441]">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
