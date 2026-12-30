import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { getPublicSettings } from "@/lib/queries";
import { buildWhatsAppUrl, safeUrl } from "@/lib/utils";
import { ContactForm } from "@/components/public/ContactForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sharma Aluminium Udhog in Janakpur, Madhesh Province, Nepal for inquiries, site measurement, and custom quotations.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getPublicSettings();
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to discuss an aluminium or glass project.`
  );
  const mapsUrl = safeUrl(settings.googleMapsUrl);
  const embedUrl = safeUrl(settings.googleMapsEmbedUrl);

  return (
    <main className="bg-[#F7F7F7]">
      <section className="bg-[#111111] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 arch-grid pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7A9AC] mb-3">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">Contact Us</h1>
          <p className="mt-3 text-base text-[#E5E7EB]/85 max-w-2xl">
            Reach out for product inquiries, project discussions, or scheduling a site
            measurement.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-[#DADDE1] bg-white p-7 space-y-6">
              <h2 className="text-xl font-semibold text-[#111111]">Business Details</h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A7A9AC]">
                      Address
                    </p>
                    <p className="mt-0.5 text-[#242424]">
                      {settings.address || settings.city}
                    </p>
                  </div>
                </div>

                {settings.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A7A9AC]">
                        Phone
                      </p>
                      <a href={`tel:${settings.phone}`} className="mt-0.5 block text-[#242424] hover:underline">
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                {settings.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A7A9AC]">
                        Email
                      </p>
                      <a href={`mailto:${settings.email}`} className="mt-0.5 block text-[#242424] hover:underline">
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}

                {settings.businessHours && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A7A9AC]">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-[#242424] whitespace-pre-line">
                        {settings.businessHours}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-2">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#111111] text-sm font-medium text-white hover:bg-[#242424]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>
                )}
                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#DADDE1] text-sm font-medium text-[#111111] hover:border-[#111111]"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {embedUrl && (
              <div className="overflow-hidden rounded-sm border border-[#DADDE1] bg-white h-64">
                <iframe
                  src={embedUrl}
                  title="Business location map"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
