"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMWK } from "@/lib/utils";
import { formatLocation } from "@/services/locationService";

export default function OwnerPropertiesPage() {
  const { data, currentUser } = useData();
  const owner = data.owners.find((o) => o.email.toLowerCase() === currentUser.email.toLowerCase());
  const myProps = data.properties.filter((p) => owner?.propertyIds.includes(p.id));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Property Owner" title="My Properties" description="Properties registered under your account." />
      <div className="grid gap-4 md:grid-cols-2">
        {myProps.map((p) => {
          const loc = data.locations.find((l) => l.id === p.locationId);
          return (
            <div key={p.id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{p.name}</h3>
                  <p className="text-sm text-gray-500">{formatLocation(loc)}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-gray-500">Rent</p><p className="font-medium text-gray-900">{formatMWK(p.priceMwK)}/mo</p></div>
                <div><p className="text-gray-500">Type</p><p className="font-medium text-gray-900">{p.type}</p></div>
              </div>
            </div>
          );
        })}
        {myProps.length === 0 && <div className="card p-8 text-sm text-gray-500">No properties found for this owner account.</div>}
      </div>
    </div>
  );
}
