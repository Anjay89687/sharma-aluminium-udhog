"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

interface CategoryRow {
  _id: string;
  name: string;
  nameNe: string;
  slug: string;
  description: string;
  order: number;
  isActive: boolean;
}

export default function AdminCategoriesPage() {
  const [items, setItems] = useState<CategoryRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [form, setForm] = useState({
    name: "",
    nameNe: "",
    description: "",
    order: 0,
    isActive: true,
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/categories?all=true");
    const data = await res.json();
    setItems(data.categories || []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/categories?all=true")
      .then((res) => res.json())
      .then((data) => {
        if (active) setItems(data.categories || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function openNew() {
    setEditing(null);
    setForm({ name: "", nameNe: "", description: "", order: items.length + 1, isActive: true });
    setModalOpen(true);
  }

  function openEdit(item: CategoryRow) {
    setEditing(item);
    setForm({
      name: item.name,
      nameNe: item.nameNe || "",
      description: item.description || "",
      order: item.order || 0,
      isActive: item.isActive,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(editing ? `/api/categories/${editing._id}` : "/api/categories", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Failed to save category.");
      return;
    }
    toast.success(editing ? "Category updated." : "Category created.");
    setModalOpen(false);
    load();
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/categories/${deleteId}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Could not delete category.");
    } else {
      toast.success("Category deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Categories</h1>
          <p className="text-sm text-[#52555A]">Organize product catalogue categories.</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Add Category
        </Button>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F7F7F7] border-b border-[#DADDE1] text-left text-[11px] uppercase tracking-wider text-[#52555A]">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Nepali</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[#52555A]">
                  No categories yet. Run `npm run seed` or add one manually.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item._id}>
                  <td className="px-4 py-3 text-[#52555A] tabular-nums">{item.order}</td>
                  <td className="px-4 py-3 font-medium text-[#111111]">{item.name}</td>
                  <td className="px-4 py-3 text-[#52555A]">{item.nameNe || "—"}</td>
                  <td className="px-4 py-3">
                    <Badge variant={item.isActive ? "success" : "outline"}>
                      {item.isActive ? "Active" : "Hidden"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button onClick={() => openEdit(item)} className="p-2 text-[#52555A] hover:text-[#111111] cursor-pointer">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => setDeleteId(item._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-sm border border-[#DADDE1] bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#111111]">
                {editing ? "Edit Category" : "New Category"}
              </h2>
              <button onClick={() => setModalOpen(false)} className="cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Category Name (EN) *</Label>
                <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Category Name (Nepali)</Label>
                <Input value={form.nameNe} onChange={(e) => setForm({ ...form, nameNe: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5">
                  <Label>Display Order</Label>
                  <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
                </div>
                <label className="inline-flex items-center gap-2 text-sm mt-5 cursor-pointer">
                  <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                  Active
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Category"
        description="Categories with assigned products cannot be deleted. Proceed?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
