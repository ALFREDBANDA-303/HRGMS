"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import type { ApplicationStatus } from "@/types";

export default function ApplicationsPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const filtered = data.applications.filter((a) => {
    const hay = `${a.id} ${propNames[a.propertyId] || ""} ${tenantNames[a.tenantId] || ""} ${a.notes}`.toLowerCase();
    if (q && !hay.toLowerCase().includes(q.toLowerCase())) return false;
    if (status !== "all" && a.status !== status) return false;
    return true;
  });

  const updateStatus = (id: string, next: ApplicationStatus) => {
    setData((prev) => {
      const app = prev.applications.find((a) => a.id === id);
      const tenant = prev.tenants.find((t) => t.id === app?.tenantId);
      const prop = prev.properties.find((p) => p.id === app?.propertyId);
      return {
        ...prev,
        applications: prev.applications.map((a) => a.id === id ? { ...a, status: next, updatedAt: new Date().toISOString().slice(0, 10), reviewedBy: "usr-owner" } : a),
        notifications: [{ id: `ntf-${Date.now()}`, title: "Application updated", message: `${tenant?.name || "Tenant"} application for ${prop?.name || "property"} was ${next.replace(/_/g, " ")}.`, type: next === "approved" ? "success" : next === "rejected" ? "error" : "info", read: false, createdAt: new Date().toISOString(), link: "/dashboard/applications" }, ...prev.notifications],
        activities: [{ id: `act-${Date.now()}`, actor: "System Owner", action: `marked application ${next.replace(/_/g, " ")}`, target: `${tenant?.name || "Tenant"} - ${prop?.name || "Property"}`, createdAt: new Date().toISOString(), type: "application" }, ...prev.activities],
      };
    });
  };

  const approveAndCreateAgreement = (id: string) => {
    setData((prev) => {
      const app = prev.applications.find((a) => a.id === id);
      if (!app) return prev;
      const prop = prev.properties.find((p) => p.id === app.propertyId);
      const tenant = prev.tenants.find((t) => t.id === app.tenantId);
      const agrId = `agr-${Date.now()}`;
      const today = new Date().toISOString().slice(0, 10);
      const end = new Date(); end.setFullYear(end.getFullYear() + 1);
      const endStr = end.toISOString().slice(0, 10);
      const existingAgr = prev.agreements.find((a) => a.propertyId === app.propertyId && a.tenantId === app.tenantId && a.status !== "terminated");
      return {
        ...prev,
        applications: prev.applications.map((a) => a.id === id ? { ...a, status: "approved", updatedAt: today, reviewedBy: "usr-owner" } : a),
        agreements: existingAgr ? prev.agreements : [...prev.agreements, {
          id: agrId, propertyId: app.propertyId, tenantId: app.tenantId, ownerId: prop?.ownerId || "own-1", status: "draft",
          startDate: app.moveInDate || today, endDate: endStr, monthlyRentMwK: prop?.priceMwK || 0, depositMwK: prop?.priceMwK || 0, paymentDueDay: 5,
          terms: ["Rent due on the agreed date each month", "No subletting without written consent", "Tenant responsible for utilities unless stated otherwise"],
        }],
        properties: prev.properties.map((p) => p.id === app.propertyId ? { ...p, status: "occupied" } : p),
        tenants: prev.tenants.map((t) => t.id === app.tenantId ? { ...t, currentPropertyId: app.propertyId, status: "active", agreementIds: existingAgr ? t.agreementIds : Array.from(new Set([...t.agreementIds, agrId])) } : t),
        notifications: [{ id: `ntf-${Date.now()}`, title: "Application approved & agreement drafted", message: `${tenant?.name || "Tenant"} approved for ${prop?.name || "property"}. A draft agreement was created.`, type: "success", read: false, createdAt: new Date().toISOString(), link: "/dashboard/agreements" }, ...prev.notifications],
        activities: [{ id: `act-${Date.now()}`, actor: "System Owner", action: "approved application and drafted agreement for", target: `${tenant?.name || "Tenant"} - ${prop?.name || "Property"}`, createdAt: new Date().toISOString(), type: "agreement" }, ...prev.activities],
      };
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Platform Administrator" title="Rental Applications" description="Review, approve, or reject tenant rental applications. Approval can create a draft agreement and assign the property." />
      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search by applicant or property..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="under_review">Under review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="withdrawn">Withdrawn</option>
        </select>
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Application</th>
                <th className="py-3 px-4 font-medium">Applicant</th>
                <th className="py-3 px-4 font-medium">Property</th>
                <th className="py-3 px-4 font-medium">Move-in</th>
                <th className="py-3 px-4 font-medium">Income</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4"><p className="font-medium text-gray-900">{a.id.toUpperCase()}</p><p className="text-xs text-gray-500">Submitted {formatDate(a.submittedAt)}</p></td>
                  <td className="py-3 px-4 text-gray-700">{tenantNames[a.tenantId] || a.tenantId}</td>
                  <td className="py-3 px-4 text-gray-700">{propNames[a.propertyId] || a.propertyId}</td>
                  <td className="py-3 px-4 text-gray-700">{formatDate(a.moveInDate)}</td>
                  <td className="py-3 px-4 text-gray-700">{formatMWK(a.monthlyIncomeMwK)}</td>
                  <td className="py-3 px-4"><StatusBadge status={a.status} /></td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-2">
                      <select className="text-xs border border-gray-200 rounded px-2 py-1 bg-white" value={a.status} onChange={(e) => updateStatus(a.id, e.target.value as ApplicationStatus)}>
                        <option value="pending">Pending</option>
                        <option value="under_review">Under review</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="withdrawn">Withdrawn</option>
                      </select>
                      {a.status !== "approved" && <button onClick={() => approveAndCreateAgreement(a.id)} className="text-xs font-medium text-navy-700 hover:underline">Approve + draft agreement</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No applications found.</div>}
      </div>
    </div>
  );
}

