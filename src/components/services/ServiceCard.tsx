"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { TechIcon } from "@/components/ui/TechIcon";
import type { Service } from "@/types/database";

export function ServiceCard({
  service,
  compact = false,
}: {
  service: Service;
  compact?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex h-full flex-col justify-between rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-6 shadow-2xs transition-all duration-200 hover:border-[#899477] hover:shadow-md sm:p-7"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C9D2B8] bg-[#FBF8F1] text-[#465441]">
          <TechIcon name={service.icon} className="h-5 w-5" />
        </div>

        <h3 className="mt-5 font-serif text-xl font-semibold text-[#343B2F] sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#77786F] sm:text-[15px]">
          {service.description}
        </p>

        {!compact && service.benefits.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-[#F5F1E8] pt-4">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-[#292B27]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-2">
        <Link
          href={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#465441] transition-colors hover:text-[#343B2F]"
        >
          Discuss this service
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
