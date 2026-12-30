"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  Briefcase,
  Mail,
  FileText,
  Plus,
  ArrowUpRight,
  Activity,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface DashboardResponse {
  stats: {
    totalProducts: number;
    activeProducts: number;
    totalProjects: number;
    totalInquiries: number;
    newInquiries: number;
    totalQuotations: number;
    pendingQuotations: number;
    approvedQuotations: number;
  };
  recentQuotations: Array<{
    _id: string;
    reference: string;
    fullName: string;
    serviceCategory: string;
    status: string;
    createdAt: string;
  }>;
  recentInquiries: Array<{
    _id: string;
    name: string;
    subject: string;
    status: string;
    createdAt: string;
  }>;
  recentActivity: Array<{
    _id: string;
    actorName: string;
    action: string;
    entityType: string;
    details: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load dashboard.");
        setData(json);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="h-28 rounded-lg border border-line bg-white animate-pulse" />
        ))}
      </div>
    );
  }

  const statCards = [
    { label: "Total Products", value: data.stats.totalProducts, icon: Package },
    { label: "Active Products", value: data.stats.activeProducts, icon: Package },
    { label: "Total Projects", value: data.stats.totalProjects, icon: Briefcase },
    { label: "Total Inquiries", value: data.stats.totalInquiries, icon: Mail },
    { label: "New Inquiries", value: data.stats.newInquiries, icon: Mail },
    { label: "Total Quotations", value: data.stats.totalQuotations, icon: FileText },
    { label: "Pending Quotations", value: data.stats.pendingQuotations, icon: FileText },
    { label: "Approved Quotations", value: data.stats.approvedQuotations, icon: FileText },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Dashboard Overview</h1>
          <p className="text-sm text-body mt-1">
            Live database metrics and recent operations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/products"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-medium text-white hover:bg-primary-hover"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage Products
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-4 text-xs font-medium text-ink hover:border-primary"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage Projects
          </Link>
          <Link
            href="/admin/quotations"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-4 text-xs font-medium text-ink hover:border-primary"
          >
            View Quotations
          </Link>
        </div>
      </div>

      {/* Stat Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-line bg-white p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-body">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-subtle" />
              </div>
              <p className="mt-4 text-3xl font-semibold text-ink tabular-nums">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Quotations */}
        <div className="rounded-lg border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line-soft px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Quotations</h2>
            <Link
              href="/admin/quotations"
              className="inline-flex items-center gap-1 text-xs font-medium text-body hover:text-ink"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-line-soft">
            {data.recentQuotations.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-body">
                No quotation requests yet.
              </p>
            ) : (
              data.recentQuotations.map((q) => (
                <div key={q._id} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <div>
                    <p className="font-medium text-ink">
                      {q.reference} · {q.fullName}
                    </p>
                    <p className="text-xs text-body">
                      {q.serviceCategory} · {formatDate(q.createdAt)}
                    </p>
                  </div>
                  <Badge variant="silver">{q.status}</Badge>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="rounded-lg border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line-soft px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Inquiries</h2>
            <Link
              href="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-medium text-body hover:text-ink"
            >
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-line-soft">
            {data.recentInquiries.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-body">
                No inquiries yet.
              </p>
            ) : (
              data.recentInquiries.map((inq) => (
                <div key={inq._id} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <div>
                    <p className="font-medium text-ink">{inq.subject}</p>
                    <p className="text-xs text-body">
                      {inq.name} · {formatDate(inq.createdAt)}
                    </p>
                  </div>
                  <Badge variant={inq.status === "New" ? "default" : "outline"}>
                    {inq.status}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-line bg-white">
        <div className="flex items-center gap-2 border-b border-line-soft px-5 py-4">
          <Activity className="h-4 w-4 text-subtle" />
          <h2 className="text-sm font-semibold text-ink">Recent Activity</h2>
        </div>
        <div className="divide-y divide-line-soft">
          {data.recentActivity.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-body">
              No activity logged yet.
            </p>
          ) : (
            data.recentActivity.map((act) => (
              <div key={act._id} className="flex items-center justify-between px-5 py-3 text-xs">
                <div>
                  <span className="font-semibold text-ink">{act.actorName}</span>{" "}
                  <span className="text-body">{act.details || act.action}</span>
                </div>
                <span className="text-subtle">{formatDate(act.createdAt)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
