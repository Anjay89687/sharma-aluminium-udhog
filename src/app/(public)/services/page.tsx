import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getPublishedServices } from "@/lib/queries";
import { BlueprintReveal, FadeIn } from "@/components/public/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aluminium fabrication, window & door installations, glass partitions, shower enclosures, ACP cladding, kitchen cabinets, and UPVC works in Janakpur, Nepal.",
  alternates: { canonical: "/services" },
};

const DEFAULT_SERVICES = [
  {
    name: "Aluminium Windows & Doors",
    shortDescription:
      "Custom sliding, casement, and fixed aluminium window and door systems fabricated to exact openings.",
    description:
      "We measure, fabricate, and install architectural aluminium windows and doors tailored for residences, offices, and commercial storefronts.",
    image: "/images/service-windows.jpg",
    features: ["Sliding & casement profiles", "Custom colour finishes", "On-site measurement & fitting"],
  },
  {
    name: "Glass Partitions & Office Glazing",
    shortDescription:
      "Modern aluminium-framed and frameless tempered glass partitions for workplaces and showrooms.",
    description:
      "Clean glass cabin partitions, meeting room fronts, and commercial glazing installed with brushed silver or matte black aluminium channels.",
    image: "/images/service-partitions.jpg",
    features: ["Office cabin partitions", "Tempered glass doors", "Acoustic gasket detailing"],
  },
  {
    name: "ACP Cladding & Exterior Facades",
    shortDescription:
      "Architectural Aluminium Composite Panel cladding, louvers, and glass balcony railings.",
    description:
      "Exterior facade panelling, handrails, and railing systems fabricated for clean architectural lines and weather durability.",
    image: "/images/service-cladding.jpg",
    features: ["Exterior ACP panelling", "Aluminium & glass railings", "Handrail systems"],
  },
  {
    name: "Aluminium Kitchen Cabinets",
    shortDescription:
      "Moisture-resistant anodized aluminium modular kitchen cabinet systems.",
    description:
      "Durable, easy-to-clean kitchen cabinetry fabricated with aluminium framing, glass upper displays, and custom compartment layouts.",
    image: "/images/service-kitchen.jpg",
    features: ["Moisture-resistant structure", "Glass display cabinets", "Custom layout planning"],
  },
  {
    name: "Shower Glass Enclosures",
    shortDescription:
      "Minimalist tempered glass shower partitions with corrosion-resistant hardware.",
    description:
      "Clean wet/dry separation for modern bathrooms using frameless or semi-framed tempered glass and precision sealing.",
    image: "/images/service-shower.jpg",
    features: ["Frameless & framed options", "Water-seal detailing", "Brushed & matte hardware"],
  },
  {
    name: "UPVC & Custom Fabrication",
    shortDescription:
      "UPVC window systems, steel fabrication, and bespoke architectural metalwork.",
    description:
      "Project-specific fabrication built around your drawings, site clearances, and interior/exterior requirements.",
    image: "/images/hero-aluminium.jpg",
    features: ["UPVC windows & doors", "Steel fabrication", "Custom fabrication builds"],
  },
];

export default async function ServicesPage() {
  const dbServices = await getPublishedServices();
  const list = dbServices.length > 0 ? dbServices : DEFAULT_SERVICES;

  return (
    <main className="bg-background">
      <section className="surface-deep text-white py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 glass-sheen pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">
            Services
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Fabrication & Installation Services
          </h1>
          <p className="mt-3 text-base text-mist/85 max-w-2xl">
            Complete aluminium, glass, UPVC, and interior/exterior fabrication tailored to your
            project dimensions.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
          {list.map((service, idx) => (
            <div
              key={service.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 sm:pb-16 border-b border-line-soft last:border-b-0 last:pb-0"
            >
              <BlueprintReveal
                direction={idx % 2 === 1 ? "right" : "left"}
                className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-tint">
                  <Image
                    src={service.image || "/images/service-windows.jpg"}
                    alt={service.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </BlueprintReveal>
              <FadeIn
                delay={0.08}
                className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <span className="text-xs font-semibold text-subtle tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
                  {service.name}
                </h2>
                <p className="text-base text-body leading-relaxed">
                  {service.description || service.shortDescription}
                </p>
                {service.features?.length > 0 && (
                  <ul className="space-y-2 pt-2">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm text-ink">
                        <Check className="h-4 w-4 text-ink shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="pt-4">
                  <Link
                    href={`/quote?category=${encodeURIComponent(service.name)}`}
                    className="inline-flex h-12 sm:h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
                  >
                    Request a Quotation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
