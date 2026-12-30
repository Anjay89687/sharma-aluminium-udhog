import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/queries";
import { ProjectsPortfolioClient } from "@/components/public/ProjectsPortfolioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse completed residential, commercial, office, and architectural aluminium and glass projects by Sharma Aluminium Udhog.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main className="bg-white">
      <section className="bg-[#111111] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 arch-grid pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7A9AC] mb-3">
            Portfolio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">Project Portfolio</h1>
          <p className="mt-3 text-base text-[#E5E7EB]/85 max-w-2xl">
            Residential, commercial, office, and custom aluminium & glass fabrication works.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsPortfolioClient projects={projects} />
        </div>
      </section>
    </main>
  );
}
