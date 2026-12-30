"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Tag, MessageCircle, ArrowUpRight, Maximize2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl, formatDate } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { ProjectCard } from "./ProjectCard";
import type { ProjectDTO, PublicSettings } from "@/lib/queries";

export function ProjectDetailClient({
  project,
  related,
  settings,
}: {
  project: ProjectDTO;
  related: ProjectDTO[];
  settings: PublicSettings;
}) {
  const { t, locale } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const title = locale === "ne" && project.titleNe ? project.titleNe : project.title;
  const description =
    locale === "ne" && project.descriptionNe ? project.descriptionNe : project.description;

  const images = [
    ...(project.coverImage ? [{ url: project.coverImage, alt: title }] : []),
    ...(project.galleryImages || []).map((g) => ({ url: g.url, alt: g.alt || title })),
  ];

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I saw your project "${project.title}" and would like to inquire about similar work.`
  );

  return (
    <div>
      <nav className="mb-8 text-xs text-[#52555A] flex items-center gap-2">
        <Link href="/" className="hover:text-[#111111]">
          {t.nav.home}
        </Link>
        <span>/</span>
        <Link href="/projects" className="hover:text-[#111111]">
          {t.nav.projects}
        </Link>
        <span>/</span>
        <span className="text-[#111111] font-medium">{title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
        <div className="lg:col-span-8">
          {images[0] && (
            <div
              onClick={() => setLightboxIdx(0)}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DADDE1] bg-[#111111] cursor-zoom-in"
            >
              <Image
                src={images[0].url}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-sm border border-[#DADDE1] bg-[#F7F7F7] p-7">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7A9AC]">
              {project.category}
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#111111]">
              {title}
            </h1>
            <dl className="mt-6 space-y-4 text-sm border-t border-[#DADDE1] pt-5">
              <div className="flex items-center gap-3">
                <Tag className="h-4 w-4 text-[#A7A9AC]" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#52555A]">
                    {t.projects.category}
                  </dt>
                  <dd className="font-medium text-[#111111]">{project.category}</dd>
                </div>
              </div>
              {project.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#A7A9AC]" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#52555A]">
                      {t.projects.location}
                    </dt>
                    <dd className="font-medium text-[#111111]">{project.location}</dd>
                  </div>
                </div>
              )}
              {project.completionDate && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-[#A7A9AC]" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#52555A]">
                      {t.projects.completedOn}
                    </dt>
                    <dd className="font-medium text-[#111111]">
                      {formatDate(project.completionDate)}
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-8 space-y-3">
            <Link
              href={`/quote?category=${encodeURIComponent(project.category)}`}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#111111] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#242424]"
            >
              {t.projects.inquireProject}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#111111] bg-white text-xs font-semibold uppercase tracking-wider text-[#111111] hover:bg-[#E5E7EB]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.products.whatsappInquiry}
              </a>
            )}
          </div>
        </div>
      </div>

      {description && (
        <div className="max-w-3xl mb-14">
          <p className="text-base text-[#52555A] leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>
      )}

      {images.length > 1 && (
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-[#111111] mb-6">{t.projects.gallery}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#DADDE1] bg-[#F7F7F7] cursor-zoom-in"
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="pt-12 border-t border-[#E5E7EB]">
          <h2 className="text-xl font-semibold text-[#111111] mb-6">
            {t.projects.relatedProjects}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
        </section>
      )}

      <Lightbox
        images={images.map((img) => ({ url: img.url, title: img.alt }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </div>
  );
}
