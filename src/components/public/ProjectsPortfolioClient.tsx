"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES } from "@/lib/validators";
import { useLanguage } from "@/lib/i18n/context";
import { ProjectCard } from "./ProjectCard";
import type { ProjectDTO } from "@/lib/queries";

export function ProjectsPortfolioClient({ projects }: { projects: ProjectDTO[] }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState("all");

  const filtered =
    selected === "all" ? projects : projects.filter((p) => p.category === selected);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-sm border transition-colors cursor-pointer ${
            selected === "all"
              ? "bg-[#111111] text-white border-[#111111]"
              : "bg-white text-[#52555A] border-[#DADDE1] hover:border-[#111111]"
          }`}
        >
          {t.projects.allCategories}
        </button>
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-sm border transition-colors cursor-pointer ${
              selected === cat
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-white text-[#52555A] border-[#DADDE1] hover:border-[#111111]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-dashed border-[#DADDE1] bg-[#F7F7F7] px-8 py-16 text-center">
          <p className="text-sm text-[#52555A]">{t.projects.noProjects}</p>
        </div>
      )}
    </div>
  );
}
