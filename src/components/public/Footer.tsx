"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { BrandLogo } from "./Logo";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl, safeUrl } from "@/lib/utils";
import type { PublicSettings, ServiceDTO } from "@/lib/queries";

export function Footer({
  settings,
  services,
}: {
  settings: PublicSettings;
  services: ServiceDTO[];
}) {
  const { t, locale } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to request a quotation for my project.`
  );

  const socials = [
    { label: "Facebook", url: safeUrl(settings.facebookUrl) },
    { label: "Instagram", url: safeUrl(settings.instagramUrl) },
    { label: "TikTok", url: safeUrl(settings.tiktokUrl) },
    { label: "YouTube", url: safeUrl(settings.youtubeUrl) },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white border-t border-[#242424]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Business details */}
          <div className="space-y-4">
            <BrandLogo
              businessName={settings.businessName}
              logoUrl={settings.logoUrl}
              variant="light"
            />
            <p className="text-sm text-[#A7A9AC] leading-relaxed">
              {settings.footerContent || t.brand.tagline}
            </p>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white hover:text-[#111111] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.contact.chatWhatsApp}</span>
              </a>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7A9AC] mb-5">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
              {[
                { href: "/", label: t.nav.home },
                { href: "/about", label: t.nav.about },
                { href: "/products", label: t.nav.products },
                { href: "/projects", label: t.nav.projects },
                { href: "/gallery", label: t.nav.gallery },
                { href: "/quote", label: t.nav.quote },
                { href: "/contact", label: t.nav.contact },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7A9AC] mb-5">
              {t.footer.services}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
              {(services.length > 0
                ? services.slice(0, 6).map((s) => ({
                    label: locale === "ne" && s.nameNe ? s.nameNe : s.name,
                    href: "/services",
                  }))
                : [
                    { label: "Aluminium Windows & Doors", href: "/services" },
                    { label: "Glass Partitions & Glazing", href: "/services" },
                    { label: "ACP Cladding & Railings", href: "/services" },
                    { label: "Aluminium Kitchen Cabinets", href: "/services" },
                    { label: "Shower Glass Enclosures", href: "/services" },
                    { label: "UPVC Windows & Doors", href: "/services" },
                  ]
              ).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7A9AC] mb-5">
              {t.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm text-[#E5E7EB]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#A7A9AC] shrink-0 mt-0.5" />
                <span>{settings.address || settings.city || t.brand.location}</span>
              </li>
              {settings.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#A7A9AC] shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-white">
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#A7A9AC] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-white">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.businessHours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#A7A9AC] shrink-0 mt-0.5" />
                  <span>{settings.businessHours}</span>
                </li>
              )}
            </ul>

            {socials.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#242424]">
                <p className="text-[11px] uppercase tracking-wider text-[#A7A9AC] mb-2">
                  {t.footer.followUs}
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-[#E5E7EB]">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[#242424]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A7A9AC]">
          <p>
            © {year} {settings.businessName}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
