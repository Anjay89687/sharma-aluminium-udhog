"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n/context";

/**
 * One building, assembled while the visitor scrolls the homepage.
 *
 * <FacadeBackdrop> is a canvas that stays fixed behind the page. The sections slide over it,
 * and each <BuildStage> is a window between sections through which the next stage is fitted.
 * All coordinates below are pixels in the 1152x864 facade photo.
 */
const PHOTO_W = 1152;
const PHOTO_H = 864;
const SOURCES = {
  lines: "/images/build/facade-lines.webp",
  frame: "/images/build/facade-frame.webp",
  glass: "/images/build/facade-glass.webp",
  photo: "/images/service-cladding.jpg",
} as const;

type Layer = keyof typeof SOURCES;
type Point = [number, number];
interface Piece {
  layer: Layer;
  stage: number;
  points: Point[];
  /** Where the piece travels in from. */
  from: Point;
  /** Part of the stage during which it moves, 0 to 1. */
  start: number;
  end: number;
}

const roofY = (x: number) => Math.max(-4, 304 - (x - 95) * 0.646);
const upperBandTop = (x: number) =>
  x <= 950 ? 537 - (x - 57) * 0.335 : x <= 1000 ? 238 + (x - 950) * 0.54 : 265 - (x - 1000) * 0.283;
const upperBandBottom = (x: number) => 575 - (x - 57) * 0.3;
const lowerBandTop = (x: number) => 651 - (x - 57) * 0.148;
const lowerBandBottom = (x: number) => 682 - (x - 57) * 0.107;

/** A vertical-sided panel between two sloping lines. */
const slab = (x0: number, x1: number, top: (x: number) => number, bottom: (x: number) => number): Point[] => [
  [x0, top(x0)],
  [x1, top(x1)],
  [x1, bottom(x1)],
  [x0, bottom(x0)],
];
const box = (x0: number, y0: number, x1: number, y1: number): Point[] => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1],
];

