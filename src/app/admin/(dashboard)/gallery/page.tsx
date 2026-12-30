"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

interface GalleryRow {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  published: boolean;
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", category: "Aluminium Windows", caption: "", imageUrl: "", publicId: "" });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/gallery?all=true");
    const data = await res.json();
    setItems(data.items || []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/gallery?all=true")
      .then((res) => res.json())
      .then((data) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.imageUrl) {
      toast.error("Please upload an image first.");
      return;
    }
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, published: true }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Failed to add gallery image.");
      return;
    }
    toast.success("Image added to gallery.");
    setForm({ title: "", category: "Aluminium Windows", caption: "", imageUrl: "", publicId: "" });
    setModalOpen(false);
    load();
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/gallery/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Gallery image deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Gallery</h1>
          <p className="text-sm text-[#52555A]">Manage public showcase images.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Image
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-sm border border-dashed border-[#DADDE1] bg-white px-6 py-12 text-center text-sm text-[#52555A]">
          No gallery images uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item._id} className="rounded-sm border border-[#DADDE1] bg-white overflow-hidden">
              <div className="relative aspect-[4/3] bg-[#F7F7F7]">
                <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#111111]">{item.title}</p>
                  <p className="text-xs text-[#A7A9AC]">{item.category}</p>
                </div>
                <button onClick={() => setDeleteId(item._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-sm border border-[#DADDE1] bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#111111]">Add Gallery Image</h2>
              <button onClick={() => setModalOpen(false)} className="cursor-pointer"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Title *</Label>
                <Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Category *</Label>
                <Input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Caption</Label>
                <Input value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
              </div>
              <ImageUploader
                images={form.imageUrl ? [{ url: form.imageUrl, publicId: form.publicId, alt: form.title }] : []}
                onChange={(imgs) => setForm({ ...form, imageUrl: imgs[0]?.url || "", publicId: imgs[0]?.publicId || "" })}
                folder="gallery"
                multiple={false}
                label="Image"
              />
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">Add to Gallery</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Image" description="Remove this image from the gallery?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
