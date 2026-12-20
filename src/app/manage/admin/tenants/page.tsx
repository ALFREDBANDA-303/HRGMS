"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { getPropertyById } from "@/services/propertyService";
import { formatLocation, getLocationById } from "@/services/locationService";

export default function AdminTenantsPage() {
  const { data } = useData();
  const tenants = data.tenants;
  const approved = tenants.filter((t) => t.registrationStatus === "approved").length;
  const pending = tenants.filter((t) => t.registrationStatus === "pending_review").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Tenant Users"
        description="View all tenant users registered on the platform. This is an oversight view for platform administration."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-gray-500">Total tenant users</p><p className="text-2xl font-semibold text-gray-900 mt-1">{tenants.length}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Approved</p><p className="text-2xl font-semibold text-green-700 mt-1">{approved}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Pending review</p><p className="text-2xl font-semibold text-amber-700 mt-1">{pending}</p></div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">All tenant users</h2>
          <p className="text-sm text-gray-500">Read-only platform oversight list (demo).</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Tenant</th>
                <th className="py-3 px-4 font-medium">Contact</th>
                <th className="py-3 px-4 font-medium">Registration</th>
                <th className="py-3 px-4 font-medium">Assigned property</th>
                <th className="py-3 px-4 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tenants.map((t) => {
                const property = t.currentPropertyId ? getPropertyById(data.properties, t.currentPropertyId) : undefined;
                const loc = property ? getLocationById(data.locations, property.locationId) : undefined;
                return (
                  <tr key={t.id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.occupation || "—"}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      <p>{t.email}</p>
                      <p className="text-xs text-gray-500">{t.phone}</p>
                    </td>
                    <td className="py-3 px-4"><StatusBadge status={t.registrationStatus} /></td>
                    <td className="py-3 px-4 text-gray-700">
                      {property ? (
                        <div>
                          <p className="font-medium text-gray-900">{property.name}</p>
                          <p className="text-xs text-gray-500">{formatLocation(loc)}</p>
                        </div>
                      ) : (
                        <span className="text-gray-400">Not assigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-gray-700">{formatDate(t.joinedAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {tenants.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No tenant users found.</div>}
      </div>
    </div>
  );
}
