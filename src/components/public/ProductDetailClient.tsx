"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Maximize2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { ProductCard } from "./ProductCard";
import type { ProductDTO, PublicSettings } from "@/lib/queries";

export function ProductDetailClient({
  product,
  related,
  settings,
}: {
  product: ProductDTO;
  related: ProductDTO[];
  settings: PublicSettings;
}) {
  const { t, locale } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const title = locale === "ne" && product.nameNe ? product.nameNe : product.name;
  const description =
    locale === "ne" && product.descriptionNe ? product.descriptionNe : product.description;
  const catObj = typeof product.category === "object" ? product.category : null;
  const categoryName = catObj
    ? locale === "ne" && catObj.nameNe
      ? catObj.nameNe
      : catObj.name
    : "";

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [{ url: "/images/service-windows.jpg", publicId: "", alt: title }];

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I am interested in "${product.name}". Please provide details and quotation.`
  );

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="mb-8 text-xs text-[#52555A] flex items-center gap-2">
        <Link href="/" className="hover:text-[#111111]">
          {t.nav.home}
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#111111]">
          {t.nav.products}
        </Link>
        <span>/</span>
        <span className="text-[#111111] font-medium">{title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DADDE1] bg-[#F7F7F7] cursor-zoom-in"
            onClick={() => setLightboxIdx(selectedIdx)}
          >
            <Image
              src={images[selectedIdx]?.url || images[0].url}
              alt={images[selectedIdx]?.alt || title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="h-4 w-4" />
            </span>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={`${img.url}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative aspect-square overflow-hidden rounded-sm border cursor-pointer ${
                    idx === selectedIdx ? "border-[#111111] ring-1 ring-[#111111]" : "border-[#DADDE1]"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || title}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-6 flex flex-col">
          {categoryName && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A7A9AC] mb-2">
              {categoryName}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
            {title}
          </h1>

          <div className="mt-4 inline-flex items-center self-start rounded-sm bg-[#F7F7F7] border border-[#DADDE1] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111]">
            {t.products.requestPrice} · Custom Size (NPR)
          </div>

          {description && (
            <p className="mt-6 text-base text-[#52555A] leading-relaxed whitespace-pre-line">
              {description}
            </p>
          )}

          {/* Colors / Materials / Dimensions */}
          <div className="mt-8 space-y-5 border-t border-[#E5E7EB] pt-6">
            {product.materials?.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                  {t.products.materials}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-sm border border-[#DADDE1] bg-[#F7F7F7] px-3 py-1 text-xs text-[#242424]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                  {t.products.availableColors}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <span
                      key={c}
                      className="rounded-sm border border-[#DADDE1] bg-white px-3 py-1 text-xs text-[#242424]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.dimensions && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111111] mb-1">
                  {t.products.dimensions}
                </h2>
                <p className="text-sm text-[#52555A]">{product.dimensions}</p>
              </div>
            )}
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/quote?product=${encodeURIComponent(product.name)}&productId=${product._id}&category=${encodeURIComponent(catObj?.name || "")}`}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#111111] px-6 text-sm font-semibold text-white hover:bg-[#242424] transition-colors"
            >
              {t.products.requestQuote}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-[#111111] px-6 text-sm font-semibold text-[#111111] hover:bg-[#F7F7F7] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {t.products.whatsappInquiry}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Specifications Table */}
      {product.specifications?.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5E7EB]">
          <h2 className="text-xl font-semibold text-[#111111] mb-6">
            {t.products.specifications}
          </h2>
          <div className="overflow-hidden rounded-sm border border-[#DADDE1]">
            <table className="w-full text-sm">
              <tbody>
                {product.specifications.map((spec, i) => (
                  <tr key={`${spec.label}-${i}`} className={i % 2 === 0 ? "bg-[#F7F7F7]" : "bg-white"}>
                    <th className="w-1/3 px-5 py-3.5 text-left font-medium text-[#111111] border-b border-[#E5E7EB]">
                      {spec.label}
                    </th>
                    <td className="px-5 py-3.5 text-[#52555A] border-b border-[#E5E7EB]">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5E7EB]">
          <h2 className="text-xl font-semibold text-[#111111] mb-6">
            {t.products.relatedProducts}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

      <Lightbox
        images={images.map((img) => ({ url: img.url, title: img.alt || title }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </div>
  );
}
