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
      <div className="mb-8 sm:mb-10 pill-row">
        <button
          type="button"
          onClick={() => setSelected("all")}
          className={`px-4 py-2 text-sm sm:text-xs font-medium rounded-full border transition-colors cursor-pointer ${
            selected === "all"
              ? "bg-primary text-white border-primary"
              : "bg-white text-body border-line hover:border-primary"
          }`}
        >
          {t.projects.allCategories}
        </button>
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 text-sm sm:text-xs font-medium rounded-full border transition-colors cursor-pointer ${
              selected === cat
                ? "bg-primary text-white border-primary"
                : "bg-white text-body border-line hover:border-primary"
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
        <div className="rounded-2xl border border-dashed border-line bg-tint px-8 py-16 text-center">
          <p className="text-sm text-body">{t.projects.noProjects}</p>
        </div>
      )}
    </div>
  );
}
