import type { Metadata } from "next";
import { Anek_Latin, Hanken_Grotesk, Noto_Sans_Devanagari } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n/context";
import { LocalChangeSelector } from "@/components/dev/LocalChangeSelector";
import { getPublicSettings } from "@/lib/queries";
import "./globals.css";

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const heading = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-heading",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.businessName}`,
    },
    description: settings.seoDescription,
    keywords: settings.seoKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    openGraph: {
      type: "website",
      siteName: settings.businessName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: settings.ogImageUrl ? [{ url: settings.ogImageUrl }] : [],
      locale: "en_NP",
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: settings.ogImageUrl ? [settings.ogImageUrl] : [],
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${devanagari.variable}`}>
      <body className="min-h-screen bg-background text-ink antialiased">
        <LanguageProvider>
          {children}
          <Toaster position="top-right" richColors />
          <LocalChangeSelector />
        </LanguageProvider>
      </body>
    </html>
  );
}
