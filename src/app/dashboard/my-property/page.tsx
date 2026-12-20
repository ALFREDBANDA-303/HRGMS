"use client";

import Link from "next/link";
import Image from "next/image";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMWK } from "@/lib/utils";
import { formatLocation } from "@/services/locationService";

export default function MyPropertyPage() {
  const { currentTenant, data } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;
  const property = data.properties.find((p) => p.id === currentTenant.currentPropertyId);
  const loc = data.locations.find((l) => l.id === property?.locationId);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="My Property" description="View your assigned property details." />
      {!property ? (
        <div className="card p-8 text-center">
          <h3 className="font-semibold text-gray-900">No property assigned yet</h3>
          <p className="text-sm text-gray-600 mt-2">Once your application is approved and an agreement is active, your assigned property will appear here.</p>
          <Link href="/properties" className="btn-primary mt-4 inline-flex">Browse available properties</Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="relative h-64 bg-gray-100">
            <Image src={property.images[0]} alt={property.name} fill className="object-cover" />
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{property.name}</h2>
                <p className="text-sm text-gray-600">{formatLocation(loc)} · {property.address}</p>
              </div>
              <StatusBadge status={property.status} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3 text-sm">
              <div className="rounded-lg bg-gray-50 p-4"><p className="text-gray-500">Monthly rent</p><p className="font-semibold text-navy-800 mt-1">{formatMWK(property.priceMwK)}</p></div>
              <div className="rounded-lg bg-gray-50 p-4"><p className="text-gray-500">Type</p><p className="font-semibold text-gray-900 mt-1">{property.type}</p></div>
              <div className="rounded-lg bg-gray-50 p-4"><p className="text-gray-500">Size</p><p className="font-semibold text-gray-900 mt-1">{property.bedrooms} bed · {property.bathrooms} bath · {property.areaSqm} sqm</p></div>
            </div>
            <p className="text-sm text-gray-700">{property.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
