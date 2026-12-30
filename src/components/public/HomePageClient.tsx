"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  ShieldCheck,
  Layers,
  Wrench,
  Grid2x2,
  DoorOpen,
  Sparkles,
  PanelTop,
  Cog,
  Gem,
  Users,
  Handshake,
  MessageSquare,
  Ruler,
  Check,
  MessageCircle,
  Quote,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import type {
  PublicSettings,
  ServiceDTO,
  CategoryDTO,
  ProductDTO,
  ProjectDTO,
  TestimonialDTO,
} from "@/lib/queries";

const SERVICE_ICONS = [Grid2x2, DoorOpen, Sparkles, PanelTop, Layers, Cog];
const TRUST_ICONS = [ShieldCheck, Layers, Wrench];
const ABOUT_ICONS = [Gem, Users, Handshake];
const PROCESS_ICONS = [MessageSquare, Users, Ruler, FileText, Wrench, Check];

const FALLBACK_SERVICES_STRIP = [
  { name: "Aluminium Windows", nameNe: "आल्मुनियम झ्याल" },
  { name: "Aluminium Doors", nameNe: "आल्मुनियम ढोका" },
  { name: "Glass Work", nameNe: "ग्लास कार्य" },
  { name: "UPVC Solutions", nameNe: "UPVC समाधान" },
  { name: "Railings & Handrails", nameNe: "रेलिङ र ह्यान्डरेल" },
  { name: "Custom Fabrication", nameNe: "कस्टम फ्याब्रिकेसन" },
];

const FALLBACK_PRODUCT_CARDS = [
  {
    name: "Aluminium Windows",
    nameNe: "आल्मुनियम झ्याल",
    image: "/images/service-windows.jpg",
    href: "/products?category=aluminium-windows",
  },
  {
    name: "Sliding Doors",
    nameNe: "स्लाइडिङ ढोका",
    image: "/images/hero-aluminium.jpg",
    href: "/products?category=sliding-doors",
  },
  {
    name: "Glass Partitions",
    nameNe: "ग्लास पार्टिसन",
    image: "/images/service-partitions.jpg",
    href: "/products?category=glass-partitions",
  },
  {
    name: "Shower Glass",
    nameNe: "शावर ग्लास",
    image: "/images/service-shower.jpg",
    href: "/products?category=shower-glass",
  },
  {
    name: "UPVC Windows",
    nameNe: "UPVC झ्याल",
    image: "/images/service-windows.jpg",
    href: "/products?category=upvc-windows-and-doors",
  },
  {
    name: "Railings & Handrails",
    nameNe: "रेलिङ र ह्यान्डरेल",
    image: "/images/service-cladding.jpg",
    href: "/products?category=aluminium-railings",
  },
];

const FALLBACK_PROJECT_GALLERY = [
  { title: "Modern Facade & ACP Cladding", image: "/images/service-cladding.jpg", href: "/projects" },
  { title: "Office Glass Partitions", image: "/images/service-partitions.jpg", href: "/projects" },
  { title: "Architectural Aluminium Windows", image: "/images/service-windows.jpg", href: "/projects" },
  { title: "Modular Aluminium Kitchen", image: "/images/service-kitchen.jpg", href: "/projects" },
  { title: "Commercial Glass Entrance", image: "/images/hero-aluminium.jpg", href: "/projects" },
];

