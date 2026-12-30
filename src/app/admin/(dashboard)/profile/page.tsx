"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminProfilePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d.admin) {
          setForm((prev) => ({ ...prev, name: d.admin.name, email: d.admin.email }));
        }
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Update failed.");
        return;
      }
      setForm((prev) => ({ ...prev, currentPassword: "", newPassword: "" }));
      toast.success("Profile updated.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-semibold text-[#111111]">Admin Profile</h1>
        <p className="text-sm text-[#52555A]">Update your account details or change password.</p>
      </div>

      <div className="rounded-sm border border-[#DADDE1] bg-white p-6 space-y-5">
        <div className="space-y-1.5">
          <Label>Name</Label>
          <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="border-t border-[#E5E7EB] pt-4 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#52555A]">
            Change Password (optional)
          </p>
          <div className="space-y-1.5">
            <Label>Current Password</Label>
            <Input
              type="password"
              value={form.currentPassword}
              onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>New Password (min 8 characters)</Label>
            <Input
              type="password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            />
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" disabled={saving}>
        {saving ? "Saving..." : "Update Profile"}
      </Button>
    </form>
  );
}
