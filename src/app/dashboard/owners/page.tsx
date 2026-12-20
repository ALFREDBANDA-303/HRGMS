"use client";

import { useState } from "react";
import { Search, Plus, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMWK, formatDate } from "@/lib/utils";
import { filterOwners } from "@/services/ownerService";

export default function OwnersPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [verification, setVerification] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "registered" as "registered" | "unregistered", address: "", nationalId: "" });

  const filtered = filterOwners(data.owners, q, type, verification);

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const addOwner = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `own-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      owners: [...prev.owners, { id, ...form, verificationStatus: "pending", locationId: prev.locations[0].id, propertyIds: [], totalIncomeMwK: 0, joinedAt: new Date().toISOString().slice(0, 10) }],
    }));
    setShowForm(false);
    setForm({ name: "", email: "", phone: "", type: "registered", address: "", nationalId: "" });
  };

  const setVerificationStatus = (id: string, status: "verified" | "pending" | "unverified") => {
    setData((prev) => ({ ...prev, owners: prev.owners.map((o) => o.id === id ? { ...o, verificationStatus: status } : o) }));
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Management" title="Property Owners" description="Manage registered and unregistered property owners, verification status, and ownership records." action={<button className="btn-primary" onClick={() => setShowForm(true)}><Plus className="h-4 w-4" />Add owner</button>} />

      <div className="card p-4 grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search owners..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option>
          <option value="registered">Registered</option>
          <option value="unregistered">Unregistered</option>
        </select>
        <select className="input" value={verification} onChange={(e) => setVerification(e.target.value)}>
          <option value="all">All verification</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
          <option value="unverified">Unverified</option>
        </select>
      </div>

      {showForm && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Add owner</h2>
            <button onClick={() => setShowForm(false)} className="p-2 rounded hover:bg-gray-100"><X className="h-4 w-4" /></button>
          </div>
          <form onSubmit={addOwner} className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Full name *</label><input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="label">Email *</label><input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label className="label">Phone *</label><input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "registered" | "unregistered" })}><option value="registered">Registered</option><option value="unregistered">Unregistered</option></select></div>
            <div><label className="label">National ID</label><input className="input" value={form.nationalId} onChange={(e) => setForm({ ...form, nationalId: e.target.value })} /></div>
            <div><label className="label">Address</label><input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            <div className="md:col-span-2 flex justify-end gap-3"><button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn-primary">Save owner</button></div>
          </form>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Type</th>
                <th className="py-3 px-4 font-medium">Properties</th>
                <th className="py-3 px-4 font-medium">Total income</th>
                <th className="py-3 px-4 font-medium">Joined</th>
                <th className="py-3 px-4 font-medium">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4"><p className="font-medium text-gray-900">{o.name}</p><p className="text-xs text-gray-500">{o.email} · {o.phone}</p></td>
                  <td className="py-3 px-4 text-gray-700 capitalize">{o.type}</td>
                  <td className="py-3 px-4 text-gray-700">{o.propertyIds.length}</td>
                  <td className="py-3 px-4 text-gray-700">{formatMWK(o.totalIncomeMwK)}</td>
                  <td className="py-3 px-4 text-gray-700">{formatDate(o.joinedAt)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={o.verificationStatus} />
                      <select className="text-xs border border-gray-200 rounded px-2 py-1 bg-white" value={o.verificationStatus} onChange={(e) => setVerificationStatus(o.id, e.target.value as "verified" | "pending" | "unverified")}>
                        <option value="verified">Verified</option>
                        <option value="pending">Pending</option>
                        <option value="unverified">Unverified</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No owners found.</div>}
      </div>
    </div>
  );
}
