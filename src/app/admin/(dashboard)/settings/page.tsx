"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { getBusinessContacts } from "@/lib/contacts";
import type { LeaderProfile } from "@/lib/leaders";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    businessName: "Sharma Aluminium Udhyog",
    tagline: "",
    logoUrl: "",
    logoPublicId: "",
    address: "",
    city: "Janakpur, Madhesh Province, Nepal",
    phone: "",
    whatsappNumber: "",
    email: "",
    googleMapsUrl: "",
    googleMapsEmbedUrl: "",
    businessHours: "",
    facebookUrl: "",
    instagramUrl: "",
    tiktokUrl: "",
    youtubeUrl: "",
    websiteDescription: "",
    footerContent: "",
  });
  const [leaders, setLeaders] = useState<LeaderProfile[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (!d.settings) return;
        setForm((prev) => ({ ...prev, ...d.settings }));
        setLeaders(d.settings.leaders ?? []);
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
        toast.error(data.error || "Failed to save settings.");
        return;
      }
      toast.success("Business settings saved and updated across the website.");
    } finally {
      setSaving(false);
    }
  }

  const teamContacts = getBusinessContacts("", leaders);
  const teamPhones = teamContacts.map((contact) => contact.phone).join(", ");
  const whatsappContact = teamContacts.find((contact) => contact.whatsapp);

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Business Settings</h1>
        <p className="text-sm text-body">
          All contact details, WhatsApp number, logo, and social links update dynamically across the site.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-white p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Business Name *</Label>
            <Input required value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>City / Region</Label>
            <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Street Address</Label>
            <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Phone Numbers</Label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={teamPhones || "+977 ..."} />
            <p className="text-xs text-body">
              {teamPhones && "Blank: the numbers above are used, from team profiles marked as business contacts. "}
              To use other numbers, separate them with commas.
            </p>
          </div>
          <div className="space-y-1.5">
            <Label>WhatsApp Number (with country code)</Label>
            <Input value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} placeholder={whatsappContact?.whatsapp || "97798XXXXXXXX"} />
            {whatsappContact && (
              <p className="text-xs text-body">
                Blank: the site’s WhatsApp buttons go to {whatsappContact.name}.
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>

        <ImageUploader
          images={form.logoUrl ? [{ url: form.logoUrl, publicId: form.logoPublicId, alt: form.businessName }] : []}
          onChange={(imgs) => setForm({ ...form, logoUrl: imgs[0]?.url || "", logoPublicId: imgs[0]?.publicId || "" })}
          folder="branding"
          multiple={false}
          label="Business Logo"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Business Hours</Label>
            <Textarea value={form.businessHours} onChange={(e) => setForm({ ...form, businessHours: e.target.value })} placeholder="Sun–Fri: 9:00 AM – 6:00 PM" />
          </div>
          <div className="space-y-1.5">
            <Label>Footer Description</Label>
            <Textarea value={form.footerContent} onChange={(e) => setForm({ ...form, footerContent: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Google Maps Link URL</Label>
            <Input value={form.googleMapsUrl} onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Google Maps Embed (link or iframe code)</Label>
            <Input value={form.googleMapsEmbedUrl} onChange={(e) => setForm({ ...form, googleMapsEmbedUrl: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-6 space-y-4">
        <h2 className="text-base font-semibold text-ink">Social Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Facebook URL</Label>
            <Input value={form.facebookUrl} onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Instagram URL</Label>
            <Input value={form.instagramUrl} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>TikTok URL</Label>
            <Input value={form.tiktokUrl} onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>YouTube URL</Label>
            <Input value={form.youtubeUrl} onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })} />
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? "Saving..." : "Save Settings"}
      </Button>
    </form>
  );
}
