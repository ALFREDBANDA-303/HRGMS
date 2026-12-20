"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { MapPin } from "lucide-react";

export default function DashboardLocationsPage() {
  const { data, role } = useData();
  const grouped = data.locations.reduce<Record<string, typeof data.locations>>((acc, l) => {
    acc[l.region] = acc[l.region] || [];
    acc[l.region].push(l);
    return acc;
  }, {});

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Management" title="Locations" description="Manage the location hierarchy used across properties: Country → Region → District → Town → Area." />
      <div className="card p-5">
        <p className="text-sm text-gray-700"><span className="font-medium text-gray-900">Supported structure:</span> Malawi → Region → District → Town → Area → Property</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {["Southern", "Central", "Northern"].map((region) => {
          const items = grouped[region] || [];
          const propCount = data.properties.filter((p) => items.some((l) => l.id === p.locationId)).length;
          return (
            <div key={region} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center"><MapPin className="h-4 w-4" /></div>
                  <div>
                    <h2 className="font-semibold text-gray-900">{region} Region</h2>
                    <p className="text-xs text-gray-500">{propCount} properties</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {items.map((l) => {
                  const count = data.properties.filter((p) => p.locationId === l.id).length;
                  return (
                    <div key={l.id} className="border border-gray-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-900">{l.area}</p>
                      <p className="text-xs text-gray-500">{l.town}, {l.district}</p>
                      <p className="text-xs text-gray-600 mt-1">{count} {count === 1 ? "property" : "properties"}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200"><h2 className="font-semibold text-gray-900">All locations</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Country</th>
                <th className="py-3 px-4 font-medium">Region</th>
                <th className="py-3 px-4 font-medium">District</th>
                <th className="py-3 px-4 font-medium">Town</th>
                <th className="py-3 px-4 font-medium">Area</th>
                <th className="py-3 px-4 font-medium">Properties</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.locations.map((l) => (
                <tr key={l.id}>
                  <td className="py-3 px-4 text-gray-700">{l.country}</td>
                  <td className="py-3 px-4 text-gray-700">{l.region}</td>
                  <td className="py-3 px-4 text-gray-700">{l.district}</td>
                  <td className="py-3 px-4 text-gray-700">{l.town}</td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{l.area}</td>
                  <td className="py-3 px-4 text-gray-700">{data.properties.filter((p) => p.locationId === l.id).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
