"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

interface TestimonialRow {
  _id: string;
  customerName: string;
  roleOrLocation: string;
  quote: string;
  projectType: string;
  approved: boolean;
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ customerName: "", roleOrLocation: "", projectType: "", quote: "", approved: false });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/testimonials?all=true");
    if (res.ok) {
      const data = await res.json();
      setItems(data.testimonials || []);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/testimonials?all=true")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setItems(data.testimonials || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Save failed.");
      return;
    }
    toast.success("Testimonial added.");
    setForm({ customerName: "", roleOrLocation: "", projectType: "", quote: "", approved: false });
    setModalOpen(false);
    load();
  }

  async function toggleApproval(t: TestimonialRow) {
    const res = await fetch(`/api/testimonials/${t._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: !t.approved }),
    });
    if (res.ok) {
      toast.success(t.approved ? "Hidden from website." : "Approved for homepage.");
      load();
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/testimonials/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#111111]">Testimonials</h1>
          <p className="text-sm text-[#52555A]">Only approved genuine customer testimonials appear on the homepage.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Add Testimonial
        </Button>
      </div>

      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-sm border border-dashed border-[#DADDE1] bg-white px-6 py-12 text-center text-sm text-[#52555A]">
            No testimonials added yet.
          </div>
        ) : (
          items.map((item) => (
            <div key={item._id} className="rounded-sm border border-[#DADDE1] bg-white p-5 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[#111111]">{item.customerName}</p>
                  <Badge variant={item.approved ? "success" : "warning"}>
                    {item.approved ? "Approved" : "Pending"}
                  </Badge>
                </div>
                <p className="text-xs text-[#A7A9AC]">
                  {[item.projectType, item.roleOrLocation].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-2 text-sm text-[#242424]">“{item.quote}”</p>
              </div>
              <div className="flex items-start gap-2 shrink-0">
                <Button variant="outline" size="sm" onClick={() => toggleApproval(item)}>
                  <Check className="h-3.5 w-3.5" />
                  {item.approved ? "Hide" : "Approve"}
                </Button>
                <button onClick={() => setDeleteId(item._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-sm border border-[#DADDE1] bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#111111]">Add Genuine Testimonial</h2>
              <button onClick={() => setModalOpen(false)} className="cursor-pointer"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Customer Name *</Label>
                <Input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Location / Role</Label>
                  <Input value={form.roleOrLocation} onChange={(e) => setForm({ ...form, roleOrLocation: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Project Type</Label>
                  <Input value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Feedback Quote *</Label>
                <Textarea required minLength={10} value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} />
              </div>
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={form.approved} onChange={(e) => setForm({ ...form, approved: e.target.checked })} />
                Approve & publish immediately
              </label>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button type="submit">Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Testimonial" description="Delete this testimonial permanently?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
