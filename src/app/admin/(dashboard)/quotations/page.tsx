"use client";

import { useEffect, useState } from "react";
import { Search, Download, Printer, Trash2, X, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { QUOTATION_STATUSES } from "@/lib/validators";
import { getBusinessContacts } from "@/lib/contacts";
import { generateQuotationPdf } from "@/lib/quotation-pdf";
import { formatDate, formatNPR } from "@/lib/utils";

interface QuotationRow {
  _id: string;
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  serviceCategory: string;
  productName: string;
  width?: number;
  height?: number;
  quantity: number;
  unit: string;
  description: string;
  referenceImageUrl: string;
  preferredContact: string;
  status: string;
  internalNotes: string;
  estimatedUnitPrice: number;
  estimatedTotal: number;
  lineItems: Array<{ description: string; dimensions: string; quantity: number; unitPrice: number }>;
  terms: string;
  history: Array<{ status: string; note: string; updatedBy: string; updatedAt: string }>;
  createdAt: string;
}

export default function AdminQuotationsPage() {
  const [quotations, setQuotations] = useState<QuotationRow[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [active, setActive] = useState<QuotationRow | null>(null);
  const [business, setBusiness] = useState({ businessName: "Sharma Aluminium Udhyog", address: "", city: "Janakpur, Nepal", phone: "", email: "", whatsappNumber: "" });
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    const [qRes, sRes] = await Promise.all([
      fetch(`/api/quotations?search=${encodeURIComponent(search)}&status=${encodeURIComponent(statusFilter)}`),
      fetch("/api/settings"),
    ]);
    if (qRes.ok) {
      const qData = await qRes.json();
      setQuotations(qData.quotations || []);
    }
    if (sRes.ok) {
      const sData = await sRes.json();
      if (sData.settings) {
        const contacts = getBusinessContacts(sData.settings.phone ?? "", sData.settings.leaders ?? []);
        setBusiness({ ...sData.settings, phone: contacts.map((contact) => contact.phone).join(", ") });
      }
    }
  }

  useEffect(() => {
    const t = setTimeout(load, 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, statusFilter]);

  async function saveActive() {
    if (!active) return;
    setSaving(true);
    try {
      const computedTotal = active.lineItems.reduce(
        (acc, li) => acc + li.quantity * li.unitPrice,
        0
      );
      const res = await fetch(`/api/quotations/${active._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: active.status,
          internalNotes: active.internalNotes,
          lineItems: active.lineItems,
          estimatedTotal: computedTotal,
          terms: active.terms,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Update failed.");
        return;
      }
      setActive(data.quotation);
      toast.success("Quotation updated.");
      load();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    const res = await fetch(`/api/quotations/${deleteId}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Quotation deleted.");
      if (active?._id === deleteId) setActive(null);
      load();
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Quotations</h1>
        <p className="text-sm text-body">
          Review customer requests, calculate NPR pricing, update statuses, and export PDF quotations.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by ref, name, phone..." className="pl-10" />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-64">
          <option value="all">All Statuses</option>
          {QUOTATION_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
        </Select>
      </div>

      <div className="rounded-lg border border-line bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-tint border-b border-line text-left text-[11px] uppercase tracking-wider text-body">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Estimated</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {quotations.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-body">No quotation requests found.</td>
              </tr>
            ) : (
              quotations.map((q) => (
                <tr key={q._id} className="hover:bg-tint">
                  <td className="px-4 py-3 font-medium text-ink tabular-nums">{q.reference}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{q.fullName}</p>
                    <p className="text-xs text-body">{q.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-body">{q.serviceCategory}</td>
                  <td className="px-4 py-3 tabular-nums text-ink">
                    {q.estimatedTotal > 0 ? formatNPR(q.estimatedTotal) : "Pending"}
                  </td>
                  <td className="px-4 py-3"><Badge variant="silver">{q.status}</Badge></td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={() => setActive(q)}>Manage</Button>
                    <button onClick={() => setDeleteId(q._id)} className="p-2 text-red-700 hover:bg-red-50 rounded-lg cursor-pointer">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Detail & PDF Editor Modal */}
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-line bg-white p-6 space-y-6">
            <div className="flex items-start justify-between border-b border-line-soft pb-4">
              <div>
                <h2 className="text-xl font-semibold text-ink">{active.reference}</h2>
                <p className="text-xs text-body mt-0.5">Submitted {formatDate(active.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => generateQuotationPdf({ ...active, business })}
                >
                  <Download className="h-4 w-4" />
                  PDF
                </Button>
                <Button variant="outline" size="sm" onClick={() => window.print()}>
                  <Printer className="h-4 w-4" />
                  Print
                </Button>
                <button onClick={() => setActive(null)} className="p-1.5 cursor-pointer"><X className="h-5 w-5" /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-tint p-4 rounded-lg border border-line-soft">
              <div>
                <p><strong className="text-ink">Customer:</strong> {active.fullName}</p>
                <p><strong className="text-ink">Phone:</strong> {active.phone}</p>
                {active.email && <p><strong className="text-ink">Email:</strong> {active.email}</p>}
                <p><strong className="text-ink">Preferred Contact:</strong> {active.preferredContact}</p>
              </div>
              <div>
                <p><strong className="text-ink">Location:</strong> {active.projectLocation}</p>
                <p><strong className="text-ink">Category:</strong> {active.serviceCategory}</p>
                {active.productName && <p><strong className="text-ink">Product:</strong> {active.productName}</p>}
                <p>
                  <strong className="text-ink">Dimensions:</strong>{" "}
                  {active.width && active.height ? `${active.width} x ${active.height} ${active.unit}` : "Not specified"} (Qty: {active.quantity})
                </p>
              </div>
            </div>

            {active.description && (
              <div className="text-sm text-body">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink mb-1">Customer Description</p>
                <p>{active.description}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select value={active.status} onChange={(e) => setActive({ ...active, status: e.target.value })}>
                  {QUOTATION_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                </Select>
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Line Items (NPR)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setActive({
                      ...active,
                      lineItems: [
                        ...(active.lineItems || []),
                        { description: active.serviceCategory, dimensions: "", quantity: 1, unitPrice: 0 },
                      ],
                    })
                  }
                >
                  <Plus className="h-3.5 w-3.5" /> Add Item
                </Button>
              </div>

              {(active.lineItems || []).map((li, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <Input
                    className="col-span-5"
                    value={li.description}
                    placeholder="Description"
                    onChange={(e) => {
                      const copy = [...active.lineItems];
                      copy[idx] = { ...li, description: e.target.value };
                      setActive({ ...active, lineItems: copy });
                    }}
                  />
                  <Input
                    className="col-span-3"
                    value={li.dimensions}
                    placeholder="Dimensions"
                    onChange={(e) => {
                      const copy = [...active.lineItems];
                      copy[idx] = { ...li, dimensions: e.target.value };
                      setActive({ ...active, lineItems: copy });
                    }}
                  />
                  <Input
                    className="col-span-1"
                    type="number"
                    min="1"
                    value={li.quantity}
                    onChange={(e) => {
                      const copy = [...active.lineItems];
                      copy[idx] = { ...li, quantity: Number(e.target.value) || 1 };
                      setActive({ ...active, lineItems: copy });
                    }}
                  />
                  <Input
                    className="col-span-2"
                    type="number"
                    min="0"
                    value={li.unitPrice}
                    placeholder="NPR"
                    onChange={(e) => {
                      const copy = [...active.lineItems];
                      copy[idx] = { ...li, unitPrice: Number(e.target.value) || 0 };
                      setActive({ ...active, lineItems: copy });
                    }}
                  />
                  <button
                    type="button"
                    className="col-span-1 p-2 text-red-700 cursor-pointer"
                    onClick={() =>
                      setActive({ ...active, lineItems: active.lineItems.filter((_, i) => i !== idx) })
                    }
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <p className="text-right text-sm font-semibold text-ink">
                Total:{" "}
                {formatNPR(
                  (active.lineItems || []).reduce((acc, li) => acc + li.quantity * li.unitPrice, 0)
                )}
              </p>
            </div>

            <div className="space-y-1.5">
              <Label>Internal Notes</Label>
              <Textarea value={active.internalNotes || ""} onChange={(e) => setActive({ ...active, internalNotes: e.target.value })} />
            </div>

            <div className="space-y-1.5">
              <Label>Terms & Conditions (shown on PDF)</Label>
              <Textarea value={active.terms || ""} onChange={(e) => setActive({ ...active, terms: e.target.value })} />
            </div>

            {active.history?.length > 0 && (
              <div className="border-t border-line-soft pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink mb-2">History</p>
                <div className="space-y-1.5 text-xs text-body">
                  {active.history.map((h, i) => (
                    <p key={i}>
                      <strong className="text-ink">{h.status}</strong> — {h.note} ({h.updatedBy}, {formatDate(h.updatedAt)})
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-line-soft">
              <Button variant="outline" onClick={() => setActive(null)}>Close</Button>
              <Button onClick={saveActive} disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Quotation" description="Delete this quotation permanently?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
