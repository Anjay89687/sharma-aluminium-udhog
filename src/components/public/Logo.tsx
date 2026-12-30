import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  businessName = "Sharma Aluminium Udhog",
  logoUrl,
  variant = "dark",
  href = "/",
  className,
}: {
  businessName?: string;
  logoUrl?: string;
  variant?: "dark" | "light";
  href?: string;
  className?: string;
}) {
  const isLight = variant === "light";
  const parts = businessName.trim().split(/\s+/);
  const topWord = parts[0]?.toUpperCase() || "SHARMA";
  const subWords =
    parts.length > 1 ? parts.slice(1).join(" ").toUpperCase() : "ALUMINIUM UDHOG";

  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 group shrink-0", className)}
    >
      {logoUrl ? (
        <div className="relative h-10 w-10 overflow-hidden rounded border border-line/60 bg-white">
          <Image
            src={logoUrl}
            alt={businessName}
            fill
            className="object-contain p-0.5"
            sizes="40px"
          />
        </div>
      ) : (
        <svg
          width="38"
          height="36"
          viewBox="0 0 40 38"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Architectural isometric aluminium frame mark */}
          <path
            d="M3 34V14L14 7V34H3Z"
            stroke={isLight ? "#FFFFFF" : "#111214"}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 7L24 3V34H14"
            stroke={isLight ? "#FFFFFF" : "#111214"}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 11L37 16V34H24"
            stroke={isLight ? "#FFFFFF" : "#111214"}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line
            x1="8.5"
            y1="14"
            x2="8.5"
            y2="34"
            stroke={isLight ? "#A3A9B3" : "#5F656E"}
            strokeWidth="1.5"
          />
          <line
            x1="19"
            y1="8"
            x2="19"
            y2="34"
            stroke={isLight ? "#FFFFFF" : "#111214"}
            strokeWidth="1.8"
          />
          <line
            x1="30.5"
            y1="16"
            x2="30.5"
            y2="34"
            stroke={isLight ? "#A3A9B3" : "#5F656E"}
            strokeWidth="1.5"
          />
          <line
            x1="1"
            y1="34"
            x2="39"
            y2="34"
            stroke={isLight ? "#FFFFFF" : "#111214"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )}
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[20px] sm:text-[22px] font-extrabold tracking-[0.02em] leading-none",
            isLight ? "text-white" : "text-[#111214]"
          )}
        >
          {topWord}
        </span>
        <span
          className={cn(
            "mt-1 text-[9px] sm:text-[10px] font-bold tracking-[0.14em] leading-none",
            isLight ? "text-[#C9CDD4]" : "text-[#2A2E35]"
          )}
        >
          {subWords}
        </span>
      </div>
    </Link>
  );
}