const PIECES: Piece[] = (() => {
  const pieces: Piece[] = [];
  /** Spreads a row of pieces over part of a stage, one after another. */
  const row = (
    stage: number,
    layer: Layer,
    shapes: Point[][],
    from: Point | ((index: number) => Point),
    start: number,
    end: number,
    travel = 0.3
  ) =>
    shapes.forEach((points, i) => {
      const at = start + ((end - start - travel) * i) / Math.max(1, shapes.length - 1);
      pieces.push({
        layer,
        stage,
        points,
        from: typeof from === "function" ? from(i) : from,
        start: at,
        end: at + travel,
      });
    });
  const spans = (cuts: number[], make: (a: number, b: number) => Point[]) =>
    cuts.slice(1).map((x, i) => make(cuts[i], x));

  // 1. Ground, columns and floor slabs.
  row(0, "frame", [[[0, 798], [130, 774], [360, 782], [425, 760], [610, 790], [800, 804], [870, 764], [1152, 800], [1152, 864], [0, 864]]], [0, 130], 0.12, 0.45);
  row(
    0,
    "frame",
    [box(90, 672, 110, 786), box(125, 670, 168, 782), box(343, 655, 359, 784), box(427, 645, 476, 792), box(631, 622, 690, 808), box(956, 588, 1009, 806)],
    [0, 260],
    0.3,
    0.75
  );
  row(0, "frame", [[[165, 655], [950, 575], [958, 618], [690, 640], [165, 690]]], [-420, 45], 0.55, 0.85);
  row(0, "frame", [box(427, 478, 468, 596), box(632, 424, 683, 566)], [0, -240], 0.6, 0.9);
  row(0, "frame", [[[268, 505], [902, 312], [902, 402], [683, 446], [268, 530]]], [520, -150], 0.65, 1);

  // 2. Aluminium: cladding panels, then the fin and frame bays above, then the shopfront frames.
  const bandCuts = [57, 125, 181, 222, 265, 309, 361, 417, 482, 557, 641, 741, 859, 950];
  row(1, "frame", spans(bandCuts, (a, b) => slab(a, b, lowerBandTop, lowerBandBottom)), [-70, 190], 0, 0.45, 0.2);
  row(1, "frame", [box(57, 545, 106, 665), box(130, 530, 151, 660), box(181, 515, 206, 655)], [-190, 0], 0.15, 0.45, 0.2);
  row(1, "frame", spans(bandCuts, (a, b) => slab(a, b, upperBandTop, upperBandBottom)), [-60, -190], 0.12, 0.6, 0.2);
  row(
    1,
    "frame",
    [
      box(898, 300, 951, 592),
      [[949, 237], [1001, 264], [1001, 597], [949, 590]],
      [[1000, 265], [1084, 241], [1084, 592], [1000, 597]],
      [[1083, 241], [1152, 222], [1152, 590], [1083, 594]],
    ],
    [280, 0],
    0.3,
    0.72,
    0.22
  );
  const bays = [90, 133, 175, 223, 279, 350, 440, 507, 580, 665, 768, 886, 1018, 1152];
  row(1, "frame", spans(bays, (a, b) => slab(a, b, roofY, upperBandTop)), [0, -330], 0.4, 1, 0.22);
  const shopfronts = [box(166, 660, 272, 784), box(270, 655, 345, 784), box(357, 650, 428, 788), box(475, 636, 633, 795), box(689, 606, 958, 804), box(1007, 588, 1152, 810)];
  row(1, "frame", shopfronts, [0, 150], 0.55, 1, 0.22);
  const balcony = [box(203, 505, 270, 634), box(269, 505, 348, 620), box(346, 500, 429, 608), box(466, 450, 634, 592), box(681, 388, 901, 560)];
  row(1, "frame", balcony, [0, -130], 0.6, 1, 0.22);

  // 3. Glass: one pane at a time.
  const panes = [84, 108, 133, 160, 190, 223, 260, 299, 350, 403, 440, 474, 507, 543, 580, 620, 665, 715, 768, 826, 886, 950, 1018, 1090, 1152];
  row(2, "glass", spans(panes, (a, b) => slab(a, b, roofY, upperBandTop)), (i) => [i % 2 ? 46 : -46, 120], 0, 0.72, 0.22);
  row(
    2,
    "glass",
    [box(58, 548, 90, 652), box(104, 540, 133, 645), box(148, 528, 184, 640), box(202, 508, 237, 632), box(236, 508, 272, 628), box(270, 505, 348, 622), box(346, 500, 429, 608), box(466, 450, 550, 592), box(549, 450, 634, 582), box(681, 388, 783, 562), box(782, 388, 902, 545), box(1088, 298, 1152, 520)],
    [0, 110],
    0.2,
    0.9,
    0.22
  );
  row(
    2,
    "glass",
    [box(166, 660, 218, 784), box(217, 660, 272, 784), box(270, 655, 345, 784), box(357, 650, 429, 788), box(475, 636, 534, 795), box(533, 636, 633, 795), box(689, 606, 796, 804), box(795, 606, 856, 804), box(855, 606, 958, 804), box(1007, 588, 1092, 810), box(1091, 588, 1152, 810)],
    [90, 60],
    0.35,
    1,
    0.22
  );
  return pieces;
})();

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - (1 - v) ** 3;

function trace(path: Path2D, points: Point[]) {
  points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
}

type Images = Record<Layer, HTMLImageElement>;

