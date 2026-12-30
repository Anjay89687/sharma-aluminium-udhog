"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { formatDate } from "@/lib/utils";

interface InquiryRow {
  _id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<InquiryRow[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/inquiries");
    if (res.ok) {
      const data = await res.json();
      setItems(data.inquiries || []);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/inquiries")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setItems(data.inquiries || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast.success("Status updated.");
      load();
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/inquiries/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Inquiry deleted.");
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111111]">Inquiries</h1>
        <p className="text-sm text-[#52555A]">Messages submitted from the Contact Us page.</p>
      </div>

      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="rounded-sm border border-dashed border-[#DADDE1] bg-white px-6 py-12 text-center text-sm text-[#52555A]">
            No contact inquiries yet.
          </div>
        ) : (
          items.map((inq) => (
            <div key={inq._id} className="rounded-sm border border-[#DADDE1] bg-white p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold text-[#111111]">{inq.subject}</h2>
                    <Badge variant={inq.status === "New" ? "default" : "outline"}>{inq.status}</Badge>
                  </div>
                  <p className="text-xs text-[#52555A] mt-0.5">
                    {inq.name} · {inq.phone} {inq.email ? `· ${inq.email}` : ""} · {formatDate(inq.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq._id, e.target.value)}
                    className="h-9 w-36 text-xs"
                  >
                    <option value="New">New</option>
                    <option value="Read">Read</option>
                    <option value="Replied">Replied</option>
                    <option value="Archived">Archived</option>
                  </Select>
                  <button
                    onClick={() => setDeleteId(inq._id)}
                    className="p-2 text-red-700 hover:bg-red-50 rounded-sm cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#242424] whitespace-pre-line">{inq.message}</p>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Inquiry" description="Delete this inquiry permanently?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
