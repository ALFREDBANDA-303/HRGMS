"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { Building2, UserPlus } from "lucide-react";
import { useData } from "@/context/DataContext";

type RegType = "tenant" | "owner_registered" | "owner_unregistered";

function RegisterContent() {
  const { data, setData } = useData();
  const searchParams = useSearchParams();
  const [type, setType] = useState<RegType>("tenant");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirm: "", nationalId: "", address: "", propertyInterest: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const intent = searchParams.get("intent");
    if (intent === "tenant") setType("tenant");
    if (intent === "owner") setType("owner_registered");
  }, [searchParams]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password should be at least 6 characters (demo)."); return; }

    // Add to demo data (local only)
    const now = new Date().toISOString().slice(0, 10);
    if (type === "tenant") {
      const id = `ten-${Date.now()}`;
      setData((prev) => ({
        ...prev,
        tenants: [...prev.tenants, {
          id, name: form.name, email: form.email, phone: form.phone, nationalId: form.nationalId || "N/A",
          occupation: "—", employer: "—", emergencyContact: "", currentPropertyId: undefined,
          applicationIds: [], agreementIds: [], paymentIds: [], status: "prospective", joinedAt: now,
        }],
        users: [...prev.users, { id: `usr-${Date.now()}`, name: form.name, email: form.email, role: "tenant", phone: form.phone, status: "active", locationScope: "Malawi" }],
      }));
    } else {
      const id = `own-${Date.now()}`;
      setData((prev) => ({
        ...prev,
        owners: [...prev.owners, {
          id, name: form.name, email: form.email, phone: form.phone, type: type === "owner_registered" ? "registered" : "unregistered",
          verificationStatus: "pending", nationalId: form.nationalId || undefined, address: form.address || "—",
          locationId: prev.locations[0].id, propertyIds: [], totalIncomeMwK: 0, joinedAt: now,
        }],
        users: [...prev.users, { id: `usr-${Date.now()}`, name: form.name, email: form.email, role: "property_owner", phone: form.phone, status: "active", locationScope: "Malawi" }],
      }));
    }
    setSubmitted(true);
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
        <div className="w-full max-w-2xl">
          <div className="card p-8">
            <h1 className="text-2xl font-semibold text-gray-900">Create an account</h1>
            <p className="text-sm text-gray-600 mt-1">Register as a tenant or property owner. Demo registration — stored locally in your browser.</p>

            {submitted ? (
              <div className="mt-6 rounded-lg bg-green-50 border border-green-200 p-6 text-center">
                <h2 className="font-semibold text-green-900">Registration submitted (demo)</h2>
                <p className="text-sm text-green-800 mt-2">
                  {form.name}, your {type === "tenant" ? "tenant" : "property owner"} account has been added to the demo data.
                  {type !== "tenant" && " Owner verification status is set to pending."}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 justify-center">
                  <Link href="/login" className="btn-primary">Go to sign in</Link>
                  <Link href="/registration-status" className="btn-secondary">View registration status</Link>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-5">
                {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

                <div>
                  <label className="label">I am registering as</label>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { value: "tenant", label: "Tenant", desc: "Looking to rent a property" },
                      { value: "owner_registered", label: "Registered Owner", desc: "I have a registered business/title" },
                      { value: "owner_unregistered", label: "Unregistered Owner", desc: "I own property but not formally registered" },
                    ].map((opt) => (
                      <label key={opt.value} className={`rounded-lg border p-3 cursor-pointer transition-colors ${type === opt.value ? "border-navy-600 bg-navy-50" : "border-gray-200 hover:bg-gray-50"}`}>
                        <input type="radio" name="type" className="sr-only" checked={type === opt.value} onChange={() => setType(opt.value as RegType)} />
                        <p className="text-sm font-medium text-gray-900">{opt.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{opt.desc}</p>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Full name <span className="text-red-500">*</span></label>
                    <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Tadala Nkhoma" />
                  </div>
                  <div>
                    <label className="label">Email address <span className="text-red-500">*</span></label>
                    <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Phone number <span className="text-red-500">*</span></label>
                    <input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+265 ..." />
                  </div>
                  <div>
                    <label className="label">National ID {type !== "tenant" ? "" : "(optional)"}</label>
                    <input className="input" value={form.nationalId} onChange={(e) => setForm({ ...form, nationalId: e.target.value })} placeholder="MW-NID-XXXXXX" />
                  </div>
                </div>

                {type !== "tenant" && (
                  <div>
                    <label className="label">Address / Property location</label>
                    <input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="e.g. Area 43, Lilongwe" />
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Password <span className="text-red-500">*</span></label>
                    <input className="input" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create a password" />
                  </div>
                  <div>
                    <label className="label">Confirm password <span className="text-red-500">*</span></label>
                    <input className="input" type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} placeholder="Repeat password" />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-gray-500">Demo only. No real account is created.</p>
                  <button type="submit" className="btn-primary"><UserPlus className="h-4 w-4" />Create account</button>
                </div>
              </form>
            )}

            {!submitted && (
              <p className="mt-6 text-sm text-gray-600 text-center">
                Already have an account? <Link href="/login" className="text-navy-700 font-medium hover:underline">Sign in</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center text-gray-500">Loading...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
