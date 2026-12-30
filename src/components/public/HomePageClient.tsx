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
  Wrench,
  Award,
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

const SERVICE_STRIP_ITEMS = [
  {
    Icon: Grid2x2,
    title: "Aluminium Windows",
    titleNe: "आल्मुनियम झ्याल",
    subtitle: "Modern & Long Lasting",
    subtitleNe: "आधुनिक र टिकाउ",
    href: "/products?category=aluminium-windows",
  },
  {
    Icon: DoorOpen,
    title: "Aluminium Doors",
    titleNe: "आल्मुनियम ढोका",
    subtitle: "Strong & Elegant",
    subtitleNe: "मजबुत र आकर्षक",
    href: "/products?category=aluminium-doors",
  },
  {
    Icon: Sparkles,
    title: "Glass Work",
    titleNe: "ग्लास कार्य",
    subtitle: "Clear & Modern Look",
    subtitleNe: "सफा र आधुनिक लुक",
    href: "/products?category=glass-work",
  },
  {
    Icon: PanelTop,
    title: "UPVC Solutions",
    titleNe: "UPVC समाधान",
    subtitle: "Energy Efficient",
    subtitleNe: "ऊर्जा बचत गर्ने",
    href: "/products?category=upvc-windows-and-doors",
  },
  {
    Icon: Cog,
    title: "Custom Fabrication",
    titleNe: "कस्टम फ्याब्रिकेसन",
    subtitle: "As Per Your Requirement",
    subtitleNe: "तपाईंको आवश्यकताअनुसार",
    href: "/quote",
  },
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
  {
    title: "Modern Facade & ACP Cladding",
    image: "/images/service-cladding.jpg",
    href: "/projects",
  },
  {
    title: "Office Glass Partitions",
    image: "/images/service-partitions.jpg",
    href: "/projects",
  },
  {
    title: "Architectural Aluminium Windows",
    image: "/images/service-windows.jpg",
    href: "/projects",
  },
  {
    title: "Modular Aluminium Kitchen",
    image: "/images/service-kitchen.jpg",
    href: "/projects",
  },
  {
    title: "Commercial Glass Entrance",
    image: "/images/hero-aluminium.jpg",
    href: "/projects",
  },
];

const PROCESS_STEPS = [
  {
    Icon: MessageSquare,
    title: "1. Inquiry",
    titleNe: "१. सोधपुछ",
    subtitle: "Share Your Requirement",
    subtitleNe: "आवश्यकता पठाउनुहोस्",
  },
  {
    Icon: Users,
    title: "2. Discussion",
    titleNe: "२. छलफल",
    subtitle: "Project & Design",
    subtitleNe: "प्रोजेक्ट र डिजाइन",
  },
  {
    Icon: Ruler,
    title: "3. Measurement",
    titleNe: "३. नापजाँच",
    subtitle: "On-Site / As Needed",
    subtitleNe: "साइटमा नाप",
  },
  {
    Icon: FileText,
    title: "4. Quotation",
    titleNe: "४. कोटेशन",
    subtitle: "Get Best Estimate",
    subtitleNe: "सही अनुमान प्राप्त गर्नुहोस्",
  },
  {
    Icon: Wrench,
    title: "5. Fabrication",
    titleNe: "५. निर्माण",
    subtitle: "In Our Workshop",
    subtitleNe: "हाम्रो वर्कशपमा",
  },
  {
    Icon: Check,
    title: "6. Installation",
    titleNe: "६. जडान",
    subtitle: "Professional Setup",
    subtitleNe: "व्यावसायिक जडान",
  },
];

