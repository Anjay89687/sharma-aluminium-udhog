"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { ProductDTO } from "@/lib/queries";

export function ProductCard({ product }: { product: ProductDTO }) {
  const { t, locale } = useLanguage();
  const title = locale === "ne" && product.nameNe ? product.nameNe : product.name;
  const desc =
    locale === "ne" && product.shortDescriptionNe
      ? product.shortDescriptionNe
      : product.shortDescription;
  const catObj = typeof product.category === "object" ? product.category : null;
  const categoryName = catObj
    ? locale === "ne" && catObj.nameNe
      ? catObj.nameNe
      : catObj.name
    : "";
  const imageUrl = product.images?.[0]?.url || "/images/service-windows.jpg";

  return (
    <article className="group flex flex-col rounded-sm border border-[#DADDE1] bg-white overflow-hidden transition-all duration-300 hover:border-[#111111] hover:shadow-[0_12px_32px_rgba(17,17,17,0.06)]">
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F7]">
        <Image
          src={imageUrl}
          alt={product.images?.[0]?.alt || title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 rounded-sm bg-[#111111] px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white">
            Featured
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {categoryName && (
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7A9AC] mb-2">
            {categoryName}
          </span>
        )}
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-semibold text-[#111111] group-hover:text-[#242424] transition-colors line-clamp-1">
            {title}
          </h3>
        </Link>
        {desc && (
          <p className="mt-2 text-sm text-[#52555A] leading-relaxed line-clamp-2 flex-1">
            {desc}
          </p>
        )}

        <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
            {t.products.requestPrice}
          </span>
          <div className="flex items-center gap-3">
            <Link
              href={`/quote?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(catObj?.name || "")}`}
              className="text-xs font-medium text-[#52555A] hover:text-[#111111] transition-colors"
            >
              {t.products.requestQuote}
            </Link>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline underline-offset-4"
            >
              {t.products.viewDetails}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
