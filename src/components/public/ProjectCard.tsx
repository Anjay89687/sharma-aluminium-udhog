"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { TiltCard } from "./MotionPrimitives";
import type { ProjectDTO } from "@/lib/queries";

export function ProjectCard({ project }: { project: ProjectDTO }) {
  const { locale } = useLanguage();
  const title = locale === "ne" && project.titleNe ? project.titleNe : project.title;
  const imageUrl =
    project.coverImage || project.galleryImages?.[0]?.url || "/images/service-cladding.jpg";

  return (
    <TiltCard>
    <Link
      href={`/projects/${project.slug}`}
      className="group block relative overflow-hidden rounded-2xl border border-line bg-primary shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-92 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/25 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-white">
        <div>
          <span className="inline-block text-[10px] font-medium uppercase tracking-[0.16em] text-mist border border-white/30 px-2 py-0.5 rounded-lg mb-2">
            {project.category}
          </span>
          <h3 className="text-lg font-semibold leading-snug">{title}</h3>
          {project.location && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-mist">
              <MapPin className="h-3.5 w-3.5 text-subtle" />
              {project.location}
            </p>
          )}
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm group-hover:bg-white group-hover:text-ink transition-colors">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
    </TiltCard>
  );
}