export function HomePageClient({
  settings,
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

  const heroHeadline =
    locale === "ne" && settings.heroHeadlineNe
      ? settings.heroHeadlineNe
      : settings.heroHeadline || "Precision Aluminium Solutions. Built to Last.";
  const heroSubtext =
    locale === "ne" && settings.heroSubtextNe
      ? settings.heroSubtextNe
      : settings.heroSubtext ||
        "Premium aluminium fabrication, glass installations and architectural solutions designed for modern spaces.";
  const aboutTitle =
    locale === "ne" && settings.aboutTitleNe
      ? settings.aboutTitleNe
      : settings.businessName || "Sharma Aluminium Udhog";
  const aboutBody =
    locale === "ne" && settings.aboutBodyNe
      ? settings.aboutBodyNe
      : settings.aboutBody ||
        "A trusted name in aluminium fabrication and glass solutions in Janakpur. We provide high-quality aluminium, glass, UPVC and custom fabrication works for residential, commercial and industrial projects.";

  const slides = [
    {
      image: settings.heroImageUrl || "/images/hero-aluminium.jpg",
      eyebrow: "ALUMINIUM  |  GLASS  |  UPVC  |  FABRICATION",
      headline: heroHeadline,
      subtext: heroSubtext,
    },
    {
      image: "/images/service-windows.jpg",
      eyebrow: "SLIDING SYSTEMS  |  WINDOWS  |  DOORS",
      headline:
        locale === "ne"
          ? "आधुनिक आल्मुनियम झ्याल र स्लाइडिङ ढोका।"
          : "Modern Sliding Windows & Glass Doors.",
      subtext:
        locale === "ne"
          ? "तपाईंको घर र कार्यालयको नापअनुसार मजबुत, सफा र टिकाउ फ्रेमहरू।"
          : "Custom-fitted frames engineered for natural daylight, clean sightlines, and long-term durability.",
    },
    {
      image: "/images/service-cladding.jpg",
      eyebrow: "ACP CLADDING  |  FACADES  |  RAILINGS",
      headline:
        locale === "ne"
          ? "व्यावसायिक भवनका लागि आकर्षक फसाड र क्ल्याडिङ।"
          : "Architectural Facades & ACP Cladding.",
      subtext:
        locale === "ne"
          ? "शोरुम, कार्यालय र आधुनिक भवनको बाहिरी सौन्दर्यका लागि कस्टम फ्याब्रिकेसन।"
          : "Crisp exterior aluminium cladding, louvers, and glass railings fabricated to your drawings.",
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];

  // Product showcase: prefer featured products, else active categories, else curated fallback cards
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

  // Project showcase: prefer featured projects, else architectural image strip linking to /projects
  const projectCards =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 5).map((p) => ({
          title: locale === "ne" && p.titleNe ? p.titleNe : p.title,
          image: p.coverImage || "/images/service-cladding.jpg",
          href: `/projects/${p.slug}`,
        }))
      : FALLBACK_PROJECT_GALLERY;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a free quotation for my project.`
  );

  return (
    <main className="bg-white">
      {/* 1. FULL-BLEED HERO CAROUSEL */}
      <section className="relative w-full overflow-hidden bg-[#111214] min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center">
        {/* Background photo */}
        <Image
          key={currentSlide.image}
          src={currentSlide.image}
          alt={currentSlide.headline}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-700"
        />

        {/* Diagonal dark architectural overlay matching the reference */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0D10]/95 via-[#0C0D10]/80 to-[#0C0D10]/15 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(12,13,16,0.96) 0%, rgba(12,13,16,0.92) 39%, rgba(12,13,16,0.68) 49%, rgba(12,13,16,0.12) 66%, rgba(12,13,16,0.05) 100%)",
          }}
        />

        {/* Left / Right carousel arrows */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
          }
          aria-label="Previous slide"
          className="hidden sm:inline-flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#111214] shadow hover:bg-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
          aria-label="Next slide"
          className="hidden sm:inline-flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#111214] shadow hover:bg-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Hero copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-14 py-14 lg:py-16">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E5E7EB]/90">
              {currentSlide.eyebrow}
            </p>

            <h1 className="mt-4 text-3xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-white">
              {currentSlide.headline}
            </h1>

            <p className="mt-4 max-w-md text-sm sm:text-[15.5px] leading-relaxed text-[#D6DAE0]">
              {currentSlide.subtext}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-[#111214] hover:bg-[#F3F4F6] transition-colors shadow"
              >
                <span>{t.hero.exploreProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-white/60 bg-black/25 backdrop-blur-xs px-5 text-sm font-semibold text-white hover:bg-white hover:text-[#111214] transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>{t.hero.requestQuote}</span>
              </Link>
            </div>

            {/* 3 inline trust highlights */}
            <div className="mt-9 grid grid-cols-3 max-w-md divide-x divide-white/25 pt-2">
              <div className="flex flex-col items-center text-center pr-3">
                <ShieldCheck className="h-5 w-5 text-white mb-1.5" />
                <span className="text-[11px] font-medium text-[#E5E7EB]">
                  {locale === "ne" ? "टिकाउ र भरपर्दो" : "Durable & Reliable"}
                </span>
              </div>
              <div className="flex flex-col items-center text-center px-3">
                <Wrench className="h-5 w-5 text-white mb-1.5" />
                <span className="text-[11px] font-medium text-[#E5E7EB]">
                  {locale === "ne" ? "कस्टम निर्माण" : "Custom Fabrication"}
                </span>
              </div>
              <div className="flex flex-col items-center text-center pl-3">
                <Award className="h-5 w-5 text-white mb-1.5" />
                <span className="text-[11px] font-medium text-[#E5E7EB]">
                  {locale === "ne" ? "दक्ष जडान" : "Professional Installation"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom carousel dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.eyebrow}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full border border-white transition-all cursor-pointer ${
                idx === activeSlide ? "bg-white scale-110" : "bg-transparent opacity-75 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. 5-COLUMN SERVICE HIGHLIGHT STRIP */}
      <section className="bg-white border-b border-line">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 lg:divide-x divide-line-soft">
            {SERVICE_STRIP_ITEMS.map(({ Icon, title, titleNe, subtitle, subtitleNe, href }) => (
              <Link
                key={title}
                href={href}
                className="group flex items-center gap-3.5 px-3 sm:px-4 py-5 hover:bg-tint/70 transition-colors"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-white text-[#111214] group-hover:bg-[#111214] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-[#111214] truncate">
                    {locale === "ne" ? titleNe : title}
                  </p>
                  <p className="text-[11.5px] text-[#5F656E] truncate">
                    {locale === "ne" ? subtitleNe : subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT US 3-COLUMN BENTO */}
      <section className="bg-white py-10 lg:py-12 border-b border-line-soft">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left image card with floating badge */}
            <FadeIn className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-tint shadow-sm">
                <Image
                  src={settings.aboutImageUrl || "/images/service-windows.jpg"}
                  alt="Aluminium window and door fabrication"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded-lg bg-[#111214]/90 backdrop-blur-xs px-4 py-2.5 text-white border border-white/15 shadow-lg">
                  <p className="text-lg font-extrabold leading-none">
                    {locale === "ne" ? "जनकपुर" : "Janakpur"}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#D6DAE0]">
                    {locale === "ne" ? "कस्टम फ्याब्रिकेसन" : "Madhesh Province, Nepal"}
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Center copy */}
            <FadeIn delay={0.05} className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#3F444C]">
                <span>{t.sections.aboutEyebrow}</span>
                <span className="h-[1px] w-8 bg-[#111214]/40" />
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111214]">
                {aboutTitle}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4B5058]">
                {aboutBody}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-[11.5px] font-semibold text-[#111214]">
                  <span className="inline-flex items-center gap-1.5">
                    <Gem className="h-4.5 w-4.5 text-[#111214]" />
                    <span className="leading-tight">
                      {locale === "ne" ? "गुणस्तरीय\nसामग्री" : "Quality Materials"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4.5 w-4.5 text-[#111214]" />
                    <span className="leading-tight">
                      {locale === "ne" ? "दक्ष टोली" : "Skilled Team"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Handshake className="h-4.5 w-4.5 text-[#111214]" />
                    <span className="leading-tight">
                      {locale === "ne" ? "ग्राहक सहयोग" : "Customer Support"}
                    </span>
                  </span>
                </div>

                <Link
                  href="/about"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-[#111214] px-5 text-xs font-semibold text-white hover:bg-[#26292E] transition-colors shrink-0"
                >
                  <span>{t.sections.aboutLearnMore}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </FadeIn>

            {/* Right secondary image */}
            <FadeIn delay={0.1} className="lg:col-span-3 hidden lg:block">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-tint shadow-sm">
                <Image
                  src="/images/service-shower.jpg"
                  alt="Glass shower enclosure and architectural interior glass"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. OUR PRODUCTS (6-COLUMN SHOWCASE) */}
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111214]">
                {locale === "ne" ? "हाम्रा उत्पादनहरू" : "Our Products"}
              </h2>
              <span className="hidden sm:block h-[1px] w-10 bg-[#111214]/40" />
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#111214] hover:underline underline-offset-4 shrink-0"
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
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white hover:border-[#111214] hover:shadow-md transition-all"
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
                    <span className="text-[12.5px] font-bold text-[#111214] truncate">
                      {card.name}
                    </span>
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tint-strong text-[#111214] group-hover:bg-[#111214] group-hover:text-white transition-colors">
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
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111214]">
                {locale === "ne" ? "हाम्रा परियोजनाहरू" : "Our Projects"}
              </h2>
              <span className="hidden sm:block h-[1px] w-10 bg-[#111214]/40" />
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#111214] hover:underline underline-offset-4 shrink-0"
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
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pb-2.5 pt-8 opacity-0 group-hover:opacity-100 transition-opacity">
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

      {/* 6. OUR WORKING PROCESS (6 CONNECTED STEPS) */}
      <section className="bg-[#F5F6F8] border-y border-line py-8 lg:py-9">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <h2 className="text-xl font-extrabold leading-tight tracking-tight text-[#111214] lg:w-44 shrink-0">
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

            <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-2">
              {PROCESS_STEPS.map(({ Icon, title, titleNe, subtitle, subtitleNe }, idx) => (
                <div key={title} className="relative flex flex-col items-center text-center px-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-line text-[#111214] shadow-xs">
                    <Icon className="h-5 w-5" />
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block absolute right-0 top-3.5 translate-x-1/2 h-4 w-4 text-[#8E95A0]"
                    />
                  )}
                  <p className="mt-2 text-[12.5px] font-bold text-[#111214]">
                    {locale === "ne" ? titleNe : title}
                  </p>
                  <p className="text-[11px] text-[#5F656E]">
                    {locale === "ne" ? subtitleNe : subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (only rendered if admin-approved testimonials exist) */}
      {testimonials.length > 0 && (
        <section className="py-12 bg-white border-b border-line-soft">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111214] mb-6">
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
                    <Quote className="h-5 w-5 text-[#5F656E] mb-3" />
                    <p className="text-sm text-[#111214] leading-relaxed flex-1">
                      “{quote}”
                    </p>
                    <div className="mt-4 pt-3 border-t border-line">
                      <p className="text-sm font-semibold text-[#111214]">
                        {item.customerName}
                      </p>
                      {(item.roleOrLocation || item.projectType) && (
                        <p className="text-xs text-[#5F656E] mt-0.5">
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
      <section className="relative overflow-hidden bg-gradient-to-r from-[#2D3138] via-[#1C1F24] to-[#111214] text-white border-t border-white/10">
        {/* Stylized metallic aluminium profile lines */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute -left-8 inset-y-0 w-72 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(125deg, #ffffff 0%, #6b7280 18%, #1f2937 32%, #d1d5db 45%, #374151 60%, #9ca3af 75%, transparent 76%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="lg:pl-20">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {locale === "ne" ? "कस्टम समाधान चाहिन्छ?" : "Need a Custom Solution?"}
            </h2>
            <p className="mt-1.5 text-sm text-[#D6DAE0]">
              {locale === "ne"
                ? "तपाईंको आल्मुनियम, ग्लास वा फ्याब्रिकेसन परियोजनाको लागि आजै निःशुल्क कोटेशन लिनुहोस्।"
                : "Get a free quotation for your aluminium, glass or fabrication project today."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/quote"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-[#111214] hover:bg-[#F3F4F6] transition-colors shadow"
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
