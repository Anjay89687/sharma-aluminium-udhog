"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionConfig } from "framer-motion";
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
import {
  FadeIn,
  BlueprintReveal,
  ParallaxImage,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from "./MotionPrimitives";
import { BuildStage, FacadeBackdrop } from "./FacadeAssembly";
import { LeadershipSection } from "./LeadershipSection";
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
  { name: "Aluminium Windows", nameNe: "आल्मुनियम झ्याल", image: "/images/service-windows.jpg", href: "/products?category=aluminium-windows" },
  { name: "Sliding Doors", nameNe: "स्लाइडिङ ढोका", image: "/images/hero-aluminium.jpg", href: "/products?category=sliding-doors" },
  { name: "Glass Partitions", nameNe: "ग्लास पार्टिसन", image: "/images/service-partitions.jpg", href: "/products?category=glass-partitions" },
  { name: "Shower Glass", nameNe: "शावर ग्लास", image: "/images/service-shower.jpg", href: "/products?category=shower-glass" },
  { name: "UPVC Windows", nameNe: "UPVC झ्याल", image: "/images/service-windows.jpg", href: "/products?category=upvc-windows-and-doors" },
  { name: "Railings & Handrails", nameNe: "रेलिङ र ह्यान्डरेल", image: "/images/service-cladding.jpg", href: "/products?category=aluminium-railings" },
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
  const heroRef = useRef<HTMLElement>(null);

  // Subtle GPU-accelerated scroll parallax on the hero backdrop & copy
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], [0, 80]);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.0, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], [0, -32]);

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
            headline: locale === "ne" ? "आधुनिक आल्मुनियम झ्याल र" : "Modern Sliding Windows &",
            highlight: locale === "ne" ? "स्लाइडिङ ढोका।" : "Glass Doors.",
            subtext:
              locale === "ne"
                ? "तपाईंको घर र कार्यालयको नापअनुसार मजबुत, सफा र टिकाउ फ्रेमहरू।"
                : "Custom-fitted frames engineered for natural daylight, clean sightlines, and lasting durability.",
          },
          {
            image: "/images/service-cladding.jpg",
            eyebrow: "ACP CLADDING  |  FACADES  |  RAILINGS",
            headline: locale === "ne" ? "आकर्षक भवन फसाड र" : "Architectural Facades &",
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
    <MotionConfig reducedMotion="user">
      <main className="relative">
        <FacadeBackdrop />
        <div className="relative z-10 bg-[#FAF7F2]">
        {/* 1. HERO CAROUSEL with Scroll Parallax */}
        <section
          ref={heroRef}
          className="relative w-full overflow-hidden bg-[#35483C] min-h-[480px] sm:min-h-[540px] lg:min-h-[590px] flex items-center"
        >
          <motion.div
            style={{ y: heroImgY, scale: heroImgScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              key={currentSlide.image}
              src={currentSlide.image}
              alt={`${currentSlide.headline} ${currentSlide.highlight}`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center transition-opacity duration-700"
            />
          </motion.div>

          {/* Forest green diagonal architectural overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#292B28]/96 via-[#35483C]/86 to-[#35483C]/65 sm:to-[#35483C]/15 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(108deg, rgba(41,43,40,0.96) 0%, rgba(53,72,60,0.93) 42%, rgba(53,72,60,0.68) 46.5%, rgba(53,72,60,0.06) 47%, rgba(53,72,60,0.04) 100%)",
            }}
          />

          {/* Signature #FF6800 corner accent triangles */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute top-0 left-0 w-24 h-24 bg-[#FF6800]"
            style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute bottom-0 right-0 w-32 h-32 bg-[#FF6800]"
            style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
          />

          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
            }
            aria-label="Previous slide"
            className="hidden sm:inline-flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#F3EEE5] text-[#292B28] shadow-md hover:bg-[#FF6800] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
            aria-label="Next slide"
            className="hidden sm:inline-flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#F3EEE5] text-[#292B28] shadow-md hover:bg-[#FF6800] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            style={{ y: heroTextY }}
            className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-16 pt-10 pb-16 sm:py-14 lg:py-16 will-change-transform"
          >
            <div className="max-w-xl">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#F3EEE5]/90">
                {currentSlide.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-white">
                {currentSlide.headline}{" "}
                {currentSlide.highlight && (
                  <span className="text-[#FF6800]">{currentSlide.highlight}</span>
                )}
              </h1>

              <p className="mt-4 max-w-md text-sm sm:text-[15.5px] leading-relaxed text-[#F3EEE5]/85">
                {currentSlide.subtext}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-12 sm:h-11 items-center justify-center gap-2 rounded-md bg-[#FF6800] px-5 text-sm font-semibold text-white hover:bg-[#E55D00] transition-colors shadow"
                >
                  <span>{t.hero.exploreProducts}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/quote"
                  className="inline-flex h-12 sm:h-11 items-center justify-center gap-2 rounded-md border border-[#F3EEE5]/60 bg-[#292B28]/35 backdrop-blur-xs px-5 text-sm font-semibold text-white hover:bg-[#F3EEE5] hover:text-[#292B28] transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.hero.requestQuote}</span>
                </Link>
              </div>

              <div className="mt-9 grid grid-cols-3 max-w-md divide-x divide-[#F3EEE5]/25 pt-2">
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
                      <span className="text-xs leading-snug font-medium text-[#F3EEE5]">
                        {locale === "ne" && item.titleNe ? item.titleNe : item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-20 flex items-center">
            {slides.map((slide, idx) => (
              <button
                key={`${slide.headline}-${idx}`}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                aria-current={idx === activeSlide}
                className="group inline-flex h-11 w-9 items-center justify-center cursor-pointer"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    idx === activeSlide
                      ? "bg-[#FF6800] scale-115"
                      : "bg-[#F3EEE5]/80 group-hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 2. 6-COLUMN LIVE SERVICE STRIP */}
        <section className="bg-[#F3EEE5] border-b border-line">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 lg:divide-x divide-line" stagger={0.04}>
              {stripItems.map((item, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <StaggerItem key={idx}>
                    <Link
                      href={item.href}
                      className="group flex h-full items-center justify-start md:justify-center lg:justify-start gap-3 px-2 sm:px-4 py-4.5 hover:bg-white/70 transition-colors"
                    >
                      <Icon className="h-7 w-7 shrink-0 text-[#35483C] group-hover:text-[#FF6800] transition-colors stroke-[1.7]" />
                      <span className="text-[13px] font-bold leading-tight text-[#292B28]">
                        {item.label}
                      </span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>
        </div>

        {/* 3. THE BUILDING ASSEMBLES BEHIND THE PAGE, one stage per opening */}
        <BuildStage stage={0} />

        <div className="relative z-10 bg-[#FAF7F2]">
        {/* 4. ABOUT US SECTION with Parallax & Blueprint Wipe */}
        <section className="relative overflow-hidden bg-[#F3EEE5] py-14 lg:py-16 border-b border-line-soft">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <BlueprintReveal direction="left" className="lg:col-span-5">
                <div className="relative pb-2.5 pr-2.5">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3/4 h-2/3 rounded-xl bg-[#FF6800]"
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-white shadow-md">
                    <ParallaxImage
                      src={settings.aboutImageUrl || "/images/service-windows.jpg"}
                      alt={aboutTitle}
                      className="h-full w-full"
                      offset={18}
                    />
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2.5 rounded-lg bg-[#292B28]/95 px-3.5 py-2 text-white shadow-lg border border-white/15">
                      <span className="inline-flex h-10 min-w-10 px-2 items-center justify-center rounded-md bg-[#FF6800] text-base font-extrabold leading-none">
                        {settings.aboutBadgeValue || "Janakpur"}
                      </span>
                      <span className="text-[11px] font-semibold leading-tight text-[#F3EEE5] max-w-[110px]">
                        {settings.aboutBadgeLabel || "Custom Fabrication"}
                      </span>
                    </div>
                  </div>
                </div>
              </BlueprintReveal>

              <FadeIn delay={0.08} className="lg:col-span-7">
                <div className="flex items-center gap-2.5 text-xs font-bold text-[#292B28]">
                  <span className="h-[2px] w-7 bg-[#FF6800]" />
                  <span>{t.sections.aboutEyebrow}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#35483C]">
                  {aboutTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-[#4B4F4A] whitespace-pre-line">
                  {aboutBody}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                  <div className="flex flex-wrap items-center gap-6">
                    {aboutHighlights.map((item, idx) => {
                      const Icon = ABOUT_ICONS[idx % ABOUT_ICONS.length];
                      return (
                        <div key={`${item.title}-${idx}`} className="flex items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6800]/14 text-[#FF6800]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="text-xs font-bold text-[#292B28] max-w-[84px] leading-tight">
                            {locale === "ne" && item.titleNe ? item.titleNe : item.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <Link
                    href="/about"
                    className="inline-flex h-11 lg:h-10 items-center gap-2 rounded-md bg-[#FF6800] px-5 text-[13px] lg:text-xs font-semibold text-white hover:bg-[#E55D00] transition-colors shadow-sm shrink-0"
                  >
                    <span>{t.sections.aboutLearnMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* CO-FOUNDERS */}
        <LeadershipSection leaders={settings.leaders} />
        </div>

        <BuildStage stage={1} />

        <div className="relative z-10 bg-[#FAF7F2]">
        {/* 5. OUR PRODUCTS (6-COLUMN SHOWCASE with 3D Tilt) */}
        <section className="bg-white py-12 lg:py-14">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-stretch overflow-hidden rounded-full shadow-xs">
                <span className="w-2.5 bg-[#FF6800]" aria-hidden="true" />
                <h2 className="bg-[#35483C] px-5 py-1.5 font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                  {locale === "ne" ? "हाम्रा उत्पादनहरू" : "Our Products"}
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-bold text-[#D95800] hover:text-[#35483C] transition-colors shrink-0"
              >
                <span>{t.sections.viewAllProducts}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4" stagger={0.05}>
              {productCards.map((card, idx) => (
                <StaggerItem key={idx}>
                  <TiltCard className="h-full">
                    <Link
                      href={card.href}
                      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white hover:border-[#FF6800] hover:shadow-lg transition-all"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-tint">
                        <Image
                          src={card.image}
                          alt={card.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                        <span className="text-[13px] leading-tight font-bold text-[#292B28] lg:truncate">
                          {card.name}
                        </span>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6800] text-white group-hover:bg-[#35483C] transition-colors">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
        </div>

        <BuildStage stage={2} />

        <div className="relative z-10 bg-[#FAF7F2]">
        {/* 6. OUR PROJECTS (5-COLUMN PHOTO ROW with Staggered Wipe) */}
        <section className="bg-white py-12 lg:py-14">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-stretch overflow-hidden rounded-full shadow-xs">
                <span className="w-2.5 bg-[#FF6800]" aria-hidden="true" />
                <h2 className="bg-[#35483C] px-5 py-1.5 font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                  {locale === "ne" ? "हाम्रा परियोजनाहरू" : "Our Projects"}
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-bold text-[#D95800] hover:text-[#35483C] transition-colors shrink-0"
              >
                <span>{t.sections.viewAllProjects}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </FadeIn>

            <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4" stagger={0.06}>
              {projectCards.map((project, idx) => (
                <StaggerItem
                  key={idx}
                  className={idx === 0 ? "col-span-2 md:col-span-1" : undefined}
                >
                  <Link
                    href={project.href}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-tint shadow-sm"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#292B28]/88 via-[#292B28]/40 to-transparent px-3 pb-2.5 pt-8 opacity-0 group-hover:opacity-100 pointer-coarse:opacity-100 transition-opacity">
                      <p className="text-xs font-semibold text-white truncate">
                        {project.title}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* 7. OUR WORKING PROCESS */}
        {processSteps.length > 0 && (
          <section className="bg-[#F3EEE5] border-y border-line py-10 lg:py-11">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <FadeIn className="lg:w-48 shrink-0">
                  <div className="inline-block -skew-x-12 rounded-md bg-[#FF6800] px-5 py-3 shadow-sm">
                    <h2 className="skew-x-12 font-display text-lg font-bold leading-tight text-white">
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
                </FadeIn>

                <StaggerGrid className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-2" stagger={0.07}>
                  {processSteps.map((step, idx) => {
                    const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                    return (
                      <StaggerItem
                        key={idx}
                        className="relative flex flex-col items-center text-center px-2"
                      >
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#35483C] text-white shadow-sm ring-4 ring-[#F3EEE5] transition-transform duration-300 hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        {idx < processSteps.length - 1 && (
                          <ChevronRight
                            aria-hidden="true"
                            className="hidden lg:block absolute right-0 top-3.5 translate-x-1/2 h-4 w-4 text-[#FF6800]"
                          />
                        )}
                        <p className="mt-2 text-[12.5px] font-bold text-[#292B28]">
                          {locale === "ne" && step.titleNe ? step.titleNe : step.title}
                        </p>
                        <p className="text-xs text-[#5C615B]">
                          {locale === "ne" && step.subtitleNe
                            ? step.subtitleNe
                            : step.subtitle}
                        </p>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIALS */}
        {testimonials.length > 0 && (
          <section className="py-12 bg-white border-b border-line-soft">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#35483C] mb-6">
                  {t.sections.testimonialsTitle}
                </h2>
              </FadeIn>
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map((item) => {
                  const quote = locale === "ne" && item.quoteNe ? item.quoteNe : item.quote;
                  return (
                    <StaggerItem key={item._id}>
                      <div className="h-full rounded-xl border border-line bg-tint p-6 flex flex-col">
                        <Quote className="h-5 w-5 text-[#FF6800] mb-3" />
                        <p className="text-sm text-[#292B28] leading-relaxed flex-1">
                          “{quote}”
                        </p>
                        <div className="mt-4 pt-3 border-t border-line">
                          <p className="text-sm font-semibold text-[#292B28]">
                            {item.customerName}
                          </p>
                          {(item.roleOrLocation || item.projectType) && (
                            <p className="text-xs text-[#5C615B] mt-0.5">
                              {[item.projectType, item.roleOrLocation].filter(Boolean).join(" · ")}
                            </p>
                          )}
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          </section>
        )}
        </div>

        <BuildStage stage={3} />

        <div className="relative z-10 bg-[#FAF7F2]">
        {/* 8. NEED A CUSTOM SOLUTION? CTA BANNER */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#3F5547] via-[#35483C] to-[#292B28] text-white border-t border-white/10">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute -left-8 inset-y-0 w-72 opacity-22"
            style={{
              backgroundImage:
                "linear-gradient(125deg, #F3EEE5 0%, #9ca3af 18%, #35483C 32%, #e5e7eb 45%, #292B28 60%, #d1d5db 75%, transparent 76%)",
            }}
          />
          <FadeIn className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="lg:pl-16">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {ctaTitle}{" "}
                <span className="text-[#FF6800]">{ctaHighlight}</span>
              </h2>
              <p className="mt-1.5 text-sm text-[#F3EEE5]/85">{ctaSubtitle}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 shrink-0">
              <Link
                href="/quote"
                className="inline-flex h-12 sm:h-11 items-center justify-center gap-2 rounded-md bg-[#FF6800] px-6 text-sm font-semibold text-white hover:bg-[#E55D00] transition-colors shadow"
              >
                <span>{t.sections.ctaButton}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 sm:h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors shadow"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>{t.sections.ctaWhatsApp}</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex h-12 sm:h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors shadow"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>{t.nav.contact}</span>
                </Link>
              )}
            </div>
          </FadeIn>
        </section>
        </div>
      </main>
    </MotionConfig>
  );
}
