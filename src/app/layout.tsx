import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n/context";
import { LocalChangeSelector } from "@/components/dev/LocalChangeSelector";
import { getPublicSettings } from "@/lib/queries";
import "./globals.css";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const heading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#35483C",
};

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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${heading.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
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
