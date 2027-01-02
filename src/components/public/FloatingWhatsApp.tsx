"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { PublicSettings } from "@/lib/queries";

export function FloatingWhatsApp({ settings }: { settings: PublicSettings }) {
  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am interested in your aluminium and glass services. Please share more details.`
  );

  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 h-13 w-13 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-hover hover:scale-105 transition-all"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
