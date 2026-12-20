"use client";

import { useState } from "react";
import { Search, Plus, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { TenantRegistrationStatus } from "@/types";

export default function TenantsPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", nationalId: "", occupation: "", employer: "" });

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const filtered = data.tenants.filter((t) => {
    const hay = `${t.name} ${t.email} ${t.phone} ${t.occupation} ${t.employer}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (status !== "all" && t.registrationStatus !== status) return false;
    return true;
  });

  const updateReg = (id: string, registrationStatus: TenantRegistrationStatus) => {
    setData((prev) => {
      const tenant = prev.tenants.find((t) => t.id === id);
      return {
        ...prev,
        tenants: prev.tenants.map((t) => t.id === id ? { ...t, registrationStatus, status: registrationStatus === "approved" ? (t.currentPropertyId ? "active" : "prospective") : registrationStatus === "suspended" ? "former" : t.status } : t),
        users: prev.users.map((u) => tenant && u.email.toLowerCase() === tenant.email.toLowerCase() ? { ...u, status: registrationStatus === "suspended" ? "inactive" : "active" } : u),
        notifications: [{ id: `ntf-${Date.now()}`, title: "Tenant registration updated", message: `${tenant?.name || "Tenant"} registration was set to ${registrationStatus.replace(/_/g, " ")}.`, type: registrationStatus === "approved" ? "success" : registrationStatus === "rejected" ? "error" : "warning", read: false, createdAt: new Date().toISOString(), link: "/dashboard/tenants" }, ...prev.notifications],
        activities: [{ id: `act-${Date.now()}`, actor: "System Owner", action: `set tenant registration to ${registrationStatus.replace(/_/g, " ")}`, target: tenant?.name || id, createdAt: new Date().toISOString(), type: "user" }, ...prev.activities],
      };
    });
  };

  const addTenant = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `ten-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    setData((prev) => ({
      ...prev,
      tenants: [...prev.tenants, { id, name: form.name, email: form.email, phone: form.phone, nationalId: form.nationalId || "Pending", occupation: form.occupation || "—", employer: form.employer || "—", emergencyContact: "", currentPropertyId: null, applicationIds: [], agreementIds: [], paymentIds: [], status: "prospective", registrationStatus: "approved", joinedAt: today }],
      users: [...prev.users, { id: `usr-ten-${id}`, name: form.name, email: form.email, role: "tenant", phone: form.phone, status: "active", locationScope: "Tenant account" }],
      activities: [{ id: `act-${Date.now()}`, actor: "System Owner", action: "registered tenant", target: form.name, createdAt: new Date().toISOString(), type: "user" }, ...prev.activities],
    }));
    setShowForm(false);
    setForm({ name: "", email: "", phone: "", nationalId: "", occupation: "", employer: "" });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Platform Administrator" title="Tenant Registration & Management" description="Register, review, approve, reject, suspend, and manage tenant accounts and records." action={<button className="btn-primary" onClick={()=>setShowForm((v)=>!v)}><Plus className="h-4 w-4" />Register tenant</button>} />

      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search tenants..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All registration statuses</option>
          <option value="pending_review">Pending review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {showForm && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4"><h2 className="font-semibold text-gray-900">Register tenant (System Owner)</h2><button onClick={()=>setShowForm(false)} className="p-2 rounded hover:bg-gray-100"><X className="h-4 w-4" /></button></div>
          <form onSubmit={addTenant} className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Full name *</label><input className="input" required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} /></div>
            <div><label className="label">Email *</label><input className="input" type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} /></div>
            <div><label className="label">Phone *</label><input className="input" required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} /></div>
            <div><label className="label">National ID</label><input className="input" value={form.nationalId} onChange={(e)=>setForm({...form,nationalId:e.target.value})} /></div>
            <div><label className="label">Occupation</label><input className="input" value={form.occupation} onChange={(e)=>setForm({...form,occupation:e.target.value})} /></div>
            <div><label className="label">Employer</label><input className="input" value={form.employer} onChange={(e)=>setForm({...form,employer:e.target.value})} /></div>
            <div className="md:col-span-2 flex justify-end gap-3"><button type="button" className="btn-secondary" onClick={()=>setShowForm(false)}>Cancel</button><button type="submit" className="btn-primary">Create tenant</button></div>
          </form>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Tenant</th>
                <th className="py-3 px-4 font-medium">Occupation</th>
                <th className="py-3 px-4 font-medium">Property</th>
                <th className="py-3 px-4 font-medium">Joined</th>
                <th className="py-3 px-4 font-medium">Registration</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((t) => {
                const prop = data.properties.find((p) => p.id === t.currentPropertyId);
                return (
                  <tr key={t.id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4"><p className="font-medium text-gray-900">{t.name}</p><p className="text-xs text-gray-500">{t.email} · {t.phone}</p></td>
                    <td className="py-3 px-4 text-gray-700">{t.occupation}<div className="text-xs text-gray-500">{t.employer}</div></td>
                    <td className="py-3 px-4 text-gray-700">{prop?.name || "—"}</td>
                    <td className="py-3 px-4 text-gray-700">{formatDate(t.joinedAt)}</td>
                    <td className="py-3 px-4"><StatusBadge status={t.registrationStatus} /></td>
                    <td className="py-3 px-4">
                      <select className="text-xs border border-gray-200 rounded px-2 py-1.5 bg-white" value={t.registrationStatus} onChange={(e) => updateReg(t.id, e.target.value as TenantRegistrationStatus)}>
                        <option value="pending_review">Pending review</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No tenants found.</div>}
      </div>
    </div>
  );
}

