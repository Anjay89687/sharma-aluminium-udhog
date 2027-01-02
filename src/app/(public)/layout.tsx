import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { FloatingWhatsApp } from "@/components/public/FloatingWhatsApp";
import { MobileActionBar } from "@/components/public/MobileActionBar";
import { ScrollProgressBar } from "@/components/public/MotionPrimitives";
import {
  getActiveCategories,
  getPublicSettings,
  getPublishedServices,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services, categories] = await Promise.all([
    getPublicSettings(),
    getPublishedServices(),
    getActiveCategories(),
  ]);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.businessName,
    description: settings.websiteDescription,
    url: baseUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address || undefined,
      addressLocality: "Janakpur",
      addressRegion: "Madhesh Province",
      addressCountry: "NP",
    },
    ...(settings.contacts.length > 0
      ? {
          telephone: settings.contacts[0].phone,
          contactPoint: settings.contacts.map((contact) => ({
            "@type": "ContactPoint",
            contactType: "customer service",
            name: contact.name || undefined,
            telephone: contact.phone,
          })),
        }
      : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.logoUrl ? { image: settings.logoUrl } : {}),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <ScrollProgressBar />
      <Header settings={settings} categories={categories} services={services} />
      <div className="flex-1">{children}</div>
      <Footer settings={settings} services={services} />
      <FloatingWhatsApp settings={settings} />
      <MobileActionBar settings={settings} />
    </div>
  );
}
