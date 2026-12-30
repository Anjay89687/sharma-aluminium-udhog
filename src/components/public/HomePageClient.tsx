"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck, Ruler, Layers, HeadphonesIcon, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import { ProductCard } from "./ProductCard";
import { ProjectCard } from "./ProjectCard";
import type {
  PublicSettings,
  ServiceDTO,
  ProductDTO,
  ProjectDTO,
  TestimonialDTO,
} from "@/lib/queries";

const FALLBACK_SERVICES = [
  {
    name: "Aluminium Windows & Doors",
    nameNe: "आल्मुनियम झ्याल र ढोका",
    shortDescription:
      "Custom sliding, casement, and fixed aluminium frames fabricated to exact openings.",
    shortDescriptionNe: "तपाईंको नापअनुसार तयार पारिने स्लाइडिङ, केसमेन्ट र फिक्स्ड आल्मुनियम फ्रेमहरू।",
    image: "/images/service-windows.jpg",
  },
  {
    name: "Glass Partitions & Office Glazing",
    nameNe: "ग्लास पार्टिसन र अफिस ग्लेजिङ",
    shortDescription:
      "Modern aluminium-framed and frameless glass partitions for offices and showrooms.",
    shortDescriptionNe: "कार्यालय र शोरुमका लागि आधुनिक ग्लास पार्टिसन समाधान।",
    image: "/images/service-partitions.jpg",
  },
  {
    name: "ACP Cladding & Railings",
    nameNe: "ACP क्ल्याडिङ र रेलिङ",
    shortDescription:
      "Architectural exterior ACP cladding, structural louvers, and glass balcony railings.",
    shortDescriptionNe: "भवन बाहिरी भागका लागि ACP क्ल्याडिङ, लुभर्स र बालकोनी रेलिङ।",
    image: "/images/service-cladding.jpg",
  },
  {
    name: "Aluminium Kitchen Cabinets",
    nameNe: "आल्मुनियम किचेन क्याबिनेट",
    shortDescription:
      "Moisture-resistant anodized aluminium modular kitchen cabinet systems.",
    shortDescriptionNe: "टिकाउ र पानी नबिग्रिने आधुनिक आल्मुनियम किचेन क्याबिनेट।",
    image: "/images/service-kitchen.jpg",
  },
  {
    name: "Shower Glass Enclosures",
    nameNe: "शावर ग्लास इन्क्लोजर",
    shortDescription:
      "Minimalist tempered glass shower partitions with corrosion-resistant hardware.",
    shortDescriptionNe: "बाथरूमका लागि आधुनिक टेम्पर्ड शावर ग्लास इन्क्लोजर।",
    image: "/images/service-shower.jpg",
  },
  {
    name: "UPVC & Custom Fabrication",
    nameNe: "UPVC र कस्टम फ्याब्रिकेसन",
    shortDescription:
      "UPVC window systems, steel fabrication, handrails, and custom architectural works.",
    shortDescriptionNe: "UPVC झ्याल-ढोका, स्टील फ्याब्रिकेसन र कस्टम आर्किटेक्चरल कार्य।",
    image: "/images/hero-aluminium.jpg",
  },
];

const WHY_ICONS = [ShieldCheck, Ruler, Layers, HeadphonesIcon];

