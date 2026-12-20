"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Building2, Lock, Eye, EyeOff, Shield } from "lucide-react";
import { useData } from "@/context/DataContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { data, setCurrentUserById } = useData();
  const [email, setEmail] = useState("owner@hrgms.mw");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const admin = data.users.find((u) => u.role === "system_owner");
    if (!admin) { setError("Platform administrator account not found."); return; }
    if (email.trim().toLowerCase() !== admin.email.toLowerCase()) {
      setError("Invalid administrator email. Use the platform administrator account.");
      return;
    }
    if (password.length < 4) {
      setError("Enter a password (demo: any 4+ characters). ");
      return;
    }
    setLoading(true);
    setCurrentUserById(admin.id);
    window.setTimeout(() => router.push("/manage/admin"), 250);
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto h-12 w-12 rounded-xl bg-white/10 text-white flex items-center justify-center mb-4">
            <Building2 className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-white">HRGMS</p>
          <p className="text-xs text-gray-400 mt-1">Platform Administration</p>
        </div>

        <div className="card p-8">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-navy-700" />
            <h1 className="text-xl font-semibold text-gray-900">Platform Administrator Sign In</h1>
          </div>
          <p className="text-sm text-gray-600">Restricted access. This area is for the platform administrator only.</p>

          {error && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label">Administrator email</label>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="owner@hrgms.mw" autoComplete="username" />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input className="input pr-10" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              <Lock className="h-4 w-4" />{loading ? "Signing in..." : "Sign in to admin portal"}
            </button>
          </form>

          <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
            Demo admin access: use <span className="font-medium">owner@hrgms.mw</span> with any password (4+ chars).
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          <Link href="/" className="hover:text-white">← Back to website</Link>
        </p>
      </div>
    </div>
  );
}
