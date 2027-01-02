"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { BrandLogo } from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
} from "./SocialIcons";
import { useLanguage } from "@/lib/i18n/context";
import { buildTelUrl, safeUrl } from "@/lib/utils";
import type { PublicSettings, ServiceDTO } from "@/lib/queries";

export function Footer({
  settings,
  services,
}: {
  settings: PublicSettings;
  services: ServiceDTO[];
}) {
  const { t, locale } = useLanguage();

  const socials = [
    { label: "Facebook", url: safeUrl(settings.facebookUrl), Icon: FacebookIcon },
    { label: "Instagram", url: safeUrl(settings.instagramUrl), Icon: InstagramIcon },
    { label: "YouTube", url: safeUrl(settings.youtubeUrl), Icon: YouTubeIcon },
    { label: "TikTok", url: safeUrl(settings.tiktokUrl), Icon: TikTokIcon },
  ].filter((s) => Boolean(s.url));

  const year = new Date().getFullYear();
  const mapHref =
    safeUrl(settings.googleMapsUrl) ||
    "https://www.google.com/maps/search/Janakpur,+Madhesh+Province,+Nepal";
  const embedUrl = safeUrl(settings.googleMapsEmbedUrl);

  return (
    <footer className="bg-[#292B28] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-8 lg:gap-6 items-start">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-3 space-y-4">
            <BrandLogo
              businessName={settings.businessName}
              logoUrl={settings.logoUrl}
              variant="light"
            />
            <p className="text-[13px] text-[#B8C4C0] leading-relaxed max-w-xs">
              {settings.footerContent ||
                "Complete aluminium, glass, UPVC and custom fabrication solutions in Janakpur."}
            </p>
            {socials.length > 0 && (
              <div className="flex items-center gap-2.5 pt-1">
                {socials.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 lg:h-8 lg:w-8 items-center justify-center rounded-full border border-white/15 text-white/85 hover:bg-[#FF6800] hover:border-[#FF6800] hover:text-white transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-2 lg:mb-4">Quick Links</h3>
            <ul className="lg:space-y-2 text-sm lg:text-[13px] text-[#CBD5D2]">
              {[
                { href: "/", label: t.nav.home },
                { href: "/about", label: t.nav.about },
                { href: "/products", label: t.nav.products },
                { href: "/services", label: t.nav.services },
                { href: "/projects", label: t.nav.projects },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 lg:min-h-0 items-center gap-1.5 leading-snug hover:text-[#FF6800] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FF6800]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-2 lg:mb-4">
              {t.footer.services}
            </h3>
            <ul className="lg:space-y-2 text-sm lg:text-[13px] text-[#CBD5D2]">
              {(services.length > 0
                ? services.slice(0, 5).map((s) => ({
                    label: locale === "ne" && s.nameNe ? s.nameNe : s.name,
                    href: "/services",
                  }))
                : [
                    { label: "Aluminium Fabrication", href: "/services" },
                    { label: "Glass Work", href: "/services" },
                    { label: "UPVC Solutions", href: "/services" },
                    { label: "Steel Fabrication", href: "/services" },
                    { label: "Custom Works", href: "/services" },
                  ]
              ).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 lg:min-h-0 items-center gap-1.5 leading-snug hover:text-[#FF6800] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FF6800] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-2 lg:mb-4">
              {t.footer.contact}
            </h3>
            <ul className="space-y-2.5 text-sm lg:text-[13px] text-[#CBD5D2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FF6800] shrink-0 mt-0.5" />
                <span>{settings.address || settings.city || t.brand.location}</span>
              </li>
              {settings.contacts.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#FF6800] shrink-0 mt-3.5 lg:mt-0.5" />
                  <span className="flex flex-col lg:gap-1.5">
                    {settings.contacts.map((contact) => (
                      <a
                        key={contact.phone}
                        href={buildTelUrl(contact.phone)}
                        title={contact.name || undefined}
                        className="inline-flex min-h-11 lg:min-h-0 items-center whitespace-nowrap hover:text-white"
                      >
                        {contact.phone}
                      </a>
                    ))}
                  </span>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#FF6800] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white truncate">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.businessHours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#FF6800] shrink-0 mt-0.5" />
                  <span>{settings.businessHours}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Map card */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            {embedUrl ? (
              <div className="overflow-hidden rounded-lg border border-white/15 bg-white h-44 lg:h-28">
                <iframe
                  src={embedUrl}
                  title={`${settings.businessName} location map`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#EEF1F0] text-[#292B28] shadow-sm transition-transform hover:scale-[1.02]"
                style={{
                  backgroundImage:
                    "linear-gradient(28deg, transparent 42%, #ffffff 42% 46%, transparent 46%), linear-gradient(-38deg, transparent 30%, #dbe4e1 30% 35%, transparent 35%), linear-gradient(90deg, transparent 60%, #e4ebe8 60% 64%, transparent 64%), radial-gradient(circle at 22% 72%, #d4ead7 0 22%, transparent 23%)",
                }}
              >
                <div className="relative z-10 flex flex-col items-center rounded-md bg-white/95 px-2.5 py-1.5 shadow text-center">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-[#292B28]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF6800] fill-[#FF6800]/20" />
                    <span>Janakpur</span>
                  </div>
                  <span className="mt-0.5 inline-flex items-center gap-0.5 text-[9px] font-medium text-[#475450] group-hover:text-[#35483C]">
                    Open Map <ExternalLink className="h-2.5 w-2.5" />
                  </span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2 text-xs lg:text-[11px] text-[#A9B5B1]">
          <p>
            © {year} {settings.businessName}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="inline-flex min-h-11 lg:min-h-0 items-center hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 lg:min-h-0 items-center hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/admin" className="inline-flex min-h-11 lg:min-h-0 items-center hover:text-[#FF6800] transition-colors font-medium">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
