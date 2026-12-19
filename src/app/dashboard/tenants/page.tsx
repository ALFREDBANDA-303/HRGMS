"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { filterTenants } from "@/services/tenantService";

export default function TenantsPage() {
  const { data } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = filterTenants(data.tenants, q, status);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Management" title="Tenants" description="View tenant profiles, occupancy, and rental history across properties." />
      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search tenants..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="prospective">Prospective</option>
          <option value="former">Former</option>
        </select>
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Tenant</th>
                <th className="py-3 px-4 font-medium">Occupation</th>
                <th className="py-3 px-4 font-medium">Current property</th>
                <th className="py-3 px-4 font-medium">Joined</th>
                <th className="py-3 px-4 font-medium">Status</th>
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
                    <td className="py-3 px-4"><StatusBadge status={t.status} /></td>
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
