"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import type { AgreementStatus } from "@/types";

export default function AgreementsPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);
  const ownerNames = useMemo(() => Object.fromEntries(data.owners.map((o) => [o.id, o.name])), [data.owners]);

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const filtered = data.agreements.filter((a) => {
    const hay = `${a.id} ${propNames[a.propertyId] || ""} ${tenantNames[a.tenantId] || ""}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (status !== "all" && a.status !== status) return false;
    return true;
  });

  const updateStatus = (id: string, next: AgreementStatus) => {
    setData((prev) => {
      const agr = prev.agreements.find((a) => a.id === id);
      return {
        ...prev,
        agreements: prev.agreements.map((a) => a.id === id ? { ...a, status: next, signedAt: next === "active" ? (a.signedAt || new Date().toISOString().slice(0, 10)) : a.signedAt } : a),
        tenants: prev.tenants.map((t) => t.id === agr?.tenantId ? { ...t, currentPropertyId: next === "active" ? (agr?.propertyId ?? t.currentPropertyId) : (next === "terminated" ? null : t.currentPropertyId), status: next === "active" ? "active" : t.status } : t),
        properties: prev.properties.map((p) => p.id === agr?.propertyId ? { ...p, status: next === "active" ? "occupied" : next === "terminated" ? "available" : p.status } : p),
        activities: [{ id: `act-${Date.now()}`, actor: "System Owner", action: `updated agreement ${next.replace(/_/g, " ")}`, target: agr ? `${tenantNames[agr.tenantId] || agr.tenantId} - ${propNames[agr.propertyId] || agr.propertyId}` : id, createdAt: new Date().toISOString(), type: "agreement" }, ...prev.activities],
      };
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Platform Administrator" title="Rental Agreements" description="Create, update, and terminate rental agreements. Activating an agreement assigns the tenant to the property." />
      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><input className="input pl-9" placeholder="Search agreements..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="pending_signature">Pending signature</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="terminated">Terminated</option>
        </select>
      </div>
      <div className="space-y-4">
        {filtered.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-gray-900">{a.id.toUpperCase()}</h3><StatusBadge status={a.status} /></div>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Property:</span> {propNames[a.propertyId] || a.propertyId}</p>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Tenant:</span> {tenantNames[a.tenantId] || a.tenantId}</p>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Owner:</span> {ownerNames[a.ownerId] || a.ownerId}</p>
              </div>
              <div className="text-sm text-gray-700 md:text-right">
                <p><span className="text-gray-500">Rent:</span> <span className="font-semibold text-navy-800">{formatMWK(a.monthlyRentMwK)}</span>/mo</p>
                <p><span className="text-gray-500">Period:</span> {formatDate(a.startDate)} – {formatDate(a.endDate)}</p>
                <div className="mt-2">
                  <select className="text-xs border border-gray-200 rounded px-2 py-1.5 bg-white" value={a.status} onChange={(e) => updateStatus(a.id, e.target.value as AgreementStatus)}>
                    <option value="draft">Draft</option>
                    <option value="pending_signature">Pending signature</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="terminated">Terminated</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4"><p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Key terms</p><ul className="grid gap-1 sm:grid-cols-2">{a.terms.map((t) => <li key={t} className="text-sm text-gray-700">• {t}</li>)}</ul></div>
          </div>
        ))}
        {filtered.length === 0 && <div className="card p-8 text-center text-sm text-gray-500">No agreements found.</div>}
      </div>
    </div>
  );
}

