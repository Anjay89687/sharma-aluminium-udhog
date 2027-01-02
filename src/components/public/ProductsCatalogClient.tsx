"use client";

import { useEffect, useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./ProductCard";
import { useLanguage } from "@/lib/i18n/context";
import type { CategoryDTO, ProductDTO } from "@/lib/queries";

export function ProductsCatalogClient({
  initialProducts,
  categories,
  initialCategory = "all",
}: {
  initialProducts: ProductDTO[];
  categories: CategoryDTO[];
  initialCategory?: string;
}) {
  const { t, locale } = useLanguage();
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          search,
          category,
          sort,
          page: String(page),
          limit: "9",
        });
        const res = await fetch(`/api/products?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        if (active) {
          setProducts(data.products || []);
          setTotalPages(Math.max(1, data.totalPages || 1));
        }
      } catch {
        // Ignore abort
      } finally {
        if (active) setLoading(false);
      }
    }

    const timer = setTimeout(load, 220);
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, category, sort, page]);

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="mb-6 sm:mb-10 flex flex-col md:flex-row gap-3 md:gap-4 rounded-lg border border-line bg-tint p-4">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={t.products.searchPlaceholder}
            className="pl-10"
          />
        </div>

        <Select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="md:w-64"
          aria-label="Filter by category"
        >
          <option value="all">{t.products.allCategories}</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.slug}>
              {locale === "ne" && cat.nameNe ? cat.nameNe : cat.name}
            </option>
          ))}
        </Select>

        <Select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="md:w-48"
          aria-label="Sort products"
        >
          <option value="newest">{t.products.sortNewest}</option>
          <option value="featured">{t.products.sortFeatured}</option>
          <option value="name-asc">{t.products.sortNameAsc}</option>
          <option value="name-desc">{t.products.sortNameDesc}</option>
        </Select>
      </div>

      {/* Category Pills */}
      {categories.length > 0 && (
        <div className="mb-8 pill-row">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
            className={`px-3.5 py-1.5 text-sm sm:text-xs font-medium rounded-full border transition-colors cursor-pointer ${
              category === "all"
                ? "bg-primary text-white border-primary"
                : "bg-white text-body border-line hover:border-primary"
            }`}
          >
            {t.products.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              type="button"
              onClick={() => {
                setCategory(cat.slug);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 text-sm sm:text-xs font-medium rounded-full border transition-colors cursor-pointer ${
                category === cat.slug
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-body border-line hover:border-primary"
              }`}
            >
              {locale === "ne" && cat.nameNe ? cat.nameNe : cat.name}
            </button>
          ))}
        </div>
      )}

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-96 rounded-lg bg-tint border border-line-soft animate-pulse" />
          ))}
        </div>
      ) : products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="h-11 sm:h-8"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
                {t.products.previous}
              </Button>
              <span className="text-xs font-medium text-body">
                {t.products.pageOf} {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-11 sm:h-8"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                {t.products.next}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-tint px-8 py-16 text-center">
          <p className="text-base font-medium text-ink">{t.products.noProducts}</p>
          <p className="mt-2 text-sm text-body max-w-lg mx-auto">
            {t.products.noProductsHint}
          </p>
        </div>
      )}
    </div>
  );
}
