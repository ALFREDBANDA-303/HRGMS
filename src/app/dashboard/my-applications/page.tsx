"use client";

import Link from "next/link";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function MyApplicationsPage() {
  const { currentTenant, data } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;
  const apps = data.applications.filter((a) => a.tenantId === currentTenant.id).sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="My Applications" description="Track your rental applications and their status." action={<Link href="/properties" className="btn-primary">Browse properties</Link>} />
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Application</th><th className="py-3 px-4 font-medium">Property</th><th className="py-3 px-4 font-medium">Submitted</th><th className="py-3 px-4 font-medium">Move-in</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {apps.map((a) => {
                const prop = data.properties.find((p) => p.id === a.propertyId);
                return (
                  <tr key={a.id}>
                    <td className="py-3 px-4 font-medium text-gray-900">{a.id.toUpperCase()}</td>
                    <td className="py-3 px-4 text-gray-700">{prop?.name || a.propertyId}</td>
                    <td className="py-3 px-4 text-gray-700">{formatDate(a.submittedAt)}</td>
                    <td className="py-3 px-4 text-gray-700">{formatDate(a.moveInDate)}</td>
                    <td className="py-3 px-4"><StatusBadge status={a.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {apps.length === 0 && <div className="p-8 text-center text-sm text-gray-500">You have no applications yet.</div>}
      </div>
    </div>
  );
}
