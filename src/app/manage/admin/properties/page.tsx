"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMWK } from "@/lib/utils";
import { formatLocation, getLocationById } from "@/services/locationService";

export default function AdminPropertiesPage() {
  const { data } = useData();
  const properties = data.properties;
  const available = properties.filter((p) => p.status === "available").length;
  const occupied = properties.filter((p) => p.status === "occupied").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Properties"
        description="Platform-wide view of all properties listed by registered property owners."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-gray-500">Total properties</p><p className="text-2xl font-semibold text-gray-900 mt-1">{properties.length}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Available</p><p className="text-2xl font-semibold text-green-700 mt-1">{available}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Occupied</p><p className="text-2xl font-semibold text-navy-800 mt-1">{occupied}</p></div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">All listed properties</h2>
          <p className="text-sm text-gray-500">Oversight view across all owners and locations (demo).</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Property</th>
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Location</th>
                <th className="py-3 px-4 font-medium">Rent</th>
                <th className="py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {properties.map((p) => {
                const owner = data.owners.find((o) => o.id === p.ownerId);
                const loc = getLocationById(data.locations, p.locationId);
                return (
                  <tr key={p.id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.type} • {p.bedrooms} bed / {p.bathrooms} bath</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{owner?.name || "—"}</td>
                    <td className="py-3 px-4 text-gray-700">{formatLocation(loc)}</td>
                    <td className="py-3 px-4 text-gray-700">{formatMWK(p.priceMwK)}<span className="text-xs text-gray-500">/mo</span></td>
                    <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {properties.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No properties found.</div>}
      </div>
    </div>
  );
}
