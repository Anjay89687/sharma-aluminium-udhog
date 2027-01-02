import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/queries";
import { ProjectsPortfolioClient } from "@/components/public/ProjectsPortfolioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse completed residential, commercial, office, and architectural aluminium and glass projects by Sharma Aluminium Udhyog.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main className="bg-background">
      <section className="surface-deep text-white py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 glass-sheen pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">
            Portfolio
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Project Portfolio</h1>
          <p className="mt-3 text-base text-mist/85 max-w-2xl">
            Residential, commercial, office, and custom aluminium & glass fabrication works.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsPortfolioClient projects={projects} />
        </div>
      </section>
    </main>
  );
}