function paint(ctx: CanvasRenderingContext2D, images: Images, progress: number[]) {
  const ratio = ctx.canvas.width / ctx.canvas.clientWidth;
  const w = ctx.canvas.clientWidth;
  const h = ctx.canvas.clientHeight;
  const overall = progress.reduce((a, b) => a + b, 0) / progress.length;
  const portrait = w / h < 0.95;

  // Wide screens are filled edge to edge. Upright screens keep the building above the caption
  // and travel along it, so more of the facade is seen than a centre crop would show.
  const zoom = 1.07 - 0.07 * overall;
  const scale = (portrait ? Math.max(w / PHOTO_W, (h * 0.68) / PHOTO_H) : Math.max(w / PHOTO_W, h / PHOTO_H)) * zoom;
  const x = (w - PHOTO_W * scale) * (portrait ? 0.12 + 0.6 * overall : 0.5);
  const y = portrait ? 56 : (h - PHOTO_H * scale) * 0.62;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#26342B";
  ctx.fillRect(0, 0, w, h);
  ctx.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * x, ratio * y);

  // The drawing is plotted from left to right before anything is built on it.
  const finish = clamp((progress[3] - 0.1) / 0.65);
  const plotted = clamp(0.25 + progress[0] / 0.35);
  if (finish < 1) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, PHOTO_W * plotted, PHOTO_H);
    ctx.clip();
    ctx.globalAlpha = 0.5;
    ctx.drawImage(images.lines, 0, 0, PHOTO_W, PHOTO_H);
    ctx.restore();
    if (plotted < 1) {
      ctx.fillStyle = "#FF6800";
      ctx.fillRect(PHOTO_W * plotted - 1, 0, 2, PHOTO_H);
    }

    // Pieces already in place share one clip per layer, which also avoids seams between them.
    for (const layer of ["frame", "glass"] as const) {
      const settled = new Path2D();
      let any = false;
      for (const piece of PIECES) {
        if (piece.layer !== layer || progress[piece.stage] < piece.end - 1e-4) continue;
        trace(settled, piece.points);
        any = true;
      }
      if (!any) continue;
      ctx.save();
      ctx.clip(settled);
      ctx.drawImage(images[layer], 0, 0, PHOTO_W, PHOTO_H);
      ctx.restore();
    }

    for (const piece of PIECES) {
      const local = clamp((progress[piece.stage] - piece.start) / (piece.end - piece.start));
      if (local <= 0 || progress[piece.stage] >= piece.end - 1e-4) continue;
      const left = 1 - easeOut(local);
      const path = new Path2D();
      trace(path, piece.points);
      ctx.save();
      ctx.translate(piece.from[0] * left, piece.from[1] * left);
      ctx.globalAlpha = clamp(local * 4);
      ctx.save();
      ctx.clip(path);
      if (piece.layer === "glass") {
        ctx.fillStyle = "rgba(214, 232, 226, 0.22)";
        ctx.fill(path);
      }
      ctx.drawImage(images[piece.layer], 0, 0, PHOTO_W, PHOTO_H);
      ctx.restore();
      // Edge glow while it is being fitted; gone once it locks in.
      ctx.globalAlpha = clamp(local * 4) * clamp((1 - local) * 3);
      ctx.strokeStyle = "#FF6800";
      ctx.lineWidth = 1.5;
      ctx.stroke(path);
      ctx.restore();
    }
  }

  // Sky, street and planting arrive with the finished building.
  if (finish > 0) {
    ctx.globalAlpha = finish;
    ctx.drawImage(images.photo, 0, 0, PHOTO_W, PHOTO_H);
    ctx.globalAlpha = 1;
  }

  if (portrait) {
    const edge = PHOTO_H;
    const fade = ctx.createLinearGradient(0, edge - 130, 0, edge);
    fade.addColorStop(0, "rgba(38, 52, 43, 0)");
    fade.addColorStop(1, "#26342B");
    ctx.fillStyle = fade;
    ctx.fillRect(-20, edge - 130, PHOTO_W + 40, 134);
  }
}