export function HomePageClient({
  settings,
  services,
  categories,
  featuredProducts,
  featuredProjects,
  testimonials,
}: {
  settings: PublicSettings;
  services: ServiceDTO[];
  categories: CategoryDTO[];
  featuredProducts: ProductDTO[];
  featuredProjects: ProjectDTO[];
  testimonials: TestimonialDTO[];
}) {
  const { t, locale } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const primarySlide = {
    image: settings.heroImageUrl || "/images/hero-aluminium.jpg",
    eyebrow: settings.heroEyebrow || "ALUMINIUM  |  GLASS  |  UPVC  |  FABRICATION",
    headline:
      locale === "ne" && settings.heroHeadlineNe
        ? settings.heroHeadlineNe
        : settings.heroHeadline || "Precision Aluminium Solutions.",
    highlight:
      locale === "ne" && settings.heroHeadlineHighlightNe
        ? settings.heroHeadlineHighlightNe
        : settings.heroHeadlineHighlight || "",
    subtext:
      locale === "ne" && settings.heroSubtextNe
        ? settings.heroSubtextNe
        : settings.heroSubtext ||
          "Premium aluminium fabrication, glass installations and architectural solutions designed for modern spaces.",
  };

  const extraSlides =
    settings.heroSlides && settings.heroSlides.length > 0
      ? settings.heroSlides.map((s) => ({
          image: s.image || "/images/service-windows.jpg",
          eyebrow: s.eyebrow || "ALUMINIUM  |  GLASS  |  UPVC  |  FABRICATION",
          headline: locale === "ne" && s.headlineNe ? s.headlineNe : s.headline,
          highlight: locale === "ne" && s.highlightNe ? s.highlightNe : s.highlight,
          subtext: locale === "ne" && s.subtextNe ? s.subtextNe : s.subtext,
        }))
      : [
          {
            image: "/images/service-windows.jpg",
            eyebrow: "SLIDING SYSTEMS  |  WINDOWS  |  DOORS",
            headline:
              locale === "ne"
                ? "आधुनिक आल्मुनियम झ्याल र"
                : "Modern Sliding Windows &",
            highlight: locale === "ne" ? "स्लाइडिङ ढोका।" : "Glass Doors.",
            subtext:
              locale === "ne"
                ? "तपाईंको घर र कार्यालयको नापअनुसार मजबुत, सफा र टिकाउ फ्रेमहरू।"
                : "Custom-fitted frames engineered for natural daylight, clean sightlines, and lasting durability.",
          },
          {
            image: "/images/service-cladding.jpg",
            eyebrow: "ACP CLADDING  |  FACADES  |  RAILINGS",
            headline:
              locale === "ne"
                ? "आकर्षक भवन फसाड र"
                : "Architectural Facades &",
            highlight: locale === "ne" ? "ACP क्ल्याडिङ।" : "ACP Cladding.",
            subtext:
              locale === "ne"
                ? "शोरुम, कार्यालय र आधुनिक भवनको बाहिरी सौन्दर्यका लागि कस्टम फ्याब्रिकेसन।"
                : "Crisp exterior aluminium cladding, louvers, and glass railings fabricated to your drawings.",
          },
        ];

  const slides = [primarySlide, ...extraSlides];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide % slides.length];

  const trustItems =
    settings.heroTrustItems && settings.heroTrustItems.length > 0
      ? settings.heroTrustItems.slice(0, 3)
      : [
          { title: "Durable & Reliable", titleNe: "टिकाउ र भरपर्दो" },
          { title: "Custom Fabrication", titleNe: "कस्टम निर्माण" },
          { title: "Professional Installation", titleNe: "दक्ष जडान" },
        ];

  // Live service strip driven directly from /admin/services
  const stripItems =
    services.length > 0
      ? services.slice(0, 6).map((s) => ({
          label: locale === "ne" && s.nameNe ? s.nameNe : s.name,
          href: "/services",
        }))
      : FALLBACK_SERVICES_STRIP.map((s) => ({
          label: locale === "ne" ? s.nameNe : s.name,
          href: "/services",
        }));

  const aboutTitle =
    locale === "ne" && settings.aboutTitleNe
      ? settings.aboutTitleNe
      : settings.aboutTitle || settings.businessName;
  const aboutBody =
    locale === "ne" && settings.aboutBodyNe ? settings.aboutBodyNe : settings.aboutBody;
  const aboutHighlights =
    settings.aboutHighlights && settings.aboutHighlights.length > 0
      ? settings.aboutHighlights.slice(0, 3)
      : [
          { title: "Quality Materials", titleNe: "गुणस्तरीय सामग्री" },
          { title: "Skilled Team", titleNe: "दक्ष टोली" },
          { title: "Customer Support", titleNe: "ग्राहक सहयोग" },
        ];

  const productCards =
    featuredProducts.length > 0
      ? featuredProducts.slice(0, 6).map((p) => ({
          name: locale === "ne" && p.nameNe ? p.nameNe : p.name,
          image: p.images?.[0]?.url || "/images/service-windows.jpg",
          href: `/products/${p.slug}`,
        }))
      : categories.length > 0
      ? categories.slice(0, 6).map((c) => ({
          name: locale === "ne" && c.nameNe ? c.nameNe : c.name,
          image: c.image || "/images/service-windows.jpg",
          href: `/products?category=${encodeURIComponent(c.slug)}`,
        }))
      : FALLBACK_PRODUCT_CARDS.map((c) => ({
          name: locale === "ne" ? c.nameNe : c.name,
          image: c.image,
          href: c.href,
        }));

  const projectCards =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 5).map((p) => ({
          title: locale === "ne" && p.titleNe ? p.titleNe : p.title,
          image: p.coverImage || "/images/service-cladding.jpg",
          href: `/projects/${p.slug}`,
        }))
      : FALLBACK_PROJECT_GALLERY;

  const processSteps =
    settings.workingProcess && settings.workingProcess.length > 0
      ? settings.workingProcess.slice(0, 6)
      : [];

  const ctaTitle =
    locale === "ne" && settings.ctaTitleNe ? settings.ctaTitleNe : settings.ctaTitle || "Need a";
  const ctaHighlight =
    locale === "ne" && settings.ctaHighlightNe
      ? settings.ctaHighlightNe
      : settings.ctaHighlight || "Custom Solution?";
  const ctaSubtitle =
    locale === "ne" && settings.ctaSubtitleNe
      ? settings.ctaSubtitleNe
      : settings.ctaSubtitle ||
        "Get a free quotation for your aluminium, glass or fabrication project today.";

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a free quotation for my project.`
  );

  return (
    <main className="bg-white">
      {/* 1. HERO CAROUSEL — deep emerald slice + vibrant orange diagonal ribbons */}
      <section className="relative w-full overflow-hidden bg-[#11322A] min-h-[470px] sm:min-h-[530px] lg:min-h-[570px] flex items-center">
        <Image
          key={currentSlide.image}
          src={currentSlide.image}
          alt={`${currentSlide.headline} ${currentSlide.highlight}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-700"
        />

        {/* Deep emerald diagonal architectural overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F2B24]/96 via-[#11322A]/86 to-[#11322A]/15 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(13,38,32,0.97) 0%, rgba(17,50,42,0.94) 41%, rgba(17,50,42,0.68) 46%, rgba(17,50,42,0.06) 46.5%, rgba(17,50,42,0.04) 100%)",
          }}
        />

        {/* Signature orange corner accent triangles */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-0 left-0 w-24 h-24 bg-[#F47A16]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute bottom-0 right-0 w-32 h-32 bg-[#F47A16]"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
        />

        {/* Carousel arrows */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
          }
          aria-label="Previous slide"
          className="hidden sm:inline-flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#11322A] shadow-md hover:bg-[#F47A16] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
          aria-label="Next slide"
          className="hidden sm:inline-flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white text-[#11322A] shadow-md hover:bg-[#F47A16] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Hero copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-16 py-14 lg:py-16">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E6EEEC]/90">
              {currentSlide.eyebrow}
            </p>

            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
              {currentSlide.headline}{" "}
              {currentSlide.highlight && (
                <span className="text-[#F47A16]">{currentSlide.highlight}</span>
              )}
            </h1>

            <p className="mt-4 max-w-md text-sm sm:text-[15.5px] leading-relaxed text-[#D8E2DF]">
              {currentSlide.subtext}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#F47A16] px-5 text-sm font-semibold text-white hover:bg-[#E06B0B] transition-colors shadow"
              >
                <span>{t.hero.exploreProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-white/60 bg-black/20 backdrop-blur-xs px-5 text-sm font-semibold text-white hover:bg-white hover:text-[#11322A] transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>{t.hero.requestQuote}</span>
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 max-w-md divide-x divide-white/25 pt-2">
              {trustItems.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className={`flex flex-col items-center text-center ${
                      idx === 0 ? "pr-3" : idx === 2 ? "pl-3" : "px-3"
                    }`}
                  >
                    <Icon className="h-5 w-5 text-white mb-1.5" />
                    <span className="text-[11px] font-medium text-[#E6EEEC]">
                      {locale === "ne" && item.titleNe ? item.titleNe : item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom carousel dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={`${slide.headline}-${idx}`}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeSlide
                  ? "bg-[#F47A16] scale-115"
                  : "bg-white/80 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 6-COLUMN LIVE SERVICE STRIP */}
      <section className="bg-[#F3F1EC] border-b border-line">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 lg:divide-x divide-line">
            {stripItems.map((item, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={`${item.label}-${idx}`}
                  href={item.href}
                  className="group flex items-center justify-center lg:justify-start gap-3 px-3 sm:px-4 py-4.5 hover:bg-white/80 transition-colors"
                >
                  <Icon className="h-7 w-7 shrink-0 text-[#11322A] group-hover:text-[#F47A16] transition-colors stroke-[1.7]" />
                  <span className="text-[12.5px] font-bold leading-tight text-[#11241F]">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="relative overflow-hidden bg-[#FAF8F5] py-12 lg:py-14 border-b border-line-soft">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left image with orange corner frame + floating badge */}
            <FadeIn className="lg:col-span-5">
              <div className="relative pb-2.5 pr-2.5">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-3/4 h-2/3 rounded-xl bg-[#F47A16]"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-white shadow-md">
                  <Image
                    src={settings.aboutImageUrl || "/images/service-windows.jpg"}
                    alt={aboutTitle}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-lg bg-[#11322A]/95 px-3.5 py-2 text-white shadow-lg border border-white/15">
                    <span className="inline-flex h-10 min-w-10 px-2 items-center justify-center rounded-md bg-[#F47A16] text-base font-extrabold leading-none">
                      {settings.aboutBadgeValue || "Janakpur"}
                    </span>
                    <span className="text-[11px] font-semibold leading-tight text-[#E6EEEC] max-w-[110px]">
                      {settings.aboutBadgeLabel || "Custom Fabrication"}
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right copy */}
            <FadeIn delay={0.05} className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#11241F]">
                <span className="h-[2px] w-7 bg-[#F47A16]" />
                <span>{t.sections.aboutEyebrow}</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#11322A]">
                {aboutTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-[#475450] whitespace-pre-line">
                {aboutBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-6">
                  {aboutHighlights.map((item, idx) => {
                    const Icon = ABOUT_ICONS[idx % ABOUT_ICONS.length];
                    return (
                      <div key={`${item.title}-${idx}`} className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F47A16]/12 text-[#F47A16]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-xs font-bold text-[#11241F] max-w-[84px] leading-tight">
                          {locale === "ne" && item.titleNe ? item.titleNe : item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/about"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-[#F47A16] px-5 text-xs font-semibold text-white hover:bg-[#E06B0B] transition-colors shadow-sm shrink-0"
                >
                  <span>{t.sections.aboutLearnMore}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. OUR PRODUCTS (6-COLUMN SHOWCASE) */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="inline-flex items-stretch overflow-hidden rounded-full shadow-xs">
              <span className="w-2.5 bg-[#F47A16]" aria-hidden="true" />
              <h2 className="bg-[#11322A] px-5 py-1.5 text-lg sm:text-xl font-extrabold tracking-tight text-white">
                {locale === "ne" ? "हाम्रा उत्पादनहरू" : "Our Products"}
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#E06B0B] hover:text-[#11322A] transition-colors shrink-0"
            >
              <span>{t.sections.viewAllProducts}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {productCards.map((card, idx) => (
              <FadeIn key={`${card.name}-${idx}`} delay={idx * 0.03}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white hover:border-[#F47A16] hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-tint">
                    <Image
                      src={card.image}
                      alt={card.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <span className="text-[12.5px] font-bold text-[#11241F] truncate">
                      {card.name}
                    </span>
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F47A16] text-white group-hover:bg-[#11322A] transition-colors">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PROJECTS (5-COLUMN PHOTO ROW) */}
      <section className="bg-white pb-10 lg:pb-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="inline-flex items-stretch overflow-hidden rounded-full shadow-xs">
              <span className="w-2.5 bg-[#F47A16]" aria-hidden="true" />
              <h2 className="bg-[#11322A] px-5 py-1.5 text-lg sm:text-xl font-extrabold tracking-tight text-white">
                {locale === "ne" ? "हाम्रा परियोजनाहरू" : "Our Projects"}
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#E06B0B] hover:text-[#11322A] transition-colors shrink-0"
            >
              <span>{t.sections.viewAllProjects}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {projectCards.map((project, idx) => (
              <FadeIn key={`${project.title}-${idx}`} delay={idx * 0.04}>
                <Link
                  href={project.href}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-tint shadow-sm"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#11322A]/85 via-[#11322A]/35 to-transparent px-3 pb-2.5 pt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs font-semibold text-white truncate">
                      {project.title}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR WORKING PROCESS */}
      {processSteps.length > 0 && (
        <section className="bg-[#FAF8F5] border-y border-line py-8 lg:py-9">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="lg:w-48 shrink-0">
                <div className="inline-block -skew-x-12 rounded-md bg-[#F47A16] px-5 py-3 shadow-sm">
                  <h2 className="skew-x-12 text-lg font-extrabold leading-tight text-white">
                    {locale === "ne" ? (
                      <>
                        हाम्रो कार्य
                        <br />
                        प्रक्रिया
                      </>
                    ) : (
                      <>
                        Our Working
                        <br />
                        Process
                      </>
                    )}
                  </h2>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-2">
                {processSteps.map((step, idx) => {
                  const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                  return (
                    <div
                      key={`${step.title}-${idx}`}
                      className="relative flex flex-col items-center text-center px-2"
                    >
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#11322A] text-white shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      {idx < processSteps.length - 1 && (
                        <ChevronRight
                          aria-hidden="true"
                          className="hidden lg:block absolute right-0 top-3.5 translate-x-1/2 h-4 w-4 text-[#F47A16]"
                        />
                      )}
                      <p className="mt-2 text-[12.5px] font-bold text-[#11241F]">
                        {locale === "ne" && step.titleNe ? step.titleNe : step.title}
                      </p>
                      <p className="text-[11px] text-[#5D6864]">
                        {locale === "ne" && step.subtitleNe
                          ? step.subtitleNe
                          : step.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS (only rendered when admin-approved testimonials exist) */}
      {testimonials.length > 0 && (
        <section className="py-12 bg-white border-b border-line-soft">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#11322A] mb-6">
              {t.sections.testimonialsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((item) => {
                const quote = locale === "ne" && item.quoteNe ? item.quoteNe : item.quote;
                return (
                  <div
                    key={item._id}
                    className="rounded-xl border border-line bg-tint p-6 flex flex-col"
                  >
                    <Quote className="h-5 w-5 text-[#F47A16] mb-3" />
                    <p className="text-sm text-[#11241F] leading-relaxed flex-1">
                      “{quote}”
                    </p>
                    <div className="mt-4 pt-3 border-t border-line">
                      <p className="text-sm font-semibold text-[#11241F]">
                        {item.customerName}
                      </p>
                      {(item.roleOrLocation || item.projectType) && (
                        <p className="text-xs text-[#5D6864] mt-0.5">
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

      {/* 7. NEED A CUSTOM SOLUTION? CTA BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#174137] via-[#11322A] to-[#0E2822] text-white border-t border-white/10">
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -left-8 inset-y-0 w-72 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(125deg, #ffffff 0%, #9ca3af 18%, #11322a 32%, #e5e7eb 45%, #174137 60%, #d1d5db 75%, transparent 76%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="lg:pl-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {ctaTitle}{" "}
              <span className="text-[#F47A16]">{ctaHighlight}</span>
            </h2>
            <p className="mt-1.5 text-sm text-[#D8E2DF]">{ctaSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/quote"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#F47A16] px-6 text-sm font-semibold text-white hover:bg-[#E06B0B] transition-colors shadow"
            >
              <span>{t.sections.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#25D366] px-6 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors shadow"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{t.sections.ctaWhatsApp}</span>
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#25D366] px-6 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors shadow"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>{t.nav.contact}</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
