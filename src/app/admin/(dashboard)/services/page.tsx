"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

interface ServiceRow {
  _id: string;
  name: string;
  nameNe: string;
  shortDescription: string;
  description: string;
  image: string;
  features: string[];
  order: number;
  published: boolean;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [form, setForm] = useState({
    name: "",
    nameNe: "",
    shortDescription: "",
    description: "",
    image: "",
    featuresText: "",
    order: 0,
    published: true,
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/services?all=true");
    const data = await res.json();
    setServices(data.services || []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/services?all=true")
      .then((res) => res.json())
      .then((data) => {
        if (active) setServices(data.services || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function openNew() {
    setEditing(null);
    setForm({ name: "", nameNe: "", shortDescription: "", description: "", image: "", featuresText: "", order: services.length + 1, published: true });
    setModalOpen(true);
  }

  function openEdit(s: ServiceRow) {
    setEditing(s);
    setForm({
      name: s.name,
      nameNe: s.nameNe || "",
      shortDescription: s.shortDescription || "",
      description: s.description || "",
      image: s.image || "",
      featuresText: (s.features || []).join("\n"),
      order: s.order || 0,
      published: s.published,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      name: form.name,
      nameNe: form.nameNe,
      shortDescription: form.shortDescription,
      description: form.description,
      image: form.image,
      features: form.featuresText.split("\n").map((f) => f.trim()).filter(Boolean),
      order: Number(form.order) || 0,
      published: form.published,
    };
    const res = await fetch(editing ? `/api/services/${editing._id}` : "/api/services", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Save failed.");
      return;
    }
    toast.success("Service saved.");
    setModalOpen(false);
    load();
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/services/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Service deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Services</h1>
          <p className="text-sm text-[#52555A]">Manage fabrication and installation services.</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F7F7F7] border-b border-[#DADDE1] text-left text-[11px] uppercase tracking-wider text-[#52555A]">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {services.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-[#52555A]">No services in database yet.</td>
              </tr>
            ) : (
              services.map((s) => (
                <tr key={s._id}>
                  <td className="px-4 py-3 tabular-nums text-[#52555A]">{s.order}</td>
                  <td className="px-4 py-3 font-medium text-[#111111]">{s.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant={s.published ? "success" : "outline"}>
                      {s.published ? "Published" : "Draft"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button onClick={() => openEdit(s)} className="p-2 text-[#52555A] hover:text-[#111111] cursor-pointer"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => setDeleteId(s._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm border border-[#DADDE1] bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#111111]">{editing ? "Edit Service" : "New Service"}</h2>
              <button onClick={() => setModalOpen(false)} className="cursor-pointer"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Service Name (EN) *</Label>
                  <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Service Name (Nepali)</Label>
                  <Input value={form.nameNe} onChange={(e) => setForm({ ...form, nameNe: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Short Description</Label>
                <Input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Full Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Features (one per line)</Label>
                <Textarea value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} />
              </div>
              <ImageUploader
                images={form.image ? [{ url: form.image, publicId: "", alt: form.name }] : []}
                onChange={(imgs) => setForm({ ...form, image: imgs[0]?.url || "" })}
                folder="services"
                multiple={false}
                label="Service Image"
              />
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5">
                  <Label>Display Order</Label>
                  <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
                </div>
                <label className="inline-flex items-center gap-2 text-sm mt-5 cursor-pointer">
                  <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
                  Published
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save Service</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Service" description="Remove this service permanently?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
