"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Search, Star, Eye, EyeOff, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ImageUploader, type UploadedImage } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

interface CategoryRow {
  _id: string;
  name: string;
}

interface ProductRow {
  _id: string;
  name: string;
  nameNe: string;
  slug: string;
  category: { _id: string; name: string } | string;
  shortDescription: string;
  shortDescriptionNe: string;
  description: string;
  descriptionNe: string;
  images: UploadedImage[];
  specifications: Array<{ label: string; value: string }>;
  colors: string[];
  materials: string[];
  dimensions: string;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

const EMPTY_FORM = {
  name: "",
  nameNe: "",
  category: "",
  shortDescription: "",
  shortDescriptionNe: "",
  description: "",
  descriptionNe: "",
  images: [] as UploadedImage[],
  specificationsText: "",
  colorsText: "",
  materialsText: "",
  dimensions: "",
  featured: false,
  published: true,
  seoTitle: "",
  seoDescription: "",
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function loadAll() {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        fetch(`/api/products?all=true&limit=50&search=${encodeURIComponent(search)}`),
        fetch("/api/categories?all=true"),
      ]);
      const pJson = await pRes.json();
      const cJson = await cRes.json();
      setProducts(pJson.products || []);
      setCategories(cJson.categories || []);
    } catch {
      toast.error("Failed to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = setTimeout(loadAll, 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?._id || "" });
    setModalOpen(true);
  }

  function openEdit(p: ProductRow) {
    setEditingId(p._id);
    setForm({
      name: p.name,
      nameNe: p.nameNe || "",
      category: typeof p.category === "object" ? p.category._id : p.category,
      shortDescription: p.shortDescription || "",
      shortDescriptionNe: p.shortDescriptionNe || "",
      description: p.description || "",
      descriptionNe: p.descriptionNe || "",
      images: p.images || [],
      specificationsText: (p.specifications || [])
        .map((s) => `${s.label}: ${s.value}`)
        .join("\n"),
      colorsText: (p.colors || []).join(", "),
      materialsText: (p.materials || []).join(", "),
      dimensions: p.dimensions || "",
      featured: Boolean(p.featured),
      published: Boolean(p.published),
      seoTitle: p.seoTitle || "",
      seoDescription: p.seoDescription || "",
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.category) {
      toast.error("Please create/select a category first.");
      return;
    }
    setSaving(true);
    try {
      const specifications = form.specificationsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, ...rest] = line.split(":");
          return { label: label.trim(), value: rest.join(":").trim() || "—" };
        });

      const payload = {
        name: form.name,
        nameNe: form.nameNe,
        category: form.category,
        shortDescription: form.shortDescription,
        shortDescriptionNe: form.shortDescriptionNe,
        description: form.description,
        descriptionNe: form.descriptionNe,
        images: form.images,
        specifications,
        colors: form.colorsText.split(",").map((c) => c.trim()).filter(Boolean),
        materials: form.materialsText.split(",").map((m) => m.trim()).filter(Boolean),
        dimensions: form.dimensions,
        featured: form.featured,
        published: form.published,
        seoTitle: form.seoTitle,
        seoDescription: form.seoDescription,
      };

      const res = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save product.");
        return;
      }
      toast.success(editingId ? "Product updated." : "Product created.");
      setModalOpen(false);
      loadAll();
    } catch {
      toast.error("Network error saving product.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleField(p: ProductRow, field: "published" | "featured") {
    const res = await fetch(`/api/products/${p._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    if (res.ok) {
      toast.success("Product updated.");
      loadAll();
    } else {
      toast.error("Update failed.");
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/products/${deleteId}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      toast.success("Product deleted.");
      loadAll();
    } else {
      toast.error(data.error || "Delete failed.");
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Products</h1>
          <p className="text-sm text-[#52555A]">
            Manage aluminium & glass products. Prices stay hidden (&quot;Request Price&quot;).
          </p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="pl-10"
        />
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F7F7F7] border-b border-[#DADDE1] text-left text-[11px] uppercase tracking-wider text-[#52555A]">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[#52555A]">
                  Loading products...
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[#52555A]">
                  No products yet. Click &quot;Add Product&quot; to create one.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id} className="hover:bg-[#FAFAFA]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-14 rounded-sm overflow-hidden border border-[#E5E7EB] bg-[#F7F7F7] shrink-0">
                        <Image
                          src={p.images?.[0]?.url || "/images/service-windows.jpg"}
                          alt={p.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-[#111111]">{p.name}</p>
                        <p className="text-xs text-[#A7A9AC]">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#52555A]">
                    {typeof p.category === "object" ? p.category?.name : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleField(p, "published")}
                      className="cursor-pointer"
                    >
                      <Badge variant={p.published ? "success" : "outline"}>
                        {p.published ? "Published" : "Draft"}
                      </Badge>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleField(p, "featured")}
                      className={`p-1.5 rounded-sm cursor-pointer ${
                        p.featured ? "text-amber-600" : "text-[#A7A9AC]"
                      }`}
                      title="Toggle featured"
                    >
                      <Star className={`h-4 w-4 ${p.featured ? "fill-amber-500" : ""}`} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => toggleField(p, "published")}
                        className="p-2 text-[#52555A] hover:text-[#111111] cursor-pointer"
                        title="Toggle publish"
                      >
                        {p.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-2 text-[#52555A] hover:text-[#111111] cursor-pointer"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(p._id)}
                        className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm border border-[#DADDE1] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#111111]">
                {editingId ? "Edit Product" : "New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#52555A] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Product Name (EN) *</Label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Product Name (Nepali)</Label>
                  <Input
                    value={form.nameNe}
                    onChange={(e) => setForm({ ...form, nameNe: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Category *</Label>
                  <Select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Dimensions</Label>
                  <Input
                    value={form.dimensions}
                    onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                    placeholder="Custom fabricated to site measurement"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Short Description</Label>
                <Input
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Full Description</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <ImageUploader
                images={form.images}
                onChange={(imgs) => setForm({ ...form, images: imgs })}
                folder="products"
                multiple
                label="Product Images"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Available Colours (comma-separated)</Label>
                  <Input
                    value={form.colorsText}
                    onChange={(e) => setForm({ ...form, colorsText: e.target.value })}
                    placeholder="Silver, Matte Black, Champagne"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Materials (comma-separated)</Label>
                  <Input
                    value={form.materialsText}
                    onChange={(e) => setForm({ ...form, materialsText: e.target.value })}
                    placeholder="Powder-coated Aluminium, Tempered Glass"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Specifications (one per line as &quot;Label: Value&quot;)</Label>
                <Textarea
                  value={form.specificationsText}
                  onChange={(e) => setForm({ ...form, specificationsText: e.target.value })}
                  placeholder={"Profile Thickness: 1.5 mm\nGlass Option: 5mm - 12mm Tempered"}
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Update Product" : "Create Product"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Product"
        description="Are you sure you want to permanently delete this product and its uploaded images?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
