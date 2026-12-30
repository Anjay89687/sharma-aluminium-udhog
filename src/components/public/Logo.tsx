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
          width="40"
          height="36"
          viewBox="0 0 42 38"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Architectural isometric frame in forest green/white + vibrant orange */}
          <path
            d="M3 34V16L13 10V34H3Z"
            fill={isLight ? "#174137" : "#F47A16"}
            fillOpacity={isLight ? "0.9" : "0.95"}
          />
          <path
            d="M15 34V7L26 3V34H15Z"
            fill={isLight ? "#FFFFFF" : "#11322A"}
          />
          <path
            d="M28 34V11L39 17V34H28Z"
            fill={isLight ? "#F47A16" : "#11322A"}
          />
          <line
            x1="8"
            y1="15"
            x2="8"
            y2="34"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <line
            x1="20.5"
            y1="7"
            x2="20.5"
            y2="34"
            stroke={isLight ? "#11322A" : "#F47A16"}
            strokeWidth="1.8"
          />
          <line
            x1="33.5"
            y1="16"
            x2="33.5"
            y2="34"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <line
            x1="1"
            y1="34.5"
            x2="41"
            y2="34.5"
            stroke={isLight ? "#FFFFFF" : "#11322A"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      )}
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[20px] sm:text-[22px] font-extrabold tracking-[0.02em] leading-none",
            isLight ? "text-white" : "text-[#11241F]"
          )}
        >
          {topWord}
        </span>
        <span
          className={cn(
            "mt-1 text-[9px] sm:text-[10px] font-bold tracking-[0.14em] leading-none",
            isLight ? "text-[#F47A16]" : "text-[#11322A]"
          )}
        >
          {subWords}
        </span>
      </div>
    </Link>
  );
}
