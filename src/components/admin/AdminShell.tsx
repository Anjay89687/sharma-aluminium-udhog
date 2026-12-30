"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Wrench,
  Briefcase,
  Images,
  FileText,
  Mail,
  MessageSquareQuote,
  FileEdit,
  Settings,
  Globe,
  UserCircle,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/public/Logo";
import { cn } from "@/lib/utils";
import type { SessionPayload } from "@/lib/auth";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/quotations", label: "Quotations", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/content", label: "Website Content", icon: FileEdit },
  { href: "/admin/settings", label: "Business Settings", icon: Settings },
  { href: "/admin/seo", label: "SEO Settings", icon: Globe },
  { href: "/admin/profile", label: "Admin Profile", icon: UserCircle },
];

export function AdminShell({
  session,
  children,
}: {
  session: SessionPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    if (res.ok) {
      toast.success("Signed out.");
      router.push("/admin/login");
      router.refresh();
    } else {
      toast.error("Failed to sign out.");
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#111111] text-white border-r border-[#242424]">
      <div className="flex h-[70px] items-center justify-between px-5 border-b border-[#242424]">
        <BrandLogo businessName="SAU Admin" variant="light" href="/admin" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-[#A7A9AC] hover:text-white cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 text-[13px] font-medium transition-colors",
                active
                  ? "bg-white text-[#111111]"
                  : "text-[#A7A9AC] hover:bg-[#242424] hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#242424] p-3 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-sm px-3 py-2 text-xs text-[#A7A9AC] hover:bg-[#242424] hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-sm px-3 py-2 text-xs font-medium text-red-300 hover:bg-red-950/50 hover:text-red-200 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F7F7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-[#DADDE1] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DADDE1] text-[#111111] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-[#52555A] hidden sm:inline">
              Sharma Aluminium Udhog · Management Console
            </span>
          </div>

          <div className="flex items-center gap-3 text-right">
            <div>
              <p className="text-xs font-semibold text-[#111111]">{session.name}</p>
              <p className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">
                {session.role.replace("_", " ")}
              </p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
