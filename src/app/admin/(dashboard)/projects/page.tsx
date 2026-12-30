"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Star, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ImageUploader, type UploadedImage } from "@/components/admin/ImageUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { PROJECT_CATEGORIES } from "@/lib/validators";
import { formatDate } from "@/lib/utils";

interface ProjectRow {
  _id: string;
  title: string;
  titleNe: string;
  slug: string;
  category: string;
  description: string;
  location: string;
  completionDate?: string;
  coverImage: string;
  coverImagePublicId: string;
  galleryImages: UploadedImage[];
  featured: boolean;
  published: boolean;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProjectRow | null>(null);
  const [form, setForm] = useState({
    title: "",
    titleNe: "",
    category: "Residential",
    location: "",
    completionDate: "",
    description: "",
    coverImage: "",
    coverImagePublicId: "",
    galleryImages: [] as UploadedImage[],
    featured: false,
    published: true,
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/projects?all=true");
    const data = await res.json();
    setProjects(data.projects || []);
  }

  useEffect(() => {
    let active = true;
    fetch("/api/projects?all=true")
      .then((res) => res.json())
      .then((data) => {
        if (active) setProjects(data.projects || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function openNew() {
    setEditing(null);
    setForm({
      title: "",
      titleNe: "",
      category: "Residential",
      location: "",
      completionDate: "",
      description: "",
      coverImage: "",
      coverImagePublicId: "",
      galleryImages: [],
      featured: false,
      published: true,
    });
    setModalOpen(true);
  }

  function openEdit(p: ProjectRow) {
    setEditing(p);
    setForm({
      title: p.title,
      titleNe: p.titleNe || "",
      category: p.category,
      location: p.location || "",
      completionDate: p.completionDate ? p.completionDate.slice(0, 10) : "",
      description: p.description || "",
      coverImage: p.coverImage || "",
      coverImagePublicId: p.coverImagePublicId || "",
      galleryImages: p.galleryImages || [],
      featured: Boolean(p.featured),
      published: Boolean(p.published),
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(editing ? `/api/projects/${editing._id}` : "/api/projects", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Failed to save project.");
      return;
    }
    toast.success("Project saved.");
    setModalOpen(false);
    load();
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/projects/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Project deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Projects</h1>
          <p className="text-sm text-[#52555A]">Manage completed architectural project portfolio.</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F7F7F7] border-b border-[#DADDE1] text-left text-[11px] uppercase tracking-wider text-[#52555A]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Completed</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#52555A]">No projects yet.</td>
              </tr>
            ) : (
              projects.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 font-medium text-[#111111] flex items-center gap-2">
                    {p.featured && <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />}
                    {p.title}
                  </td>
                  <td className="px-4 py-3 text-[#52555A]">{p.category}</td>
                  <td className="px-4 py-3 text-[#52555A]">{p.location || "—"}</td>
                  <td className="px-4 py-3 text-[#52555A]">{formatDate(p.completionDate)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={p.published ? "success" : "outline"}>
                      {p.published ? "Published" : "Draft"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button onClick={() => openEdit(p)} className="p-2 text-[#52555A] hover:text-[#111111] cursor-pointer"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => setDeleteId(p._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm border border-[#DADDE1] bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#111111]">{editing ? "Edit Project" : "New Project"}</h2>
              <button onClick={() => setModalOpen(false)} className="cursor-pointer"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Project Title (EN) *</Label>
                  <Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Project Title (Nepali)</Label>
                  <Input value={form.titleNe} onChange={(e) => setForm({ ...form, titleNe: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Category *</Label>
                  <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Location</Label>
                  <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Completion Date</Label>
                  <Input type="date" value={form.completionDate} onChange={(e) => setForm({ ...form, completionDate: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <ImageUploader
                images={form.coverImage ? [{ url: form.coverImage, publicId: form.coverImagePublicId, alt: form.title }] : []}
                onChange={(imgs) => setForm({ ...form, coverImage: imgs[0]?.url || "", coverImagePublicId: imgs[0]?.publicId || "" })}
                folder="projects"
                multiple={false}
                label="Cover Image"
              />
              <ImageUploader
                images={form.galleryImages}
                onChange={(imgs) => setForm({ ...form, galleryImages: imgs })}
                folder="projects"
                multiple
                label="Project Gallery Images"
              />
              <div className="flex items-center gap-6">
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Published
                </label>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured on Homepage
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save Project</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Project" description="Delete this project and its uploaded images permanently?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
