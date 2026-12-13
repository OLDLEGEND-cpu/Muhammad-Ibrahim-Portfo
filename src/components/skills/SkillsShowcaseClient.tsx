"use client";

import { useMemo, useState } from "react";
import { SkillCard } from "@/components/skills/SkillCard";
import { EmptyState } from "@/components/ui/Buttons";
import { SKILL_CATEGORIES } from "@/data/portfolio-data";
import { cn } from "@/lib/utilities/cn";
import type { Skill } from "@/types/database";

export function SkillsShowcaseClient({ skills }: { skills: Skill[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const presentCategories = new Set(skills.map((s) => s.category));
    return SKILL_CATEGORIES.filter(
      (c) => c === "All" || presentCategories.has(c)
    );
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === "All") return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, Skill[]>();
    for (const skill of filteredSkills) {
      const list = map.get(skill.category) ?? [];
      list.push(skill);
      map.set(skill.category, list);
    }
    return Array.from(map.entries());
  }, [filteredSkills]);

  return (
    <div>
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2 rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-4 sm:p-5"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm",
                active
                  ? "bg-[#343B2F] text-[#FBF8F1] shadow-xs"
                  : "border border-[#C9D2B8] bg-[#FFFFFF] text-[#465441] hover:border-[#465441] hover:bg-[#F5F1E8]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grouped Technology Cards */}
      {groupedByCategory.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="No technologies in this category"
            description="Select another category or view all technologies."
            actionLabel="Show All Skills"
            onAction={() => setSelectedCategory("All")}
          />
        </div>
      ) : (
        <div className="mt-12 space-y-12">
          {groupedByCategory.map(([categoryName, items]) => (
            <section key={categoryName} aria-label={categoryName}>
              <div className="mb-5 flex items-center justify-between border-b border-[#C9D2B8]/60 pb-3">
                <h2 className="font-serif text-2xl font-semibold text-[#343B2F]">
                  {categoryName}
                </h2>
                <span className="text-xs font-semibold text-[#77786F]">
                  {items.length} {items.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
