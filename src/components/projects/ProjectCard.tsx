"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/database";

export function ProjectCard({
  project,
  featuredLayout = false,
}: {
  project: Project;
  featuredLayout?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] shadow-[0_12px_36px_-18px_rgba(52,59,47,0.14)] transition-shadow duration-300 hover:border-[#899477] hover:shadow-[0_22px_50px_-20px_rgba(52,59,47,0.22)]"
    >
      {/* Preview Image */}
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#F5F1E8]"
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          sizes={
            featuredLayout
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#343B2F]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Project Type Badge (Explicitly honors Concept / Personal Project labeling) */}
        <span className="absolute top-4 left-4 rounded-full border border-[#FBF8F1]/70 bg-[#FBF8F1]/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#343B2F] shadow-xs backdrop-blur-xs">
          {project.project_type}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] text-[#92775F] uppercase">
            {project.category}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#343B2F] transition-colors group-hover:text-[#465441]">
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#77786F] sm:text-[15px]">
          {project.short_description}
        </p>

        {/* Technology Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#C9D2B8]/80 bg-[#FBF8F1] px-2.5 py-1 text-xs font-medium text-[#465441]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action */}
        <div className="mt-6 flex items-center justify-between border-t border-[#F5F1E8] pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#343B2F] transition-colors hover:text-[#465441]"
          >
            View Case Study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          {project.live_url && (
            <Link
              href={project.live_url}
              className="rounded-full bg-[#465441]/10 px-3 py-1 text-xs font-semibold text-[#465441] transition-colors hover:bg-[#465441] hover:text-[#FBF8F1]"
            >
              Live Website
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
