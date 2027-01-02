import type { Metadata } from "next";
import { getActiveCategories, getPublishedProducts } from "@/lib/queries";
import { ProductsCatalogClient } from "@/components/public/ProductsCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore aluminium windows, doors, sliding systems, glass partitions, shower glass, UPVC windows, railings, ACP cladding, and kitchen cabinets in Janakpur, Nepal.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories] = await Promise.all([
    getPublishedProducts(9),
    getActiveCategories(),
  ]);

  return (
    <main className="bg-background">
      <section className="surface-deep text-white py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 glass-sheen pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow mb-3">
            Catalogue
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Product Catalogue</h1>
          <p className="mt-3 text-base text-mist/85 max-w-2xl">
            Custom-fabricated aluminium, glass, UPVC, and architectural solutions. Pricing is
            provided in NPR upon quotation.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsCatalogClient
            initialProducts={products}
            categories={categories}
            initialCategory={sp.category || "all"}
          />
        </div>
      </section>
    </main>
  );
}
