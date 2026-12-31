"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Compass, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

interface SceneMeta {
  num: string;
  key: string;
  title: string;
  titleNe: string;
  subtitle: string;
  subtitleNe: string;
  description: string;
  descriptionNe: string;
  specs: string[];
  tag: string;
  photo: string;
}

const SCENES: SceneMeta[] = [
  {
    num: "01",
    key: "structure",
    title: "Building Construction",
    titleNe: "भवन संरचना निर्माण",
    subtitle: "Structural Framework",
    subtitleNe: "स्ट्रक्चरल फ्रेमवर्क",
    description:
      "Every architectural project begins with laser-measured steel and concrete openings engineered to millimeter tolerances.",
    descriptionNe:
      "हरेक आर्किटेक्चरल परियोजना सटीक नापजाँच र मजबुत संरचनात्मक फ्रेमवर्कबाट सुरु हुन्छ।",
    specs: ["Site Laser Survey", "Column & Slab Grid", "Opening Tolerance ±2mm"],
    tag: "PHASE 01 · STRUCTURE",
    photo: "/images/service-cladding.jpg",
  },
  {
    num: "02",
    key: "windows",
    title: "Aluminium Windows",
    titleNe: "आल्मुनियम झ्याल प्रणाली",
    subtitle: "Extruded Profile Assembly",
    subtitleNe: "प्रोफाइल र फ्रेम संयोजन",
    description:
      "Thermal-grade extruded aluminium frames interlock with multi-track mullions — transitioning between sliding, casement, and fixed grid configurations.",
    descriptionNe:
      "स्लाइडिङ, केसमेन्ट र फिक्स्ड ग्रिड कन्फिगरेसनमा सटीक आल्मुनियम फ्रेम र मुलियन जडान।",
    specs: ["2 & 3-Track Sliding", "Casement & Fixed Bays", "Powder-Coated Finishes"],
    tag: "PHASE 02 · PROFILES",
    photo: "/images/service-windows.jpg",
  },
  {
    num: "03",
    key: "doors",
    title: "Aluminium Doors",
    titleNe: "आल्मुनियम ढोका प्रणाली",
    subtitle: "Sliding, Hinged & Bi-Fold Motion",
    subtitleNe: "स्लाइडिङ, हिन्ज र फोल्डिङ",
    description:
      "Precision roller tracks, stainless hinges, and folding joints allow effortless movement across wide residential and commercial spans.",
    descriptionNe:
      "सहज स्लाइडिङ ट्र्याक, स्टेनलेस हिन्ज र फोल्डिङ प्रणालीद्वारा आकर्षक र मजबुत ढोका।",
    specs: ["Silent Roller Sliding", "3D Hinged Entry", "Accordion Bi-Fold"],
    tag: "PHASE 03 · SYSTEMS",
    photo: "/images/service-partitions.jpg",
  },
  {
    num: "04",
    key: "glazing",
    title: "Glass Glazing",
    titleNe: "ग्लास ग्लेजिङ र रिफ्लेक्सन",
    subtitle: "Clear · Tinted · Reflective · Frosted",
    subtitleNe: "क्लियर · टिन्टेड · रिफ्लेक्टिभ · फ्रोस्टेड",
    description:
      "Tempered safety glass panels slide seamlessly into gasketed aluminium channels, balancing daylight, privacy, and solar glare control.",
    descriptionNe:
      "उज्यालो, गोपनीयता र ताप नियन्त्रणका लागि टेम्पर्ड ग्लास प्यानलहरूको सफा ग्लेजिङ।",
    specs: ["Clear Low-Iron", "Solar Tinted", "Reflective & Frosted"],
    tag: "PHASE 04 · GLAZING",
    photo: "/images/service-shower.jpg",
  },
  {
    num: "05",
    key: "upvc",
    title: "UPVC Solutions",
    titleNe: "UPVC इन्सुलेसन समाधान",
    subtitle: "Multi-Chamber Thermal & Acoustic Seal",
    subtitleNe: "तापीय र ध्वनि इन्सुलेसन",
    description:
      "Steel-reinforced multi-chamber UPVC profiles seal out heat, dust, monsoon rain, and street noise for quiet, energy-efficient interiors.",
    descriptionNe:
      "धुलो, वर्षा, ताप र बाहिरी आवाज रोक्ने बहु-च्याम्बर UPVC झ्याल र ढोका प्रणाली।",
    specs: ["Multi-Chamber Core", "EPDM Weather Seals", "Acoustic Dampening"],
    tag: "PHASE 05 · UPVC",
    photo: "/images/service-windows.jpg",
  },
  {
    num: "06",
    key: "complete",
    title: "Complete Architecture",
    titleNe: "सम्पन्न आधुनिक वास्तुकला",
    subtitle: "Finished Facade & Handover",
    subtitleNe: "तयार भवन र हस्तान्तरण",
    description:
      "Windows, sliding doors, glass partitions, railings, and ACP facades come together into one timeless, weather-resistant architectural statement.",
    descriptionNe:
      "झ्याल, ढोका, ग्लास पार्टिसन, रेलिङ र ACP फसाडको संयोजनबाट उत्कृष्ट आधुनिक भवन।",
    specs: ["Full Facade Integration", "Glass Railings & ACP", "Quality Handover"],
    tag: "PHASE 06 · COMPLETED",
    photo: "/images/hero-aluminium.jpg",
  },
];

