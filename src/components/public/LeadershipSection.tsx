"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter, Space_Grotesk } from "next/font/google";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { LeaderProfile } from "@/lib/leaders";
import { cn, sanitizePhoneForWhatsApp } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";

const headingFont = Space_Grotesk({ subsets: ["latin"], display: "swap" });
const bodyFont = Inter({ subsets: ["latin"], display: "swap" });

const HEADING = {
  fontFamily: `${headingFont.style.fontFamily}, var(--font-devanagari), sans-serif`,
};
const BODY = {
  fontFamily: `${bodyFont.style.fontFamily}, var(--font-devanagari), sans-serif`,
};

type Side = "left" | "middle" | "right";

/** A sash that slides aside to reveal the portrait, like a sliding window opening. */
const sash: Variants = {
  closed: { x: "0%" },
  open: (side: Side) => ({
    x: side === "left" ? "-101%" : "101%",
    transition: { duration: 1.1, delay: 0.1, ease: [0.65, 0, 0.2, 1] },
  }),
};

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((word) => Array.from(word)[0] ?? "")
    .join("");
}

/**
 * One profile. With a `side`, it fills one pane of the shared window and its rows line up
 * with its neighbours'. Without one, it stands alone in its own frame. A `trio` shares the
 * window on wide screens only; on tablets each profile is a photo with its text beside it.
 */
function Leader({
  leader,
  side,
  solo,
  trio,
}: {
  leader: LeaderProfile;
  side?: Side;
  solo: boolean;
  trio: boolean;
}) {
  const { locale, t } = useLanguage();
  const [showWork, setShowWork] = useState(false);
  const pick = (en: string, ne: string) => (locale === "ne" && ne ? ne : en);

  const name = pick(leader.name, leader.nameNe);
  const role = pick(leader.role, leader.roleNe);
  const bio = pick(leader.bio, leader.bioNe);
  const tel = leader.phone.replace(/[^\d+]/g, "");
  const whatsapp = sanitizePhoneForWhatsApp(leader.whatsapp);

  const pair = Boolean(side) && !trio;
  const inset = cn(
    pair && side === "left" && "md:pr-6 lg:pr-12",
    pair && side === "right" && "md:pl-1 md:pr-5 lg:pr-11",
    (solo || trio) && "md:pl-1",
    trio && "lg:pr-6 xl:pr-10",
    trio && side === "left" && "lg:pl-0"
  );

  return (
    <article
      className={cn(
        "group",
        pair && "md:row-span-5 md:row-start-1 md:grid md:grid-rows-subgrid",
        pair && side === "left" && "md:col-start-1",
        pair && side === "right" && "md:col-start-2",
        (solo || trio) && "md:grid md:grid-cols-2 md:items-center",
        trio && "lg:row-span-5 lg:row-start-1 lg:grid-cols-1 lg:grid-rows-subgrid lg:items-stretch",
        trio && side === "left" && "lg:col-start-1",
        trio && side === "middle" && "lg:col-start-2",
        trio && side === "right" && "lg:col-start-3"
      )}
    >
      <div
        className={cn(
          "relative rounded-3xl bg-[#292B28] p-2 shadow-[0_28px_48px_-24px_rgb(20_22_20/0.8)]",
          pair && "md:rounded-none md:bg-transparent md:shadow-none",
          pair && side === "left" && "md:pr-1",
          pair && side === "right" && "md:pl-1",
          solo && "md:mr-6 lg:mr-12",
          trio && "md:mr-6 lg:mr-0 lg:rounded-none lg:bg-transparent lg:shadow-none",
          trio && side !== "left" && "lg:pl-1",
          trio && side !== "right" && "lg:pr-1"
        )}
      >
        <motion.div
          initial="closed"
          whileInView="open"
          viewport={{ once: true, amount: 0.35 }}
          className={cn(
            "relative aspect-square overflow-hidden rounded-2xl",
            pair && side === "left" && "md:rounded-r-[4px]",
            pair && side === "right" && "md:rounded-l-[4px]",
            trio && side !== "left" && "lg:rounded-l-[4px]",
            trio && side !== "right" && "lg:rounded-r-[4px]"
          )}
        >
          {leader.image ? (
            <Image
              src={leader.image}
              alt={role ? `${name}, ${role}` : name}
              fill
              sizes={
                trio
                  ? "(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) 50vw, (max-width: 1391px) 33vw, 440px"
                  : "(max-width: 767px) calc(100vw - 48px), (max-width: 1391px) 50vw, 640px"
              }
              className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <span
              aria-hidden="true"
              style={HEADING}
              className="absolute inset-0 grid place-items-center text-7xl font-bold text-[#F3EEE5]/30"
            >
              {initials(name)}
            </span>
          )}
          <motion.div
            aria-hidden="true"
            variants={sash}
            custom={side ?? "right"}
            className="absolute inset-0 bg-[#35483C]"
          />
        </motion.div>
      </div>

      <div className={cn(pair && "md:contents", trio && "lg:contents")}>
        <FadeIn className={cn("pt-7 md:row-start-2 lg:pt-9", inset)}>
          <h3
            style={HEADING}
            className={cn(
              "text-[1.875rem] font-bold leading-[1.1] tracking-[-0.02em] text-white [&:lang(ne)]:leading-[1.35]",
              trio ? "lg:text-[1.625rem] xl:text-[1.875rem]" : "lg:text-4xl"
            )}
          >
            {name}
          </h3>
          {role && (
            <p style={HEADING} className="mt-2 text-base font-medium text-[#F3EEE5]/85 lg:text-lg">
              {role}
            </p>
          )}
        </FadeIn>

        {bio && (
          <FadeIn className={cn("pt-5 md:row-start-3", inset)}>
            <p className="max-w-[62ch] whitespace-pre-line text-base leading-relaxed text-[#F3EEE5]/90">
              {bio}
            </p>
          </FadeIn>
        )}

        {leader.expertise.length > 0 && (
          <FadeIn className={cn("pt-4 md:pt-8 md:row-start-4", inset)}>
            <h4 style={HEADING} className="text-base font-semibold text-white">
              <span className="hidden md:inline">{t.sections.leadershipExpertise}</span>
              <button
                type="button"
                aria-expanded={showWork}
                onClick={() => setShowWork((shown) => !shown)}
                className="flex min-h-12 w-full cursor-pointer items-center justify-between border-y border-[#F3EEE5]/25 md:hidden"
              >
                {t.sections.leadershipExpertise}
                <ChevronDown
                  aria-hidden="true"
                  className={cn("h-5 w-5 transition-transform", showWork && "rotate-180")}
                />
              </button>
            </h4>
            <ul
              className={cn(
                "mt-3 grid-cols-2 gap-x-6 md:grid md:grid-cols-1",
                showWork ? "grid" : "hidden",
                !trio && "lg:grid-cols-2"
              )}
            >
              {leader.expertise.map((item, idx) => (
                <li
                  key={`${item.title}-${idx}`}
                  className="border-t border-[#F3EEE5]/25 py-3 text-[15px] leading-snug text-[#F3EEE5]"
                >
                  {pick(item.title, item.titleNe)}
                </li>
              ))}
            </ul>
          </FadeIn>
        )}

        {(tel || whatsapp) && (
          <FadeIn
            className={cn(
              "flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap md:row-start-5",
              trio && "lg:flex-col lg:flex-nowrap",
              inset
            )}
          >
            {tel && (
              <a
                href={`tel:${tel}`}
                className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FF6800] px-6 text-[15px] font-semibold text-[#292B28] transition-colors hover:bg-[#FF8126] focus-visible:outline-[#F3EEE5]"
              >
                <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>{t.sections.leadershipCall}</span>{" "}
                <span className="font-medium">{leader.phone}</span>
                <span className="sr-only">, {name}</span>
              </a>
            )}
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-[#F3EEE5]/50 px-6 text-[15px] font-semibold text-[#F3EEE5] transition-colors hover:border-[#F3EEE5] hover:bg-[#F3EEE5] hover:text-[#292B28] focus-visible:outline-[#F3EEE5]"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>{t.nav.whatsapp}</span>
                <span className="sr-only">, {name}</span>
              </a>
            )}
          </FadeIn>
        )}
      </div>
    </article>
  );
}

