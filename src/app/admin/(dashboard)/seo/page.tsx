"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/ImageUploader";

export default function AdminSeoPage() {
  const [form, setForm] = useState({
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",
    ogImageUrl: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setForm({
            seoTitle: d.settings.seoTitle || "",
            seoDescription: d.settings.seoDescription || "",
            seoKeywords: d.settings.seoKeywords || "",
            ogImageUrl: d.settings.ogImageUrl || "",
          });
        }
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
        toast.error(data.error || "Failed to save SEO settings.");
        return;
      }
      toast.success("SEO metadata updated.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold text-[#111111]">SEO Settings</h1>
        <p className="text-sm text-[#52555A]">Configure site-wide metadata, local keywords, and social sharing preview.</p>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white p-6 space-y-5">
        <div className="space-y-1.5">
          <Label>Meta Title</Label>
          <Input value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label>Meta Description</Label>
          <Textarea value={form.seoDescription} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label>Keywords (comma-separated)</Label>
          <Textarea value={form.seoKeywords} onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })} />
        </div>
        <ImageUploader
          images={form.ogImageUrl ? [{ url: form.ogImageUrl, publicId: "", alt: "OpenGraph preview" }] : []}
          onChange={(imgs) => setForm({ ...form, ogImageUrl: imgs[0]?.url || "" })}
          folder="seo"
          multiple={false}
          label="Open Graph Share Image"
        />
      </div>

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? "Saving..." : "Save SEO Settings"}
      </Button>
    </form>
  );
}
