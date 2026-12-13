"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/ui/Buttons";
import { PROJECT_CATEGORIES } from "@/data/portfolio-data";
import { cn } from "@/lib/utilities/cn";
import type { Project } from "@/types/database";

export function WorkShowcaseClient({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    const dynamicCats = Array.from(new Set(projects.map((p) => p.category)));
    const combined = Array.from(
      new Set([...PROJECT_CATEGORIES, ...dynamicCats])
    );
    return combined;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        q === "" ||
        project.title.toLowerCase().includes(q) ||
        project.short_description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  function clearFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
  }

  return (
    <div>
      {/* Search & Category Controls */}
      <div className="flex flex-col gap-5 rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-5 sm:p-6">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#77786F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title or technology (e.g. Next.js, E-commerce)..."
            aria-label="Search projects"
            className="w-full rounded-2xl border border-[#C9D2B8] bg-[#FFFFFF] py-3 pr-10 pl-11 text-sm text-[#292B27] placeholder:text-[#77786F]/80 focus:border-[#465441] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-[#77786F] hover:bg-[#F5F1E8] hover:text-[#343B2F]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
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
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-medium text-[#77786F]">
        <span>
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
        {(selectedCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-semibold text-[#465441] underline underline-offset-4 hover:text-[#343B2F]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No matching projects found"
            description="Try adjusting your search keyword or switching back to all project categories."
            actionLabel="Show All Projects"
            onAction={clearFilters}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featuredLayout />
          ))}
        </div>
      )}
    </div>
  );
}