/**
 * Two or three profiles share one frame, like a window with a pane each. Any other number
 * (they are managed in the admin dashboard) falls back to a frame each.
 */
export function LeadershipSection({ leaders }: { leaders: LeaderProfile[] }) {
  const { t } = useLanguage();
  if (leaders.length === 0) return null;

  const paired = leaders.length === 2;
  const trio = leaders.length === 3;
  const solo = leaders.length === 1;
  const sides: Side[] = trio ? ["left", "middle", "right"] : paired ? ["left", "right"] : [];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="leadership-heading"
        style={BODY}
        className="overflow-hidden bg-[#35483C] py-12 text-[#F3EEE5] sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-4 md:grid-cols-2 md:items-end md:gap-0">
            <h2
              id="leadership-heading"
              style={HEADING}
              className="text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:pr-6 lg:text-[3.5rem] [&:lang(ne)]:leading-[1.3]"
            >
              {t.sections.leadershipTitle}
            </h2>
            <p className="max-w-[40ch] text-base leading-relaxed text-[#F3EEE5]/85 md:pl-1 lg:text-lg">
              {t.sections.leadershipIntro}
            </p>
          </FadeIn>

          <div
            className={cn(
              "mt-8 grid gap-y-12 md:gap-y-16 lg:mt-14",
              paired && "md:grid-cols-2 md:grid-rows-[repeat(5,auto)] md:gap-y-0",
              trio && "lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0",
              leaders.length > 3 && "md:grid-cols-2 md:gap-x-8 lg:grid-cols-3"
            )}
          >
            {(paired || trio) && (
              <div
                aria-hidden="true"
                className={cn(
                  "hidden rounded-3xl bg-[#292B28] shadow-[0_32px_56px_-28px_rgb(20_22_20/0.85)]",
                  paired && "md:col-span-2 md:col-start-1 md:row-start-1 md:block",
                  trio && "lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:block"
                )}
              />
            )}
            {leaders.map((leader, idx) => (
              <Leader
                key={`${leader.name}-${idx}`}
                leader={leader}
                side={sides[idx]}
                solo={solo}
                trio={trio}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
