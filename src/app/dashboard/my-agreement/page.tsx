"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";

export default function MyAgreementPage() {
  const { currentTenant, data } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;
  const agreements = data.agreements.filter((a) => a.tenantId === currentTenant.id);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="My Rental Agreement" description="View your rental agreement details, dates, and terms." />
      {agreements.length === 0 ? (
        <div className="card p-8 text-center text-sm text-gray-600">No rental agreement found yet. Your agreement will appear here after approval and activation by the System Owner.</div>
      ) : agreements.map((a) => {
        const prop = data.properties.find((p) => p.id === a.propertyId);
        const owner = data.owners.find((o) => o.id === a.ownerId);
        return (
          <div key={a.id} className="card p-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h2 className="font-semibold text-gray-900">{prop?.name || a.propertyId}</h2>
                <p className="text-sm text-gray-600">Agreement {a.id.toUpperCase()} · Owner: {owner?.name || "—"}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
              <div><p className="text-gray-500">Monthly rent</p><p className="font-semibold text-gray-900">{formatMWK(a.monthlyRentMwK)}</p></div>
              <div><p className="text-gray-500">Deposit</p><p className="font-semibold text-gray-900">{formatMWK(a.depositMwK)}</p></div>
              <div><p className="text-gray-500">Start date</p><p className="font-semibold text-gray-900">{formatDate(a.startDate)}</p></div>
              <div><p className="text-gray-500">End date</p><p className="font-semibold text-gray-900">{formatDate(a.endDate)}</p></div>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Terms</p>
              <ul className="space-y-1 text-sm text-gray-700">{a.terms.map((t) => <li key={t}>• {t}</li>)}</ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
