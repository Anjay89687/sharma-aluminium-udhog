import type { Metadata } from "next";
import { getPublishedGallery } from "@/lib/queries";
import { GalleryClient } from "@/components/public/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Architectural aluminium profiles, sliding glass systems, office partitions, cladding, and interior finishes gallery.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getPublishedGallery();

  return (
    <main className="bg-background">
      <section className="surface-deep text-white py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 glass-sheen pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">
            Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Gallery</h1>
          <p className="mt-3 text-base text-mist/85 max-w-2xl">
            Click any image to inspect details in fullscreen view.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient items={items} />
        </div>
      </section>
    </main>
  );
}
