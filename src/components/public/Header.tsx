"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { PublicSettings } from "@/lib/queries";

export function Header({ settings }: { settings: PublicSettings }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to inquire about your aluminium and glass solutions.`
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#DADDE1] shadow-[0_1px_12px_rgba(17,17,17,0.05)]"
          : "bg-white border-[#E5E7EB]"
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo
          businessName={settings.businessName}
          logoUrl={settings.logoUrl}
          variant="dark"
        />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-[13px] font-medium tracking-wide transition-colors relative",
                  active ? "text-[#111111]" : "text-[#52555A] hover:text-[#111111]"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#111111]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#DADDE1] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors"
              aria-label={t.nav.whatsapp}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t.nav.whatsapp}</span>
            </a>
          )}
          <Link
            href="/quote"
            className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#111111] px-4 text-xs font-medium tracking-wide text-white hover:bg-[#242424] transition-colors"
          >
            <span>{t.nav.quote}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DADDE1] text-[#111111]"
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#DADDE1] bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3 py-3 text-sm font-medium border-b border-[#F7F7F7]",
                    active ? "text-[#111111] bg-[#F7F7F7]" : "text-[#52555A]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#111111] text-sm font-medium text-white"
              >
                {t.nav.quote}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#DADDE1] text-sm font-medium text-[#111111]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.nav.whatsapp}
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
