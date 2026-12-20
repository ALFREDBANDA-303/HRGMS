"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { MaintenancePriority } from "@/types";

export default function MyMaintenancePage() {
  const { currentTenant, data, setData } = useData();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "Plumbing" as "Plumbing"|"Electrical"|"Structural"|"Appliance"|"Security"|"Other", priority: "medium" as MaintenancePriority });
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;

  const myRequests = data.maintenanceRequests.filter((m) => m.tenantId === currentTenant.id).sort((a,b)=>b.reportedAt.localeCompare(a.reportedAt));
  const myPropertyId = currentTenant.currentPropertyId || data.applications.find((a) => a.tenantId === currentTenant.id)?.propertyId || data.properties[0]?.id;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `mnt-${Date.now()}`;
    const now = new Date().toISOString().slice(0, 10);
    setData((prev) => ({
      ...prev,
      maintenanceRequests: [{ id, propertyId: myPropertyId, tenantId: currentTenant.id, title: form.title, description: form.description, category: form.category, priority: form.priority, status: "open", reportedAt: now, updatedAt: now }, ...prev.maintenanceRequests],
      notifications: [{ id: `ntf-${Date.now()}`, title: "New maintenance request", message: `${currentTenant.name} submitted: ${form.title}.`, type: "warning", read: false, createdAt: new Date().toISOString(), link: "/dashboard/maintenance" }, ...prev.notifications],
      activities: [{ id: `act-${Date.now()}`, actor: currentTenant.name, action: "submitted a maintenance request", target: form.title, createdAt: new Date().toISOString(), type: "maintenance" }, ...prev.activities],
    }));
    setShowForm(false);
    setForm({ title: "", description: "", category: "Plumbing", priority: "medium" });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="My Maintenance Requests" description="Submit and track maintenance requests for your property." action={<button className="btn-primary" onClick={() => setShowForm((v)=>!v)}>{showForm ? "Cancel" : "New request"}</button>} />

      {showForm && (
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Submit maintenance request</h2>
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2"><label className="label">Title *</label><input className="input" required value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} /></div>
            <div className="md:col-span-2"><label className="label">Description *</label><textarea className="input min-h-[90px]" required value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e)=>setForm({...form,category:e.target.value as typeof form.category})}><option>Plumbing</option><option>Electrical</option><option>Structural</option><option>Appliance</option><option>Security</option><option>Other</option></select></div>
            <div><label className="label">Priority</label><select className="input" value={form.priority} onChange={(e)=>setForm({...form,priority:e.target.value as MaintenancePriority})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
            <div className="md:col-span-2 flex justify-end"><button type="submit" className="btn-primary">Submit request</button></div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {myRequests.map((m) => {
          const prop = data.properties.find((p)=>p.id===m.propertyId);
          return (
            <div key={m.id} className="card p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-semibold text-gray-900">{m.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{m.description}</p>
                  <p className="text-xs text-gray-500 mt-2">{prop?.name || "Property"} · {m.category} · Reported {formatDate(m.reportedAt)}</p>
                  {m.resolutionNotes && <p className="text-xs text-gray-600 mt-1">Update: {m.resolutionNotes}</p>}
                </div>
                <div className="flex gap-2"><StatusBadge status={m.priority} /><StatusBadge status={m.status} /></div>
              </div>
            </div>
          );
        })}
        {myRequests.length === 0 && <div className="card p-8 text-center text-sm text-gray-500">You have no maintenance requests yet.</div>}
      </div>
    </div>
  );
}
