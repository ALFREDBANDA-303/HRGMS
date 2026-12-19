"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Building2, LogIn } from "lucide-react";
import { useData } from "@/context/DataContext";

export default function LoginPage() {
  const router = useRouter();
  const { data, setCurrentUserById } = useData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("usr-1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // Demo auth: accept any password, match by email if provided; else use selected demo user.
    const byEmail = data.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (email && !byEmail) {
      setError("No demo account found for this email. Choose a demo account below or use a listed email.");
      return;
    }
    const user = byEmail || data.users.find((u) => u.id === selectedUser) || data.users[0];
    setCurrentUserById(user.id);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <div className="container-page py-6">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-navy-700 text-white flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <span className="font-semibold text-navy-900">HRGMS</span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="card p-8">
            <h1 className="text-2xl font-semibold text-gray-900">Sign in</h1>
            <p className="text-sm text-gray-600 mt-1">Access your HRGMS dashboard. This is a demo login (no real authentication).</p>

            {error && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="label">Email address</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="label">Password</label>
                  <Link href="/forgot-password" className="text-xs text-navy-700 hover:underline">Forgot password?</Link>
                </div>
                <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Any password for demo" />
              </div>

              <div className="border-t border-gray-100 pt-4">
                <label className="label">Or sign in as a demo account</label>
                <select className="input" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                  {data.users.map((u) => (
                    <option key={u.id} value={u.id}>{u.name} — {u.role.replace(/_/g, " ")}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">Select a role to explore the corresponding dashboard experience.</p>
              </div>

              <button type="submit" className="btn-primary w-full"><LogIn className="h-4 w-4" />Sign in</button>
            </form>

            <p className="mt-6 text-sm text-gray-600 text-center">
              Don&apos;t have an account? <Link href="/register" className="text-navy-700 font-medium hover:underline">Register</Link>
            </p>
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">Demo environment. Do not use real credentials.</p>
        </div>
      </div>
    </div>
  );
}
