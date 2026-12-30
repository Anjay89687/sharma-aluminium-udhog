"use client";

import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm border border-[#DADDE1] bg-[#F7F7F7] p-0.5 text-[11px] font-medium",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "px-2 py-1 rounded-[2px] transition-colors cursor-pointer",
          locale === "en" ? "bg-[#111111] text-white" : "text-[#52555A] hover:text-[#111111]"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ne")}
        className={cn(
          "px-2 py-1 rounded-[2px] transition-colors cursor-pointer",
          locale === "ne" ? "bg-[#111111] text-white" : "text-[#52555A] hover:text-[#111111]"
        )}
      >
        नेपाली
      </button>
    </div>
  );
}
