"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, LogIn, Eye, EyeOff, UserCircle2 } from "lucide-react";
import { useData } from "@/context/DataContext";

const images = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
];

export default function LoginPage() {
  const router = useRouter();
  const { data, setCurrentUserById } = useData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [loading, setLoading] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide((s) => (s + 1) % images.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  const accountUsers = data.users.filter((u) => u.role === "tenant" || u.role === "property_owner");

  useEffect(() => {
    if (!selectedUser && accountUsers[0]) setSelectedUser(accountUsers[0].id);
  }, [selectedUser, accountUsers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const byEmail = email.trim() ? data.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) : null;
    if (email.trim() && !byEmail) {
      setError("No demo account found for this email. Select a demo tenant account below.");
      return;
    }
    const user = byEmail || data.users.find((u) => u.id === selectedUser);
    if (!user) { setError("Please select a demo account."); return; }
    if (user.role === "system_owner") {
      setError("Platform Administrator sign-in is at /manage/admin.");
      return;
    }

    setLoading(true);
    setCurrentUserById(user.id);
    window.setTimeout(() => router.push("/dashboard"), 250);
  };

  const selected = data.users.find((u) => u.id === selectedUser);

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <div className="container-page py-6 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-navy-700 text-white flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <span className="font-semibold text-navy-900">HRGMS</span>
        </Link>
        <Link href="/register" className="text-sm text-navy-700 font-medium hover:underline">Create account</Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl grid gap-8 lg:grid-cols-2 items-stretch animate-fade-up">
          <div className="hidden lg:block card overflow-hidden relative min-h-[560px]">
            {images.map((src, i) => (
              <div key={src} className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}>
                <Image src={src} alt="Property building" fill className="object-cover" priority={i === 0} />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-900/30 to-navy-900/10" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-200 mb-2">HRGMS</p>
              <h2 className="text-3xl font-semibold leading-tight">Find your next home in Malawi.</h2>
              <p className="mt-3 text-sm text-gray-200 max-w-md">Sign in to track your applications, agreements, payments, and maintenance requests.</p>
              <div className="mt-5 flex gap-2">
                {images.map((_, i) => (
                  <button key={i} type="button" aria-label={`Slide ${i + 1}`} onClick={() => setSlide(i)} className={`h-2.5 rounded-full ${i === slide ? "w-7 bg-white" : "w-2.5 bg-white/50"}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="card p-8">
            <h1 className="text-2xl font-semibold text-gray-900">Sign in</h1>
            <p className="text-sm text-gray-600 mt-1">Sign in to your tenant or property owner account. No real authentication is used (demo).</p>

            {error && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="label">Email address</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="label">Password</label>
                  <Link href="/forgot-password" className="text-xs text-navy-700 hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <input className="input pr-10" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Any password for demo" autoComplete="current-password" />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <label className="label">Demo account (quick access)</label>
                <select className="input" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                  {accountUsers.map((u) => (
                    <option key={u.id} value={u.id}>{u.name} — {u.role === "property_owner" ? "Property Owner" : "Tenant"}</option>
                  ))}
                </select>
                {selected && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <UserCircle2 className="h-3.5 w-3.5 text-navy-700" />
                    <span>Will sign in as <span className="font-medium text-gray-700">{selected.name}</span> ({selected.role === "property_owner" ? "Property Owner" : "Tenant"})</span>
                  </div>
                )}
              </div>

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                <LogIn className="h-4 w-4" />{loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="mt-6 rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-600">
              <p className="font-medium text-gray-700 mb-1">Demo credentials</p>
              <p>Use any password. Select a demo account above, or enter a tenant/property owner email. Platform Administrator uses <Link href="/manage/admin/login" className="text-navy-700 hover:underline">/manage/admin/login</Link>.</p>
            </div>

            <p className="mt-6 text-sm text-gray-600 text-center">
              Don&apos;t have an account? <Link href="/register" className="text-navy-700 font-medium hover:underline">Register as tenant</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

