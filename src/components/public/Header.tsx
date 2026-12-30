"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MapPin,
  Clock,
  PhoneCall,
  FileText,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
} from "./SocialIcons";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl, cn, safeUrl } from "@/lib/utils";
import type { PublicSettings, CategoryDTO } from "@/lib/queries";

const FALLBACK_DROPDOWN_CATEGORIES = [
  { name: "Aluminium Windows", nameNe: "आल्मुनियम झ्याल", slug: "aluminium-windows" },
  { name: "Aluminium Doors", nameNe: "आल्मुनियम ढोका", slug: "aluminium-doors" },
  { name: "Sliding Doors", nameNe: "स्लाइडिङ ढोका", slug: "sliding-doors" },
  { name: "Glass Partitions", nameNe: "ग्लास पार्टिसन", slug: "glass-partitions" },
  { name: "Shower Glass", nameNe: "शावर ग्लास", slug: "shower-glass" },
  { name: "UPVC Windows & Doors", nameNe: "UPVC झ्याल र ढोका", slug: "upvc-windows-and-doors" },
];

export function Header({
  settings,
  categories = [],
}: {
  settings: PublicSettings;
  categories?: CategoryDTO[];
}) {
  const { t, locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products, dropdown: true },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const dropdownItems =
    categories.length > 0 ? categories.slice(0, 8) : FALLBACK_DROPDOWN_CATEGORIES;

  const socials = [
    { label: "Facebook", url: safeUrl(settings.facebookUrl), Icon: FacebookIcon },
    { label: "Instagram", url: safeUrl(settings.instagramUrl), Icon: InstagramIcon },
    { label: "YouTube", url: safeUrl(settings.youtubeUrl), Icon: YouTubeIcon },
    { label: "TikTok", url: safeUrl(settings.tiktokUrl), Icon: TikTokIcon },
  ].filter((s) => Boolean(s.url));

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to inquire about your aluminium and glass solutions.`
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-shadow duration-200",
        scrolled ? "shadow-md" : "shadow-none"
      )}
    >
      {/* Top utility bar */}
      <div className="bg-[#0F1012] text-white border-b border-white/10">
        <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8 text-[11px] sm:text-xs">
          <div className="flex items-center gap-4 min-w-0 text-[#E5E7EB]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/80" />
              <span className="truncate">
                {settings.address || settings.city || t.brand.location}
              </span>
            </span>
            {settings.businessHours && (
              <span className="hidden md:inline-flex items-center gap-1.5 pl-4 border-l border-white/20 truncate">
                <Clock className="h-3.5 w-3.5 shrink-0 text-white/80" />
                <span className="truncate">{settings.businessHours}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {socials.length > 0 && (
              <div className="hidden sm:flex items-center gap-3 pr-3 border-r border-white/20">
                {socials.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}

            <div className="inline-flex items-center gap-2 font-medium">
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={cn(
                  "cursor-pointer transition-colors",
                  locale === "en"
                    ? "text-white font-semibold"
                    : "text-white/60 hover:text-white"
                )}
              >
                EN
              </button>
              <span className="text-white/30">|</span>
              <button
                type="button"
                onClick={() => setLocale("ne")}
                className={cn(
                  "cursor-pointer transition-colors",
                  locale === "ne"
                    ? "text-white font-semibold"
                    : "text-white/60 hover:text-white"
                )}
              >
                नेपाली
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main white navbar */}
      <div className="bg-white/98 backdrop-blur-md border-b border-line">
        <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo
            businessName={settings.businessName}
            logoUrl={settings.logoUrl}
            variant="dark"
          />

          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Primary navigation"
          >
            {links.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              if (link.dropdown) {
                return (
                  <div
                    key={link.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setProductsOpen((v) => !v)}
                      className={cn(
                        "relative inline-flex items-center gap-1 px-3 py-2 text-[13.5px] font-medium transition-colors cursor-pointer",
                        active ? "text-[#111214] font-semibold" : "text-[#2A2E35] hover:text-[#111214]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                      {active && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#111214]" />
                      )}
                    </button>

                    {productsOpen && (
                      <div className="absolute left-0 top-full pt-1 w-60 z-50">
                        <div className="rounded-lg border border-line bg-white py-2 shadow-xl">
                          <Link
                            href="/products"
                            onClick={() => setProductsOpen(false)}
                            className="block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#111214] hover:bg-tint border-b border-line-soft"
                          >
                            {t.sections.viewAllProducts}
                          </Link>
                          {dropdownItems.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/products?category=${encodeURIComponent(cat.slug)}`}
                              onClick={() => setProductsOpen(false)}
                              className="block px-4 py-2 text-[13px] text-[#374151] hover:bg-tint hover:text-[#111214] transition-colors"
                            >
                              {locale === "ne" && cat.nameNe ? cat.nameNe : cat.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                    active
                      ? "text-[#111214] font-semibold"
                      : "text-[#2A2E35] hover:text-[#111214]"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#111214]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {settings.phone && (
              <a
                href={`tel:${settings.phone}`}
                className="hidden xl:flex items-center gap-2.5 pr-4 border-r border-line group"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#111214] group-hover:bg-tint transition-colors">
                  <PhoneCall className="h-4.5 w-4.5" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-medium text-[#5F656E]">
                    Get In Touch
                  </span>
                  <span className="text-[13px] font-bold text-[#111214] tabular-nums">
                    {settings.phone}
                  </span>
                </span>
              </a>
            )}
            <Link
              href="/quote"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#111214] px-4 text-[13px] font-semibold text-white hover:bg-[#26292E] transition-colors shadow-sm"
            >
              <FileText className="h-4 w-4" />
              <span>{t.nav.quote}</span>
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/quote"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md bg-[#111214] px-3 text-xs font-semibold text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.nav.quote}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-[#111214] cursor-pointer"
              aria-label={open ? t.nav.close : t.nav.menu}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-b border-line bg-white shadow-lg">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-0.5">
            {links.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3 py-3 text-sm font-medium border-b border-line-soft",
                    active ? "text-[#111214] bg-tint font-semibold" : "text-body"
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
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#111214] text-sm font-semibold text-white"
              >
                <FileText className="h-4 w-4" />
                {t.nav.quote}
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.contact.chatWhatsApp}
                </a>
              )}
              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line text-sm font-medium text-[#111214]"
                >
                  <PhoneCall className="h-4 w-4" />
                  {settings.phone}
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
