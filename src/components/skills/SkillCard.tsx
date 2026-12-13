"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TechIcon } from "@/components/ui/TechIcon";
import type { Skill } from "@/types/database";

export function SkillCard({ skill }: { skill: Skill }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex flex-col justify-between rounded-2xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-5 shadow-2xs transition-all duration-200 hover:border-[#899477] hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9D2B8]/80 bg-[#FBF8F1] text-[#465441] transition-colors group-hover:bg-[#465441] group-hover:text-[#FBF8F1]">
            <TechIcon name={skill.icon} className="h-5 w-5" />
          </div>
          {skill.website_url && (
            <a
              href={skill.website_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Learn more about ${skill.name}`}
              className="rounded-lg p-1.5 text-[#77786F] transition-colors hover:bg-[#F5F1E8] hover:text-[#343B2F]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <h3 className="mt-4 font-serif text-lg font-semibold text-[#343B2F]">
          {skill.name}
        </h3>
        <p className="mt-1 text-[11px] font-semibold tracking-wider text-[#92775F] uppercase">
          {skill.category}
        </p>
        {skill.description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[#77786F]">
            {skill.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
