"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import { filterApplications } from "@/services/applicationService";
import type { ApplicationStatus } from "@/types";

export default function ApplicationsPage() {
  const { data, setData } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);
  const filtered = filterApplications(data.applications, q, status, propNames, tenantNames);

  const updateStatus = (id: string, next: ApplicationStatus) => {
    setData((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => a.id === id ? { ...a, status: next, updatedAt: new Date().toISOString().slice(0, 10) } : a),
      activities: [{ id: `act-${Date.now()}`, actor: "Dashboard User", action: `marked application ${next}`, target: id.toUpperCase(), createdAt: new Date().toISOString(), type: "application" }, ...prev.activities],
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Operations" title="Rental Applications" description="Review, approve, or reject tenant rental applications." />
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
                <th className="py-3 px-4 font-medium">Action</th>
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
                    <select className="text-xs border border-gray-200 rounded px-2 py-1 bg-white" value={a.status} onChange={(e) => updateStatus(a.id, e.target.value as ApplicationStatus)}>
                      <option value="pending">Pending</option>
                      <option value="under_review">Under review</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="withdrawn">Withdrawn</option>
                    </select>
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