/** Place first inside a `relative` parent; the sections after it need `relative z-10`. */
export function FacadeBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const root = canvas?.closest("main");
    if (!canvas || !ctx || !root) return;

    const stages = Array.from(root.querySelectorAll<HTMLElement>("[data-build-stage]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shown = stages.map(() => 0);
    let images: Images | null = null;
    let loading = false;
    let frame = 0;
    let last = 0;
    let stale = true;
    let gone = false;

    const load = async () => {
      if (loading) return;
      loading = true;
      try {
        const entries = await Promise.all(
          (Object.keys(SOURCES) as Layer[]).map(async (key) => {
            const img = new Image();
            img.src = SOURCES[key];
            await img.decode();
            return [key, img] as const;
          })
        );
        if (gone) return;
        images = Object.fromEntries(entries) as Images;
        stale = true;
        request();
      } catch {
        loading = false; // The plain green backdrop and captions remain; retried on next scroll.
      }
    };

    const tick = (now: number) => {
      frame = 0;
      const view = window.innerHeight;
      let near = false;
      let visible = false;
      const targets = stages.map((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        if (top < view * 2 && bottom > -view) near = true;
        if (top < view && bottom > 0) visible = true;
        if (still.matches) return 1;
        // Starts once a third of the opening shows and ends before the next section covers it.
        return clamp((view * 0.66 - top) / Math.max(1, bottom - top - view * 0.5));
      });
      if (near) void load();
      if (!images || !visible) {
        // Off screen: jump straight to the right state so the next opening never replays.
        targets.forEach((v, i) => (shown[i] = v));
        stale = true;
        last = 0;
        return;
      }

      const ease = last ? 1 - Math.exp(-(now - last) / 110) : 0.15;
      last = now;
      let moving = false;
      targets.forEach((target, i) => {
        const gap = target - shown[i];
        if (gap === 0) return;
        moving = true;
        shown[i] = Math.abs(gap) < 0.0008 || still.matches ? target : shown[i] + gap * ease;
      });
      if (moving || stale) {
        stale = false;
        paint(ctx, images, shown);
        stages.forEach((el, i) => el.style.setProperty("--built", shown[i].toFixed(3)));
      }
      if (moving) request();
      else last = 0;
    };
    const request = () => {
      if (!frame && !gone) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      stale = true;
      request();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("scroll", request, { passive: true });
    still.addEventListener("change", resize);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      still.removeEventListener("change", resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#26342B]">
      <canvas ref={canvasRef} className="sticky top-0 block h-[100lvh] w-full" />
    </div>
  );
}

const STAGES = [
  {
    title: "It starts with the structure",
    titleNe: "सुरुवात संरचनाबाट",
    text: "Columns and floors go up first. They set the openings that everything else has to fit.",
    textNe: "पहिले पिलर र तला बन्छन्। बाँकी सबै काम तिनै खुला भागको नापमा मिलाइन्छ।",
  },
  {
    title: "Aluminium gives it shape",
    titleNe: "आल्मुनियमले आकार दिन्छ",
    text: "Cladding panels, fins and window frames are fitted piece by piece.",
    textNe: "क्ल्याडिङ प्यानल, फिन र झ्यालका फ्रेम एक-एक गरी जडान हुन्छन्।",
  },
  {
    title: "Glass closes it in",
    titleNe: "सिसाले भवन पूरा घेर्छ",
    text: "Each pane is set into its frame, from the top floors down to the shopfront.",
    textNe: "माथिल्लो तलादेखि पसलको अगाडिसम्म, हरेक सिसा आफ्नो फ्रेममा जडान हुन्छ।",
  },
  {
    title: "The finished building",
    titleNe: "तयार भवन",
    text: "Structure, aluminium and glass, working together as one facade.",
    textNe: "संरचना, आल्मुनियम र सिसा मिलेर बनेको एउटै सुन्दर मोहडा।",
  },
];

/** An opening between homepage sections where stage 0 to 3 of the building is assembled. */
export function BuildStage({ stage }: { stage: 0 | 1 | 2 | 3 }) {
  const { locale } = useLanguage();
  const copy = STAGES[stage];
  const ne = locale === "ne";

  return (
    <section data-build-stage={stage} className="relative z-10 flex h-[115svh] items-end lg:h-[140svh]">
      <div className="sticky bottom-[4.5rem] mx-auto w-full max-w-[1360px] px-4 pb-4 sm:px-6 lg:bottom-0 lg:px-8 lg:pb-10">
        <div className="max-w-md overflow-hidden rounded-xl bg-[#292B28] text-white shadow-[0_18px_40px_rgb(41_43_40/0.35)]">
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl">{ne ? copy.titleNe : copy.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">{ne ? copy.textNe : copy.text}</p>
          </div>
          <div aria-hidden="true" className="flex gap-1 px-5 pb-5 sm:px-6">
            {STAGES.map((_, i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                <span
                  className="block h-full origin-left bg-[#FF6800]"
                  style={{ transform: `scaleX(${i < stage ? 1 : i === stage ? "var(--built, 0)" : 0})` }}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
