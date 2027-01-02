import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Ruler, Layers, HeadphonesIcon } from "lucide-react";
import { getPublicSettings } from "@/lib/queries";
import { LeadershipSection } from "@/components/public/LeadershipSection";
import { BlueprintReveal, FadeIn, ParallaxImage, StaggerGrid, StaggerItem } from "@/components/public/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sharma Aluminium Udhyog — architectural aluminium fabrication and glass solutions in Janakpur, Madhesh Province, Nepal.",
  alternates: { canonical: "/about" },
};

const ICONS = [ShieldCheck, Ruler, Layers, HeadphonesIcon];

export default async function AboutPage() {
  const settings = await getPublicSettings();

  return (
    <main className="bg-background">
      <section className="surface-deep text-white py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 glass-sheen pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">
            About Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {settings.aboutTitle}
          </h1>
          <p className="mt-4 text-base text-mist/85 max-w-2xl">
            {settings.city}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <BlueprintReveal direction="left" className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-tint">
              <ParallaxImage
                src={settings.aboutImageUrl || "/images/service-windows.jpg"}
                alt={settings.businessName}
                className="h-full w-full"
                offset={20}
              />
            </div>
          </BlueprintReveal>
          <FadeIn delay={0.08} className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
              {settings.businessName}
            </h2>
            <p className="text-base text-body leading-relaxed whitespace-pre-line">
              {settings.aboutBody}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line px-6 text-sm font-medium text-ink hover:border-primary"
              >
                Request a Quote
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <LeadershipSection leaders={settings.leaders} />

      <section className="py-12 sm:py-20 bg-tint border-t border-line-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-ink mb-12">
            Our Focus
          </h2>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings.whyChooseUs.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-2xl border border-line bg-white p-7"
                >
                  <Icon className="h-6 w-6 text-[#FF6800] mb-4" />
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-body leading-relaxed">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </main>
  );
}