const GLAZE_STYLES = [
  { id: "clear", label: "Clear", bg: "rgba(210, 235, 240, 0.18)" },
  { id: "tinted", label: "Tinted", bg: "rgba(35, 58, 52, 0.54)" },
  { id: "reflective", label: "Reflective", bg: "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(160,185,190,0.28) 45%, rgba(45,65,60,0.55) 100%)" },
  { id: "frosted", label: "Frosted", bg: "rgba(243, 238, 229, 0.62)" },
];

export function ArchitecturalScrollJourney({
  heroImageUrl = "/images/hero-aluminium.jpg",
}: {
  heroImageUrl?: string;
}) {
  const { locale } = useLanguage();
  const wrapperRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const [glazeIdx, setGlazeIdx] = useState(0);
  const scrollTriggerInstance = useRef<{ start: number; end: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !triggerRef.current) return;

    let ctx: { revert: () => void } | null = null;
    let disposed = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || !wrapperRef.current || !triggerRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
        const scrollDistance = isDesktop ? 3600 : isTablet ? 2600 : 1800;

        // Initial stroke-dashoffset prep for blueprint SVG paths
        const linePaths = gsap.utils.toArray<SVGGeometryElement>(
          ".arch-draw",
          wrapperRef.current
        );
        linePaths.forEach((p) => {
          const len = p.getTotalLength ? p.getTotalLength() : 600;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top top",
            end: `+=${scrollDistance}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              setProgress(p);
              const idx = Math.min(5, Math.floor(p * 6));
              setActiveScene(idx);
              // Glazing cycle inside scene 4 (0.50 -> 0.67)
              if (p >= 0.5 && p < 0.68) {
                const sub = (p - 0.5) / 0.18;
                setGlazeIdx(Math.min(3, Math.floor(sub * 4)));
              } else if (p < 0.5) {
                setGlazeIdx(0);
              } else {
                setGlazeIdx(2);
              }
            },
            onRefresh: (self) => {
              scrollTriggerInstance.current = { start: self.start, end: self.end };
            },
          },
        });

        scrollTriggerInstance.current = tl.scrollTrigger
          ? { start: tl.scrollTrigger.start, end: tl.scrollTrigger.end }
          : null;

        // ── SCENE 1 (0.00 → 0.17): Structural Blueprint Draws In ──
        tl.to(".arch-grid", { opacity: 0.28, duration: 0.08 }, 0)
          .to(".arch-structure-line", { strokeDashoffset: 0, stagger: 0.012, duration: 0.14 }, 0.01)
          .fromTo(
            ".arch-foundation",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.1 },
            0.03
          )
          .fromTo(
            ".arch-column",
            { scaleY: 0, transformOrigin: "bottom center" },
            { scaleY: 1, stagger: 0.015, duration: 0.1 },
            0.06
          )
          .fromTo(
            ".arch-slab",
            { scaleX: 0, opacity: 0, transformOrigin: "center center" },
            { scaleX: 1, opacity: 1, stagger: 0.02, duration: 0.09 },
            0.1
          );

        // ── SCENE 2 (0.17 → 0.34): Aluminium Window Frames & Mullions Form ──
        tl.to(".arch-window-outer", { strokeDashoffset: 0, stagger: 0.02, duration: 0.1 }, 0.17)
          .fromTo(
            ".arch-window-frame",
            { scale: 0.82, opacity: 0, transformOrigin: "center center" },
            { scale: 1, opacity: 1, stagger: 0.02, duration: 0.09 },
            0.19
          )
          .fromTo(
            ".arch-mullion",
            { scaleY: 0, opacity: 0, transformOrigin: "top center" },
            { scaleY: 1, opacity: 1, stagger: 0.015, duration: 0.08 },
            0.25
          )
          .fromTo(
            ".arch-profile-callout",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.07 },
            0.28
          )
          .to(".arch-profile-callout", { opacity: 0, y: -10, duration: 0.04 }, 0.36);

        // ── SCENE 3 (0.34 → 0.51): Sliding, Hinged & Bi-Fold Doors Animate ──
        tl.fromTo(
          ".arch-door-stage",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.05 },
          0.34
        )
          .to(".arch-door-slide-panel", { xPercent: 86, duration: 0.08, ease: "power1.inOut" }, 0.37)
          .to(".arch-door-hinge-panel", { rotateY: -68, duration: 0.08, ease: "power1.inOut" }, 0.39)
          .to(".arch-door-fold-l", { rotateY: 58, xPercent: 12, duration: 0.08, ease: "power1.inOut" }, 0.41)
          .to(".arch-door-fold-r", { rotateY: -58, xPercent: -12, duration: 0.08, ease: "power1.inOut" }, 0.41)
          // Reverse close softly before glazing takes over
          .to(".arch-door-slide-panel", { xPercent: 0, duration: 0.05 }, 0.47)
          .to(".arch-door-hinge-panel", { rotateY: 0, duration: 0.05 }, 0.47)
          .to([".arch-door-fold-l", ".arch-door-fold-r"], { rotateY: 0, xPercent: 0, duration: 0.05 }, 0.47)
          .to(".arch-door-stage", { opacity: 0, y: -14, duration: 0.04 }, 0.52);

        // ── SCENE 4 (0.51 → 0.68): Glass Panels Slide In & Glazing Transitions ──
        tl.fromTo(
          ".arch-glass-pane-left",
          { xPercent: -115, opacity: 0 },
          { xPercent: 0, opacity: 1, stagger: 0.02, duration: 0.07 },
          0.51
        )
          .fromTo(
            ".arch-glass-pane-right",
            { xPercent: 115, opacity: 0 },
            { xPercent: 0, opacity: 1, stagger: 0.02, duration: 0.07 },
            0.52
          )
          .fromTo(
            ".arch-sheen-sweep",
            { xPercent: -140 },
            { xPercent: 220, duration: 0.14 },
            0.54
          )
          .fromTo(
            ".arch-glaze-hud",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.04 },
            0.53
          )
          .to(".arch-glaze-hud", { opacity: 0, y: -8, duration: 0.04 }, 0.68);

        // ── SCENE 5 (0.68 → 0.84): UPVC Multi-Chamber Seal & Window Photo Reveal ──
        tl.fromTo(
          ".arch-upvc-layer",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.07 },
          0.68
        )
          .fromTo(
            ".arch-acoustic-ring",
            { scale: 0.7, opacity: 0.8 },
            { scale: 1.5, opacity: 0, stagger: 0.025, duration: 0.1 },
            0.71
          )
          .to(".arch-upvc-layer", { opacity: 0, duration: 0.05 }, 0.82);

        // ── SCENE 6 (0.84 → 1.00): Complete Architectural Building Reveal ──
        tl.fromTo(
          ".arch-final-reveal",
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.2 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.11 },
          0.83
        )
          .fromTo(
            ".arch-final-photo",
            { scale: 1.14 },
            { scale: 1.0, duration: 0.15 },
            0.83
          )
          .fromTo(
            ".arch-final-cta",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.06 },
            0.91
          );
      }, wrapperRef);
    })();

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [reducedMotion]);

  const jumpToScene = (idx: number) => {
    const st = scrollTriggerInstance.current;
    if (!st) return;
    const targetProgress = (idx + 0.35) / 6;
    const y = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const current = SCENES[activeScene] ?? SCENES[0];
  const pick = (en: string, ne: string) => (locale === "ne" && ne ? ne : en);

  // Accessible static fallback when user prefers reduced motion
  if (reducedMotion) {
    return (
      <section className="bg-[#292B28] py-16 text-[#F3EEE5]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3 text-[#FF6800]">Architectural Showcase</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10">
            From Structure to Completed Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCENES.map((scene) => (
              <div
                key={scene.key}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#35483C]"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={scene.key === "complete" ? heroImageUrl : scene.photo}
                    alt={scene.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FF6800]">
                    {scene.tag}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-white">
                    {pick(scene.title, scene.titleNe)}
                  </h3>
                  <p className="mt-2 text-sm text-[#F3EEE5]/80">
                    {pick(scene.description, scene.descriptionNe)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const glaze = GLAZE_STYLES[glazeIdx] ?? GLAZE_STYLES[0];

  return (
    <section
      ref={wrapperRef}
      aria-label="Scroll-driven architectural transformation"
      className="relative bg-[#292B28] text-[#F3EEE5]"
    >
      <div
        ref={triggerRef}
        className="relative flex h-screen min-h-[620px] max-h-[1080px] w-full flex-col justify-between overflow-hidden bg-[#292B28]"
      >
        {/* Subtle blueprint grid backdrop */}
        <div
          aria-hidden="true"
          className="arch-grid pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(243,238,229,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,238,229,0.22) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(53,72,60,0.65),rgba(41,43,40,0.96)_72%)]"
        />

        {/* Top header bar inside pinned viewport */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-4 pt-5 sm:px-6 lg:px-8 lg:pt-7">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#FF6800] px-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-white">
              <Compass className="h-3.5 w-3.5" />
              {locale === "ne" ? "स्क्रोल गर्नुहोस्" : "Scroll to Build"}
            </span>
            <span className="hidden sm:inline font-mono text-xs text-[#F3EEE5]/70">
              {current.tag}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#F3EEE5]/80 tabular-nums">
              {String(Math.round(progress * 100)).padStart(3, "0")}%
            </span>
            <div className="h-1.5 w-24 sm:w-36 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#FF6800] transition-[width] duration-75"
                style={{ width: `${Math.max(4, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main split stage */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-center gap-6 px-4 py-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* LEFT: Narrative & Specs */}
          <div className="lg:col-span-5 space-y-4 lg:space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl sm:text-5xl font-bold text-[#FF6800] tabular-nums leading-none">
                {current.num}
              </span>
              <span className="h-[2px] w-10 bg-[#FF6800]/70" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EEE5]/75">
                {pick(current.subtitle, current.subtitleNe)}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.06] tracking-tight text-white">
              {pick(current.title, current.titleNe)}
            </h2>

            <p className="max-w-md text-sm sm:text-[15.5px] leading-relaxed text-[#F3EEE5]/85">
              {pick(current.description, current.descriptionNe)}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2 pt-1">
              {current.specs.map((spec) => (
                <li
                  key={spec}
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#F3EEE5]/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6800]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex items-center gap-2 pt-2">
              <Link
                href="/quote"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FF6800] px-5 text-xs font-semibold text-white hover:bg-[#E55D00] transition-colors"
              >
                <span>{locale === "ne" ? "कोटेशन लिनुहोस्" : "Request a Quote"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#F3EEE5]/35 px-4 text-xs font-semibold text-[#F3EEE5] hover:bg-[#F3EEE5] hover:text-[#292B28] transition-colors"
              >
                {locale === "ne" ? "परियोजना हेर्नुहोस्" : "View Projects"}
              </Link>
            </div>
          </div>

          {/* RIGHT: Interactive Scroll-Transformed Architectural Canvas */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="perspective-stage relative aspect-[16/10] w-full max-w-[780px] overflow-hidden rounded-2xl border border-[#F3EEE5]/20 bg-[#1F2420] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)]">
              {/* Layer 1 & 2 & 4: Blueprint SVG Building + Extruding Aluminium Frames + Glazing */}
              <svg
                viewBox="0 0 800 500"
                fill="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aluFrameGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E6E0D5" />
                    <stop offset="50%" stopColor="#9DA49E" />
                    <stop offset="100%" stopColor="#46534A" />
                  </linearGradient>
                  <linearGradient id="sheenGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.55)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                  <clipPath id="buildingClip">
                    <rect x="85" y="100" width="630" height="330" />
                  </clipPath>
                </defs>

                {/* Ground Foundation */}
                <rect
                  className="arch-foundation"
                  x="48"
                  y="428"
                  width="704"
                  height="14"
                  rx="2"
                  fill="#35483C"
                  stroke="#F3EEE5"
                  strokeWidth="1.5"
                />

                {/* Vertical Structural Columns */}
                {[92, 260, 428, 596, 698].map((x) => (
                  <rect
                    key={x}
                    className="arch-column"
                    x={x}
                    y="98"
                    width="12"
                    height="332"
                    fill="#35483C"
                    stroke="#F3EEE5"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                  />
                ))}

                {/* Horizontal Floor & Roof Slabs */}
                {[92, 258, 418].map((y, idx) => (
                  <rect
                    key={y}
                    className="arch-slab"
                    x={idx === 0 ? 64 : 80}
                    y={y}
                    width={idx === 0 ? 672 : 640}
                    height={idx === 0 ? 16 : 12}
                    rx="2"
                    fill={idx === 0 ? "#FF6800" : "#35483C"}
                    fillOpacity={idx === 0 ? 0.92 : 0.95}
                    stroke="#F3EEE5"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                ))}

                {/* Blueprint architectural wireframe draw-in lines */}
                <g stroke="#F3EEE5" strokeOpacity="0.65" strokeWidth="1.5">
                  <path className="arch-draw arch-structure-line" d="M64 92 L736 92 L736 108 L64 108 Z" />
                  <path className="arch-draw arch-structure-line" d="M90 108 L90 428 M710 108 L710 428" />
                  <path className="arch-draw arch-structure-line" d="M40 442 L760 442" stroke="#FF6800" strokeOpacity="0.9" />
                  <path className="arch-draw arch-structure-line" d="M64 68 L736 68" strokeDasharray="6 6" strokeOpacity="0.35" />
                  <path className="arch-draw arch-structure-line" d="M92 264 L708 264" />
                </g>

                {/* Upper & Lower Aluminium Window Bays (Scene 2) */}
                {[
                  { x: 112, y: 120, w: 140, h: 132 },
                  { x: 280, y: 120, w: 140, h: 132 },
                  { x: 448, y: 120, w: 140, h: 132 },
                  { x: 616, y: 120, w: 76, h: 132 },
                  { x: 112, y: 278, w: 140, h: 134 },
                  { x: 280, y: 278, w: 308, h: 134 },
                  { x: 616, y: 278, w: 76, h: 134 },
                ].map((bay, i) => (
                  <g key={i} className="arch-window-frame">
                    {/* Outer extruded frame */}
                    <rect
                      className="arch-draw arch-window-outer"
                      x={bay.x}
                      y={bay.y}
                      width={bay.w}
                      height={bay.h}
                      rx="3"
                      fill="#1B221E"
                      stroke="url(#aluFrameGrad)"
                      strokeWidth="6"
                    />
                    {/* Glazing slide-in panes (Scene 4) */}
                    <rect
                      className={i % 2 === 0 ? "arch-glass-pane-left" : "arch-glass-pane-right"}
                      x={bay.x + 5}
                      y={bay.y + 5}
                      width={bay.w - 10}
                      height={bay.h - 10}
                      style={{
                        fill:
                          glaze.id === "frosted"
                            ? "rgba(243,238,229,0.58)"
                            : glaze.id === "tinted"
                            ? "rgba(53,72,60,0.68)"
                            : glaze.id === "reflective"
                            ? "rgba(182,208,214,0.42)"
                            : "rgba(195,228,236,0.22)",
                        transition: "fill 0.35s ease",
                      }}
                    />
                    {/* Vertical aluminium mullions */}
                    <line
                      className="arch-mullion"
                      x1={bay.x + bay.w / 2}
                      y1={bay.y + 4}
                      x2={bay.x + bay.w / 2}
                      y2={bay.y + bay.h - 4}
                      stroke="#E6E0D5"
                      strokeWidth="3.5"
                    />
                    {bay.w > 200 && (
                      <>
                        <line
                          className="arch-mullion"
                          x1={bay.x + bay.w * 0.25}
                          y1={bay.y + 4}
                          x2={bay.x + bay.w * 0.25}
                          y2={bay.y + bay.h - 4}
                          stroke="#E6E0D5"
                          strokeWidth="2.5"
                        />
                        <line
                          className="arch-mullion"
                          x1={bay.x + bay.w * 0.75}
                          y1={bay.y + 4}
                          x2={bay.x + bay.w * 0.75}
                          y2={bay.y + bay.h - 4}
                          stroke="#E6E0D5"
                          strokeWidth="2.5"
                        />
                      </>
                    )}
                    {/* Orange micro-corner highlight */}
                    <circle cx={bay.x + 8} cy={bay.y + 8} r="2" fill="#FF6800" />
                  </g>
                ))}

                {/* Specular reflection sweep across glazing (Scene 4) */}
                <g clipPath="url(#buildingClip)">
                  <rect
                    className="arch-sheen-sweep"
                    x="0"
                    y="100"
                    width="190"
                    height="330"
                    transform="skewX(-18)"
                    fill="url(#sheenGrad)"
                  />
                </g>

                {/* Balcony railing line */}
                <line x1="274" y1="226" x2="600" y2="226" stroke="#FF6800" strokeOpacity="0.85" strokeWidth="2.5" />
                <text x="68" y="60" fill="#F3EEE5" fillOpacity="0.6" fontSize="11" fontFamily="monospace">
                  ELEVATION A — 12.4M × 6.8M · SAU SYSTEM
                </text>
              </svg>

              {/* Scene 2 profile callout badge */}
              <div className="arch-profile-callout pointer-events-none absolute top-4 right-4 opacity-0 rounded-lg border border-[#FF6800]/50 bg-[#292B28]/92 px-3 py-2 text-[11px] font-mono text-[#F3EEE5] backdrop-blur-sm shadow-lg">
                <span className="text-[#FF6800] font-bold">PROFILE:</span> 60mm Thermal Series · 2-Track / Casement
              </div>

              {/* Scene 3 interactive 3D door demonstration overlay */}
              <div className="arch-door-stage pointer-events-none absolute inset-0 flex items-center justify-center bg-[#1E2420]/90 opacity-0 px-5 sm:px-8">
                <div className="grid w-full max-w-[660px] grid-cols-3 gap-4 sm:gap-6">
                  {/* Sliding door */}
                  <div className="flex flex-col items-center">
                    <div className="relative h-40 sm:h-52 w-full overflow-hidden rounded-lg border-4 border-[#9DA49E] bg-[#141A16]">
                      <div className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#E6E0D5]/80 bg-[#5C8078]/35" />
                      <div className="arch-door-slide-panel absolute inset-y-0 left-0 w-1/2 border-2 border-[#F3EEE5] bg-[#C5E0DA]/35 backdrop-blur-xs">
                        <span className="absolute right-2 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-full bg-[#FF6800]" />
                      </div>
                    </div>
                    <span className="mt-2.5 text-[11px] font-mono uppercase tracking-wider text-[#F3EEE5]">
                      Sliding Door
                    </span>
                  </div>

                  {/* Hinged 3D door */}
                  <div className="flex flex-col items-center">
                    <div className="perspective-stage relative h-40 sm:h-52 w-full rounded-lg border-4 border-[#9DA49E] bg-[#141A16]">
                      <div
                        className="arch-door-hinge-panel preserve-3d absolute inset-0 origin-left border-2 border-[#F3EEE5] bg-gradient-to-br from-[#D6E6E1]/40 to-[#35483C]/65"
                      >
                        <span className="absolute right-3 top-1/2 h-2 w-5 -translate-y-1/2 rounded-full bg-[#FF6800]" />
                      </div>
                    </div>
                    <span className="mt-2.5 text-[11px] font-mono uppercase tracking-wider text-[#F3EEE5]">
                      Hinged Door
                    </span>
                  </div>

                  {/* Folding bi-fold door */}
                  <div className="flex flex-col items-center">
                    <div className="perspective-stage relative flex h-40 sm:h-52 w-full rounded-lg border-4 border-[#9DA49E] bg-[#141A16]">
                      <div className="arch-door-fold-l preserve-3d h-full w-1/2 origin-left border-r border-[#F3EEE5] bg-[#C8DFD9]/35" />
                      <div className="arch-door-fold-r preserve-3d h-full w-1/2 origin-right border-l border-[#F3EEE5] bg-[#9FC0B8]/35" />
                      <span className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6800]" />
                    </div>
                    <span className="mt-2.5 text-[11px] font-mono uppercase tracking-wider text-[#F3EEE5]">
                      Bi-Fold Door
                    </span>
                  </div>
                </div>
              </div>

              {/* Scene 4 glazing selector indicator */}
              <div className="arch-glaze-hud pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#292B28]/92 px-3 py-1.5 shadow-xl backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#FF6800] mr-1" />
                {GLAZE_STYLES.map((g, i) => (
                  <span
                    key={g.id}
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors",
                      i === glazeIdx
                        ? "bg-[#FF6800] text-white"
                        : "text-[#F3EEE5]/65"
                    )}
                  >
                    {g.label}
                  </span>
                ))}
              </div>

              {/* Scene 5 UPVC acoustic/thermal photo reveal */}
              <div className="arch-upvc-layer pointer-events-none absolute inset-0 opacity-0 flex items-center justify-center bg-[#233028]">
                <Image
                  src="/images/service-windows.jpg"
                  alt="UPVC insulated windows and doors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover opacity-55"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <span className="arch-acoustic-ring absolute inset-0 rounded-full border-2 border-[#FF6800]" />
                    <span className="arch-acoustic-ring absolute inset-2 rounded-full border-2 border-[#F3EEE5]" />
                    <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#35483C] border-2 border-[#FF6800] text-white shadow-xl">
                      <Layers className="h-7 w-7" />
                    </span>
                  </div>
                  <div className="mt-4 rounded-full bg-[#292B28]/90 px-4 py-1.5 text-xs font-semibold text-white border border-white/15">
                    Multi-Chamber UPVC · Thermal &amp; Acoustic Seal
                  </div>
                </div>
              </div>

              {/* Scene 6 finished luxury building reveal */}
              <div className="arch-final-reveal absolute inset-0 opacity-0">
                <div className="arch-final-photo relative h-full w-full">
                  <Image
                    src={heroImageUrl}
                    alt="Completed modern architectural building with Sharma Aluminium Udhyog systems"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#292B28]/90 via-[#292B28]/20 to-transparent" />
                <div className="arch-final-cta absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#FF6800]">
                      Completed Installation
                    </p>
                    <p className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                      Windows · Doors · Glazing · Railings · ACP
                    </p>
                  </div>
                  <Link
                    href="/quote"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FF6800] px-4 text-xs font-semibold text-white hover:bg-[#E55D00] transition-colors shadow-lg"
                  >
                    Start Your Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 6-chapter interactive progress rail */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-4 pb-5 sm:px-6 lg:px-8 lg:pb-7">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 border-t border-white/10 pt-3">
            {SCENES.map((scene, idx) => {
              const isActive = idx === activeScene;
              const isDone = idx < activeScene;
              return (
                <button
                  key={scene.key}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  className={cn(
                    "group flex flex-col items-start text-left rounded-md px-2 py-1.5 transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#35483C] text-white"
                      : "text-[#F3EEE5]/55 hover:text-[#F3EEE5] hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-mono">
                    <span
                      className={cn(
                        "font-bold",
                        isActive
                          ? "text-[#FF6800]"
                          : isDone
                          ? "text-[#F3EEE5]/85"
                          : "text-[#F3EEE5]/45"
                      )}
                    >
                      {scene.num}
                    </span>
                    <span
                      className={cn(
                        "h-[2px] w-4 rounded-full transition-colors",
                        isActive
                          ? "bg-[#FF6800]"
                          : isDone
                          ? "bg-[#F3EEE5]/55"
                          : "bg-white/15"
                      )}
                    />
                  </div>
                  <span className="mt-0.5 truncate w-full text-[11px] font-semibold">
                    {pick(scene.title, scene.titleNe)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
