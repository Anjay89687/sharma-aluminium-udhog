"use client";

import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-line bg-tint p-0.5 text-[11px] font-medium",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "px-2 py-1 rounded-md transition-colors cursor-pointer",
          locale === "en" ? "bg-primary text-white" : "text-body hover:text-ink"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ne")}
        className={cn(
          "px-2 py-1 rounded-md transition-colors cursor-pointer",
          locale === "ne" ? "bg-primary text-white" : "text-body hover:text-ink"
        )}
      >
        नेपाली
      </button>
    </div>
  );
}