export function HomePageClient({
  settings,
  services,
  featuredProducts,
  featuredProjects,
  testimonials,
}: {
  settings: PublicSettings;
  services: ServiceDTO[];
  featuredProducts: ProductDTO[];
  featuredProjects: ProjectDTO[];
  testimonials: TestimonialDTO[];
}) {
  const { t, locale } = useLanguage();

  const heroHeadline =
    locale === "ne" && settings.heroHeadlineNe
      ? settings.heroHeadlineNe
      : settings.heroHeadline || t.hero.headline;
  const heroSubtext =
    locale === "ne" && settings.heroSubtextNe
      ? settings.heroSubtextNe
      : settings.heroSubtext || t.hero.subtext;
  const aboutTitle =
    locale === "ne" && settings.aboutTitleNe
      ? settings.aboutTitleNe
      : settings.aboutTitle || t.sections.aboutTitle;
  const aboutBody =
    locale === "ne" && settings.aboutBodyNe ? settings.aboutBodyNe : settings.aboutBody;

  const displayServices = services.length > 0 ? services.slice(0, 6) : FALLBACK_SERVICES;
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a quotation for my project.`
  );

  return (
    <main>
      {/* SECTION 2: HERO */}
      <section className="relative min-h-[84vh] w-full flex items-center bg-[#111111] overflow-hidden">
        <Image
          src={settings.heroImageUrl || "/images/hero-aluminium.jpg"}
          alt="Modern architectural aluminium and glass facade"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/62 to-black/28" />
        <div className="absolute inset-0 arch-grid pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#A7A9AC]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E5E7EB]">
                {settings.heroEyebrow || t.hero.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
              {heroHeadline}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#E5E7EB]/90 leading-relaxed max-w-xl">
              {heroSubtext}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-white px-7 text-sm font-semibold text-[#111111] hover:bg-[#E5E7EB] transition-colors"
              >
                {t.hero.exploreProducts}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-white/45 bg-black/25 backdrop-blur-sm px-7 text-sm font-medium text-white hover:bg-white hover:text-[#111111] transition-colors"
              >
                {t.hero.requestQuote}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-[1px] metallic-hairline" />
      </section>

      {/* SECTION 3: ABOUT */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DADDE1] bg-[#F7F7F7]">
                <Image
                  src={settings.aboutImageUrl || "/images/service-windows.jpg"}
                  alt="Aluminium sliding windows and glass installation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
                {t.sections.aboutEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] leading-tight">
                {aboutTitle}
              </h2>
              <div className="mt-5 h-[2px] w-14 bg-[#111111]" />
              <p className="mt-6 text-base text-[#52555A] leading-relaxed whitespace-pre-line">
                {aboutBody}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#111111] px-6 text-sm font-medium text-white hover:bg-[#242424] transition-colors"
                >
                  {t.sections.aboutLearnMore}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-[#DADDE1] px-6 text-sm font-medium text-[#111111] hover:border-[#111111] transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES */}
      <section className="py-20 lg:py-28 bg-[#F7F7F7] border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
                {t.sections.servicesEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                {t.sections.servicesTitle}
              </h2>
              <p className="mt-3 text-base text-[#52555A]">
                {t.sections.servicesSubtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:underline underline-offset-4 shrink-0"
            >
              {t.sections.learnMore}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, idx) => {
              const sName =
                locale === "ne" && service.nameNe ? service.nameNe : service.name;
              const sDesc =
                locale === "ne" && service.shortDescriptionNe
                  ? service.shortDescriptionNe
                  : service.shortDescription;
              return (
                <FadeIn key={sName} delay={idx * 0.05}>
                  <div className="group h-full flex flex-col rounded-sm border border-[#DADDE1] bg-white overflow-hidden transition-all duration-300 hover:border-[#111111]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5E7EB]">
                      <Image
                        src={service.image || "/images/service-windows.jpg"}
                        alt={sName}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold text-[#111111]">{sName}</h3>
                      <p className="mt-2.5 text-sm text-[#52555A] leading-relaxed flex-1">
                        {sDesc}
                      </p>
                      <Link
                        href="/services"
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] group-hover:translate-x-1 transition-transform"
                      >
                        {t.sections.learnMore}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
                {t.sections.productsEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                {t.sections.productsTitle}
              </h2>
              <p className="mt-3 text-base text-[#52555A]">
                {t.sections.productsSubtitle}
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#DADDE1] px-5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#111111] transition-colors shrink-0"
            >
              {t.sections.viewAllProducts}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </FadeIn>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-dashed border-[#DADDE1] bg-[#F7F7F7] px-8 py-14 text-center">
              <p className="text-base font-medium text-[#111111]">
                {t.products.noProducts}
              </p>
              <p className="mt-2 text-sm text-[#52555A] max-w-lg mx-auto">
                Featured products published from MongoDB via the Admin Dashboard appear here dynamically.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-sm bg-[#111111] px-5 text-xs font-medium text-white hover:bg-[#242424]"
              >
                {t.sections.viewAllProducts}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-[#111111] text-white relative overflow-hidden">
        <div className="absolute inset-0 arch-grid pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
              {t.sections.whyEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {t.sections.whyTitle}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings.whyChooseUs.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              const title = locale === "ne" && item.titleNe ? item.titleNe : item.title;
              const desc =
                locale === "ne" && item.descriptionNe
                  ? item.descriptionNe
                  : item.description;
              return (
                <FadeIn key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-sm border border-[#242424] bg-[#181818]/90 p-7 hover:border-[#A7A9AC]/60 transition-colors">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#A7A9AC]/40 text-[#E5E7EB] mb-6">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{title}</h3>
                    <p className="mt-2.5 text-sm text-[#A7A9AC] leading-relaxed">{desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: FEATURED PROJECTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
                {t.sections.projectsEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                {t.sections.projectsTitle}
              </h2>
              <p className="mt-3 text-base text-[#52555A]">
                {t.sections.projectsSubtitle}
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#DADDE1] px-5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#111111] transition-colors shrink-0"
            >
              {t.sections.viewAllProjects}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </FadeIn>

          {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-dashed border-[#DADDE1] bg-[#F7F7F7] px-8 py-14 text-center">
              <p className="text-sm text-[#52555A]">{t.projects.noProjects}</p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 8: WORKING PROCESS */}
      <section className="py-20 lg:py-28 bg-[#F7F7F7] border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
              {t.sections.processEyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
              {t.sections.processTitle}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.process.map((step, idx) => (
              <FadeIn key={step.step} delay={idx * 0.05}>
                <div className="h-full rounded-sm border border-[#DADDE1] bg-white p-7">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-semibold text-[#A7A9AC] tabular-nums">
                      {step.step}
                    </span>
                    <span className="h-[1px] flex-1 ml-4 bg-[#E5E7EB]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#111111]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#52555A] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS (ONLY ADMIN-APPROVED) */}
      {testimonials.length > 0 && (
        <section className="py-20 lg:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="max-w-2xl mb-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-3">
                {t.sections.testimonialsEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
                {t.sections.testimonialsTitle}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((item) => {
                const quote = locale === "ne" && item.quoteNe ? item.quoteNe : item.quote;
                return (
                  <div
                    key={item._id}
                    className="rounded-sm border border-[#DADDE1] bg-[#F7F7F7] p-7 flex flex-col"
                  >
                    <Quote className="h-6 w-6 text-[#A7A9AC] mb-4" />
                    <p className="text-sm text-[#242424] leading-relaxed flex-1">
                      “{quote}”
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#DADDE1]">
                      <p className="text-sm font-semibold text-[#111111]">
                        {item.customerName}
                      </p>
                      {(item.roleOrLocation || item.projectType) && (
                        <p className="text-xs text-[#52555A] mt-0.5">
                          {[item.projectType, item.roleOrLocation].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 10: QUOTATION CTA */}
      <section className="py-20 lg:py-24 bg-[#111111] text-white relative overflow-hidden">
        <div className="absolute inset-0 arch-grid pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-[1px] metallic-hairline" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {t.sections.ctaTitle}
            </h2>
            <p className="mt-4 text-base text-[#A7A9AC] max-w-2xl mx-auto">
              {t.sections.ctaSubtitle}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/quote"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-white px-8 text-sm font-semibold text-[#111111] hover:bg-[#E5E7EB] transition-colors"
              >
                {t.sections.ctaButton}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-[#A7A9AC]/60 px-8 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.sections.ctaWhatsApp}
                </a>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
