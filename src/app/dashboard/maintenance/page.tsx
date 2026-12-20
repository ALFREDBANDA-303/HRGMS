"use client";

import { useMemo, useState } from "react";
import { Search, Plus, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { filterMaintenance } from "@/services/maintenanceService";
import type { MaintenancePriority, MaintenanceStatus } from "@/types";

export default function MaintenancePage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ propertyId: data.properties[0]?.id || "", tenantId: data.tenants[0]?.id || "", title: "", description: "", category: "Plumbing" as "Plumbing"|"Electrical"|"Structural"|"Appliance"|"Security"|"Other", priority: "medium" as MaintenancePriority });
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);
  const filtered = filterMaintenance(data.maintenanceRequests, q, status, priority);

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const update = (id: string, patch: Partial<{ status: MaintenanceStatus; priority: MaintenancePriority; assignedTo: string }>) => {
    setData((prev) => {
      const req = prev.maintenanceRequests.find((m) => m.id === id);
      const tenant = prev.tenants.find((t) => t.id === req?.tenantId);
      return {
        ...prev,
        maintenanceRequests: prev.maintenanceRequests.map((m) => m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } : m),
        notifications: patch.status ? [{ id: `ntf-${Date.now()}`, title: "Maintenance request updated", message: `${req?.title || "Request"} for ${tenant?.name || "tenant"} is now ${String(patch.status).replace(/_/g, " ")}.`, type: "info", read: false, createdAt: new Date().toISOString(), link: "/dashboard/maintenance" }, ...prev.notifications] : prev.notifications,
      };
    });
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `mnt-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      maintenanceRequests: [{ id, ...form, status: "open", reportedAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10) }, ...prev.maintenanceRequests],
    }));
    setShowForm(false);
    setForm({ propertyId: data.properties[0]?.id || "", tenantId: data.tenants[0]?.id || "", title: "", description: "", category: "Plumbing", priority: "medium" });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Platform Administrator" title="Maintenance Requests" description="Track maintenance issues, priorities, assignments, and resolution status. Updates are visible to tenants." action={<button className="btn-primary" onClick={() => setShowForm(true)}><Plus className="h-4 w-4" />Log request</button>} />

      <div className="card p-4 grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search requests..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
        <select className="input" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      {showForm && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Log maintenance request</h2>
            <button onClick={() => setShowForm(false)} className="p-2 rounded hover:bg-gray-100"><X className="h-4 w-4" /></button>
          </div>
          <form onSubmit={add} className="grid gap-4 md:grid-cols-2">
            <div><label className="label">Property</label><select className="input" value={form.propertyId} onChange={(e) => setForm({ ...form, propertyId: e.target.value })}>{data.properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
            <div><label className="label">Tenant</label><select className="input" value={form.tenantId} onChange={(e) => setForm({ ...form, tenantId: e.target.value })}>{data.tenants.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
            <div className="md:col-span-2"><label className="label">Title *</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="label">Description *</label><textarea className="input min-h-[90px]" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as typeof form.category })}><option>Plumbing</option><option>Electrical</option><option>Structural</option><option>Appliance</option><option>Security</option><option>Other</option></select></div>
            <div><label className="label">Priority</label><select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as MaintenancePriority })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
            <div className="md:col-span-2 flex justify-end gap-3"><button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn-primary">Save request</button></div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {filtered.map((m) => (
          <div key={m.id} className="card p-5">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{m.title}</h3>
                  <StatusBadge status={m.status} />
                  <StatusBadge status={m.priority} />
                </div>
                <p className="text-sm text-gray-600">{m.description}</p>
                <p className="text-sm text-gray-700 mt-2"><span className="text-gray-500">Property:</span> {propNames[m.propertyId] || m.propertyId} · <span className="text-gray-500">Tenant:</span> {tenantNames[m.tenantId] || m.tenantId}</p>
                <p className="text-xs text-gray-500 mt-1">Reported {formatDate(m.reportedAt)} · Updated {formatDate(m.updatedAt)} · {m.category}</p>
                {m.assignedTo && <p className="text-xs text-gray-600 mt-1">Assigned to: {m.assignedTo}</p>}
                {m.resolutionNotes && <p className="text-xs text-gray-600 mt-1">Notes: {m.resolutionNotes}</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <select className="text-xs border border-gray-200 rounded px-2 py-1.5 bg-white" value={m.status} onChange={(e) => update(m.id, { status: e.target.value as MaintenanceStatus })}>
                  <option value="open">Open</option>
                  <option value="in_progress">In progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
                <select className="text-xs border border-gray-200 rounded px-2 py-1.5 bg-white" value={m.priority} onChange={(e) => update(m.id, { priority: e.target.value as MaintenancePriority })}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="card p-8 text-center text-sm text-gray-500">No maintenance requests found.</div>}
      </div>
    </div>
  );
}

