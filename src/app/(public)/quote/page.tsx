import type { Metadata } from "next";
import {
  getActiveCategories,
  getPublicSettings,
  getPublishedProducts,
} from "@/lib/queries";
import { QuoteForm } from "@/components/public/QuoteForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description:
    "Request a custom NPR quotation for aluminium windows, doors, glass partitions, cladding, and fabrication work in Janakpur, Nepal.",
  alternates: { canonical: "/quote" },
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; product?: string; productId?: string }>;
}) {
  const sp = await searchParams;
  const [categories, products, settings] = await Promise.all([
    getActiveCategories(),
    getPublishedProducts(100),
    getPublicSettings(),
  ]);

  return (
    <main className="bg-[#F7F7F7]">
      <section className="bg-[#111111] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 arch-grid pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A7A9AC] mb-3">
            Quotation · NPR
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">Request a Quotation</h1>
          <p className="mt-3 text-base text-[#E5E7EB]/85 max-w-2xl">
            Share approximate measurements, location, and optional reference photos. We will
            prepare a clear quotation in Nepalese Rupees (NPR).
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <QuoteForm
            categories={categories}
            products={products}
            settings={settings}
            initialCategory={sp.category || ""}
            initialProduct={sp.product || ""}
            initialProductId={sp.productId || ""}
          />
        </div>
      </section>
    </main>
  );
}
