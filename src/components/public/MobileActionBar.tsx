"use client";

import Link from "next/link";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/utils";
import type { PublicSettings } from "@/lib/queries";

/** Call, WhatsApp and quote buttons kept within thumb reach on phones and tablets. */
export function MobileActionBar({ settings }: { settings: PublicSettings }) {
  const { t, locale } = useLanguage();
  const phone = settings.contacts[0]?.phone;
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am interested in your aluminium and glass services. Please share more details.`
  );
  const item =
    "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold";

  return (
    <>
      {/* Keeps the end of the footer clear of the bar. */}
      <div aria-hidden="true" className="h-14 bg-[#292B28] lg:hidden" />
      <nav
        aria-label="Quick contact"
        className="mobile-action-bar fixed inset-x-0 bottom-0 z-30 flex divide-x divide-line border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgb(41_43_40/0.12)] lg:hidden"
      >
        {phone && (
          <a href={buildTelUrl(phone)} className={`${item} text-[#35483C]`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            {locale === "ne" ? "फोन" : "Call"}
          </a>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${item} text-[#35483C]`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.nav.whatsapp}
          </a>
        )}
        <Link href="/quote" className={`${item} bg-[#FF6800] text-[#292B28]`}>
          <FileText className="h-5 w-5" aria-hidden="true" />
          {t.nav.quote}
        </Link>
      </nav>
    </>
  );
}
