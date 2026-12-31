import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DEFAULT_LOGO_PATH = "/images/sharma-logo.png";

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
  const src = logoUrl && logoUrl.trim().length > 0 ? logoUrl : DEFAULT_LOGO_PATH;

  return (
    <Link
      href={href}
      aria-label={businessName}
      className={cn(
        "inline-flex items-center shrink-0 transition-opacity hover:opacity-90",
        isLight && "rounded-lg bg-white px-2.5 py-1.5 shadow-sm",
        className
      )}
    >
      <Image
        src={src}
        alt={businessName}
        width={2000}
        height={667}
        priority
        sizes="(max-width: 640px) 150px, 190px"
        className={cn(
          "w-auto object-contain select-none",
          isLight ? "h-10 sm:h-11" : "h-12 sm:h-[54px] lg:h-[58px]"
        )}
      />
    </Link>
  );
}
