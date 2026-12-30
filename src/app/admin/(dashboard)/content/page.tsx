"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/ImageUploader";

export default function AdminContentPage() {
  const [form, setForm] = useState({
    heroEyebrow: "",
    heroHeadline: "",
    heroHeadlineNe: "",
    heroSubtext: "",
    heroSubtextNe: "",
    heroImageUrl: "",
    aboutTitle: "",
    aboutTitleNe: "",
    aboutBody: "",
    aboutBodyNe: "",
    aboutImageUrl: "",
    quotationTerms: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setForm((prev) => ({ ...prev, ...d.settings }));
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Save failed.");
        return;
      }
      toast.success("Website content updated.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold text-[#111111]">Website Content</h1>
        <p className="text-sm text-[#52555A]">Edit homepage hero, about section, and quotation terms.</p>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#111111] border-b border-[#E5E7EB] pb-3">Hero Section</h2>
        <div className="space-y-1.5">
          <Label>Eyebrow Location Text</Label>
          <Input value={form.heroEyebrow} onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Headline (EN)</Label>
            <Input value={form.heroHeadline} onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Headline (Nepali)</Label>
            <Input value={form.heroHeadlineNe} onChange={(e) => setForm({ ...form, heroHeadlineNe: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Subtext (EN)</Label>
            <Textarea value={form.heroSubtext} onChange={(e) => setForm({ ...form, heroSubtext: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Subtext (Nepali)</Label>
            <Textarea value={form.heroSubtextNe} onChange={(e) => setForm({ ...form, heroSubtextNe: e.target.value })} />
          </div>
        </div>
        <ImageUploader
          images={form.heroImageUrl ? [{ url: form.heroImageUrl, publicId: "", alt: "Hero" }] : []}
          onChange={(imgs) => setForm({ ...form, heroImageUrl: imgs[0]?.url || "" })}
          folder="site"
          multiple={false}
          label="Hero Background Image"
        />
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#111111] border-b border-[#E5E7EB] pb-3">About Section</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Title (EN)</Label>
            <Input value={form.aboutTitle} onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Title (Nepali)</Label>
            <Input value={form.aboutTitleNe} onChange={(e) => setForm({ ...form, aboutTitleNe: e.target.value })} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Body (EN)</Label>
            <Textarea value={form.aboutBody} onChange={(e) => setForm({ ...form, aboutBody: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Body (Nepali)</Label>
            <Textarea value={form.aboutBodyNe} onChange={(e) => setForm({ ...form, aboutBodyNe: e.target.value })} />
          </div>
        </div>
        <ImageUploader
          images={form.aboutImageUrl ? [{ url: form.aboutImageUrl, publicId: "", alt: "About" }] : []}
          onChange={(imgs) => setForm({ ...form, aboutImageUrl: imgs[0]?.url || "" })}
          folder="site"
          multiple={false}
          label="About Image"
        />
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#111111] border-b border-[#E5E7EB] pb-3">Default Quotation Terms (PDF)</h2>
        <Textarea value={form.quotationTerms} onChange={(e) => setForm({ ...form, quotationTerms: e.target.value })} />
      </div>

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? "Saving..." : "Save Content"}
      </Button>
    </form>
  );
}
