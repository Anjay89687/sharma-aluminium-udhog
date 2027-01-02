"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/public/Logo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Sign in failed.");
        return;
      }
      toast.success(`Welcome back, ${data.user.name}.`);
      router.push("/admin");
      router.refresh();
    } catch {
      toast.error("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen surface-deep flex flex-col items-center justify-center px-4 glass-sheen">
      <div className="mb-8">
        <BrandLogo businessName="Sharma Aluminium Udhyog" variant="light" href="/" />
      </div>

      <div className="w-full max-w-md rounded-2xl border border-deep-line surface-light p-8 shadow-2xl">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-ink">Admin Sign In</h1>
            <p className="text-xs text-body">Authorized personnel only</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="login-email">Admin ID / Email</Label>
            <Input
              id="login-email"
              type="text"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" className="w-full h-11" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-line-soft text-center">
          <Link href="/" className="inline-flex min-h-11 items-center text-xs text-body hover:text-ink">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
