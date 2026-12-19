"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import { filterAgreements } from "@/services/agreementService";

export default function AgreementsPage() {
  const { data } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);
  const ownerNames = useMemo(() => Object.fromEntries(data.owners.map((o) => [o.id, o.name])), [data.owners]);
  const filtered = filterAgreements(data.agreements, q, status, propNames, tenantNames);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Operations" title="Rental Agreements" description="Track lease agreements, terms, commencement and expiry dates." />
      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search agreements..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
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
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{a.id.toUpperCase()}</h3>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Property:</span> {propNames[a.propertyId] || a.propertyId}</p>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Tenant:</span> {tenantNames[a.tenantId] || a.tenantId}</p>
                <p className="text-sm text-gray-700"><span className="text-gray-500">Owner:</span> {ownerNames[a.ownerId] || a.ownerId}</p>
              </div>
              <div className="text-sm text-gray-700 md:text-right">
                <p><span className="text-gray-500">Rent:</span> <span className="font-semibold text-navy-800">{formatMWK(a.monthlyRentMwK)}</span>/mo</p>
                <p><span className="text-gray-500">Deposit:</span> {formatMWK(a.depositMwK)}</p>
                <p><span className="text-gray-500">Period:</span> {formatDate(a.startDate)} – {formatDate(a.endDate)}</p>
                <p><span className="text-gray-500">Due day:</span> {a.paymentDueDay} of each month</p>
              </div>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Key terms</p>
              <ul className="grid gap-1 sm:grid-cols-2">
                {a.terms.map((t) => <li key={t} className="text-sm text-gray-700">• {t}</li>)}
              </ul>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="card p-8 text-center text-sm text-gray-500">No agreements found.</div>}
      </div>
    </div>
  );
}
