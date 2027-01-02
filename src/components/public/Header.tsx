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
import { buildTelUrl, buildWhatsAppUrl, cn, safeUrl } from "@/lib/utils";
import type { PublicSettings, CategoryDTO, ServiceDTO } from "@/lib/queries";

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
  services = [],
}: {
  settings: PublicSettings;
  categories?: CategoryDTO[];
  services?: ServiceDTO[];
}) {
  const { t, locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"products" | "services" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const links: Array<{
    href: string;
    label: string;
    dropdown?: "products" | "services";
  }> = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/products", label: t.nav.products, dropdown: "products" },
    { href: "/services", label: t.nav.services, dropdown: "services" },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const productItems =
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
        "sticky -top-10 lg:top-0 z-40 w-full transition-shadow duration-200",
        scrolled ? "shadow-md" : "shadow-none"
      )}
    >
      {/* Top deep forest green utility bar */}
      <div className="bg-[#35483C] text-white border-b border-white/10">
        <div className="mx-auto flex h-10 lg:h-9 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8 text-xs">
          <div className="flex items-center gap-4 min-w-0 text-[#E6EEEC]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF6800]" />
              <span className="truncate">
                {settings.address || settings.city || t.brand.location}
              </span>
            </span>
            {settings.businessHours && (
              <span className="hidden md:inline-flex items-center gap-1.5 pl-4 border-l border-white/20 truncate">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#FF6800]" />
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
                    className="text-white/85 hover:text-[#FF6800] transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}

            <div className="-mr-2.5 inline-flex items-center font-medium lg:mr-0">
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={cn(
                  "h-10 lg:h-9 min-w-10 px-2.5 cursor-pointer transition-colors",
                  locale === "en"
                    ? "text-[#FF6800] font-semibold"
                    : "text-white/75 hover:text-white"
                )}
              >
                EN
              </button>
              <span className="text-white/30">|</span>
              <button
                type="button"
                onClick={() => setLocale("ne")}
                className={cn(
                  "h-10 lg:h-9 min-w-10 px-2.5 cursor-pointer transition-colors",
                  locale === "ne"
                    ? "text-[#FF6800] font-semibold"
                    : "text-white/75 hover:text-white"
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
        <div className="mx-auto flex h-16 lg:h-[74px] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo
            businessName={settings.businessName}
            logoUrl={settings.logoUrl}
            variant="dark"
          />

          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            aria-label="Primary navigation"
          >
            {links.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              if (link.dropdown) {
                const isProducts = link.dropdown === "products";
                const isOpen = openMenu === link.dropdown;
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(link.dropdown!)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu((prev) =>
                          prev === link.dropdown ? null : link.dropdown!
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap",
                        active
                          ? "bg-[#FF6800] text-white font-semibold"
                          : "text-[#1A2B26] hover:text-[#FF6800]"
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-2 w-64 z-50">
                        <div className="rounded-lg border border-line bg-white py-2 shadow-xl">
                          <Link
                            href={isProducts ? "/products" : "/services"}
                            onClick={() => setOpenMenu(null)}
                            className="block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#35483C] hover:bg-tint border-b border-line-soft"
                          >
                            {isProducts ? t.sections.viewAllProducts : "View All Services"}
                          </Link>
                          {isProducts
                            ? productItems.map((cat) => (
                                <Link
                                  key={cat.slug}
                                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                                  onClick={() => setOpenMenu(null)}
                                  className="block px-4 py-2 text-[13px] text-[#35433E] hover:bg-tint hover:text-[#FF6800] transition-colors"
                                >
                                  {locale === "ne" && cat.nameNe ? cat.nameNe : cat.name}
                                </Link>
                              ))
                            : services.slice(0, 8).map((svc) => (
                                <Link
                                  key={svc._id}
                                  href="/services"
                                  onClick={() => setOpenMenu(null)}
                                  className="block px-4 py-2 text-[13px] text-[#35433E] hover:bg-tint hover:text-[#FF6800] transition-colors"
                                >
                                  {locale === "ne" && svc.nameNe ? svc.nameNe : svc.name}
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
                    "rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-[#FF6800] text-white font-semibold shadow-sm"
                      : "text-[#1A2B26] hover:text-[#FF6800]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            {settings.contacts.length > 0 && (
              <div className="hidden xl:flex items-center gap-2.5 pr-3.5 border-r border-line">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6800] text-white shadow-sm">
                  <PhoneCall className="h-4 w-4" />
                </span>
                <span className="flex flex-col leading-tight whitespace-nowrap">
                  {settings.contacts.length === 1 && (
                    <span className="text-[11px] font-medium text-[#5D6864]">Get In Touch</span>
                  )}
                  {settings.contacts.slice(0, 2).map((contact) => (
                    <a
                      key={contact.phone}
                      href={buildTelUrl(contact.phone)}
                      title={contact.name || undefined}
                      className="py-0.5 text-[13px] font-bold text-[#292B28] hover:text-[#E05C00] transition-colors"
                    >
                      {contact.phone}
                    </a>
                  ))}
                </span>
              </div>
            )}
            <Link
              href="/quote"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#FF6800] px-4 text-[13px] font-semibold text-white hover:bg-[#E55D00] transition-colors shadow-sm"
            >
              <FileText className="h-4 w-4" />
              <span>{t.nav.quote}</span>
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/quote"
              className="hidden sm:inline-flex h-11 items-center gap-1.5 rounded-md bg-[#FF6800] px-3 text-xs font-semibold text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.nav.quote}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-[#35483C] cursor-pointer"
              aria-expanded={open}
              aria-label={open ? t.nav.close : t.nav.menu}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-lg">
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
                    "px-3 py-3 text-base font-medium border-b border-line-soft",
                    active ? "text-[#FF6800] bg-tint font-semibold" : "text-body"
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
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#FF6800] text-sm font-semibold text-white"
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
              {settings.contacts.map((contact) => (
                <a
                  key={contact.phone}
                  href={buildTelUrl(contact.phone)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line text-sm font-medium text-[#35483C]"
                >
                  <PhoneCall className="h-4 w-4 text-[#FF6800]" />
                  {contact.phone}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
