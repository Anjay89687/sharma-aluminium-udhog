import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getPublicSettings,
  getRelatedProducts,
} from "@/lib/queries";
import { ProductDetailClient } from "@/components/public/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      images: product.images?.[0]?.url ? [{ url: product.images[0].url }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getPublicSettings(),
  ]);
  if (!product) notFound();

  const categoryId =
    typeof product.category === "object" ? product.category._id : product.category;
  const related = categoryId
    ? await getRelatedProducts(categoryId, product._id, 4)
    : [];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription || product.description,
    image: product.images?.map((i) => i.url) || [],
    brand: { "@type": "Brand", name: settings.businessName },
  };

  return (
    <main className="bg-background py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductDetailClient product={product} related={related} settings={settings} />
      </div>
    </main>
  );
}
