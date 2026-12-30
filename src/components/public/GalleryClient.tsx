"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { Lightbox } from "./Lightbox";
import type { GalleryItemDTO } from "@/lib/queries";

export function GalleryClient({ items }: { items: GalleryItemDTO[] }) {
  const { t, locale } = useLanguage();
  const [selected, setSelected] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = Array.from(new Set(items.map((i) => i.category))).sort();
  const filtered =
    selected === "all" ? items : items.filter((item) => item.category === selected);

  return (
    <div>
      {categories.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelected("all")}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-sm border cursor-pointer ${
              selected === "all"
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-white text-[#52555A] border-[#DADDE1] hover:border-[#111111]"
            }`}
          >
            {t.gallery.all}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-sm border cursor-pointer ${
                selected === cat
                  ? "bg-[#111111] text-white border-[#111111]"
                  : "bg-white text-[#52555A] border-[#DADDE1] hover:border-[#111111]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => {
            const title = locale === "ne" && item.titleNe ? item.titleNe : item.title;
            return (
              <button
                key={item._id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#DADDE1] bg-[#111111] text-left cursor-zoom-in"
              >
                <Image
                  src={item.imageUrl}
                  alt={title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-[#E5E7EB]">
                    {item.category}
                  </span>
                  <p className="text-sm font-medium mt-0.5">{title}</p>
                </div>
                <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="rounded-sm border border-dashed border-[#DADDE1] bg-[#F7F7F7] px-8 py-16 text-center">
          <p className="text-sm text-[#52555A]">{t.gallery.noImages}</p>
        </div>
      )}

      <Lightbox
        images={filtered.map((i) => ({
          url: i.imageUrl,
          title: locale === "ne" && i.titleNe ? i.titleNe : i.title,
          caption: i.caption,
        }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </div>
  );
}
