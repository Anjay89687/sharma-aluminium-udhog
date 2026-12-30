"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export interface UploadedImage {
  url: string;
  publicId: string;
  alt: string;
}

export function ImageUploader({
  images,
  onChange,
  folder = "products",
  multiple = true,
  label = "Images",
}: {
  images: UploadedImage[];
  onChange: (next: UploadedImage[]) => void;
  folder?: string;
  multiple?: boolean;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploaded: UploadedImage[] = [];
      for (const file of multiple ? files : [files[0]]) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", folder);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error || "Upload failed.");
          continue;
        }
        uploaded.push({
          url: data.url,
          publicId: data.publicId || "",
          alt: file.name.replace(/\.[^.]+$/, ""),
        });
      }
      if (uploaded.length > 0) {
        onChange(multiple ? [...images, ...uploaded] : [uploaded[0]]);
        toast.success(`Uploaded ${uploaded.length} image(s).`);
      }
    } catch {
      toast.error("Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function move(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onChange(copy);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-[#242424]">
          {label}
        </span>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#111111] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "Uploading..." : multiple ? "Upload Images" : "Upload Image"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            multiple={multiple}
            onChange={handleFiles}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <div
              key={`${img.url}-${idx}`}
              className="group relative rounded-sm border border-[#DADDE1] bg-[#F7F7F7] overflow-hidden"
            >
              <div className="relative aspect-[4/3]">
                <Image src={img.url} alt={img.alt || "Uploaded"} fill className="object-cover" />
              </div>
              <div className="flex items-center justify-between bg-white px-2 py-1 border-t border-[#E5E7EB]">
                <div className="flex items-center gap-1">
                  {multiple && (
                    <>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => move(idx, -1)}
                        className="p-1 text-[#52555A] hover:text-[#111111] disabled:opacity-30 cursor-pointer"
                        title="Move left"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === images.length - 1}
                        onClick={() => move(idx, 1)}
                        className="p-1 text-[#52555A] hover:text-[#111111] disabled:opacity-30 cursor-pointer"
                        title="Move right"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onChange(images.filter((_, i) => i !== idx))}
                  className="p-1 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
                  title="Remove"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-[#52555A] rounded-sm border border-dashed border-[#DADDE1] bg-[#F7F7F7] px-4 py-5 text-center">
          No images selected yet. Upload via UploadThing (JPG, PNG, WebP, max 5 MB).
        </p>
      )}
    </div>
  );
}
