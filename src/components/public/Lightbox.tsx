"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImage {
  url: string;
  title?: string;
  caption?: string;
}

export function Lightbox({
  images,
  index,
  onClose,
  onChange,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}) {
  const touchX = useRef<number | null>(null);
  const isOpen = index !== null;

  // Keep the page behind from scrolling while the viewer is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % images.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length, onClose, onChange]);

  if (index === null || !images[index]) return null;
  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null || images.length < 2) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) < 50) return;
        onChange((index + (moved < 0 ? 1 : -1) + images.length) % images.length);
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close fullscreen view"
        className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-charcoal/60 text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-charcoal/60 text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-charcoal/60 text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        className="relative w-full max-w-5xl max-h-[82vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-[68vh] sm:h-[74vh]">
          <Image
            src={current.url}
            alt={current.title || "Architectural aluminium view"}
            fill
            className="object-contain"
            sizes="100vw"
          />
        </div>
        {(current.title || current.caption) && (
          <div className="mt-4 text-center text-white">
            {current.title && <p className="text-sm font-medium">{current.title}</p>}
            {current.caption && <p className="text-xs text-mist mt-1">{current.caption}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
