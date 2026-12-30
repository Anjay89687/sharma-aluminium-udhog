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
  return (
    <Link href={href} className={cn("inline-flex items-center gap-3 group", className)}>
      {logoUrl ? (
        <div className="relative h-9 w-9 overflow-hidden rounded-sm border border-[#A7A9AC]/40 bg-white">
          <Image src={logoUrl} alt={businessName} fill className="object-contain p-0.5" sizes="36px" />
        </div>
      ) : (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="32"
            height="32"
            rx="2"
            stroke={isLight ? "#FFFFFF" : "#111111"}
            strokeWidth="2"
          />
          <rect
            x="7"
            y="7"
            width="22"
            height="22"
            stroke="#A7A9AC"
            strokeWidth="1.5"
          />
          <line x1="18" y1="7" x2="18" y2="29" stroke={isLight ? "#FFFFFF" : "#111111"} strokeWidth="2" />
          <line x1="7" y1="18" x2="29" y2="18" stroke="#A7A9AC" strokeWidth="1.5" />
        </svg>
      )}
      <div className="flex flex-col leading-tight">
        <span
          className={cn(
            "text-sm sm:text-[15px] font-semibold tracking-[0.06em] uppercase",
            isLight ? "text-white" : "text-[#111111]"
          )}
        >
          {businessName}
        </span>
        <span
          className={cn(
            "text-[10px] tracking-[0.18em] uppercase",
            isLight ? "text-[#A7A9AC]" : "text-[#52555A]"
          )}
        >
          Janakpur · Nepal
        </span>
      </div>
    </Link>
  );
}
