"use client";

import Link from "next/link";
import { MapPin, ChevronRight, Building2 } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { useData } from "@/context/DataContext";
import { formatMWK } from "@/lib/utils";

export default function LocationsPage() {
  const { data } = useData();

  // Group by region -> district -> town -> areas
  const tree = data.locations.reduce<Record<string, Record<string, Record<string, string[]>>>>((acc, loc) => {
    acc[loc.region] = acc[loc.region] || {};
    acc[loc.region][loc.district] = acc[loc.region][loc.district] || {};
    acc[loc.region][loc.district][loc.town] = acc[loc.region][loc.district][loc.town] || [];
    if (!acc[loc.region][loc.district][loc.town].includes(loc.area)) acc[loc.region][loc.district][loc.town].push(loc.area);
    return acc;
  }, {});

  const regionOrder = ["Southern", "Central", "Northern"];

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="bg-navy-900 text-white py-10">
        <div className="container-page animate-fade-up">
          <p className="text-sm text-gray-300 mb-2">Explore by location</p>
          <h1 className="text-3xl font-semibold text-white">Locations Across Malawi</h1>
          <p className="mt-2 text-gray-300 max-w-2xl">Browse properties by region, district, town, and area. HRGMS supports the full Malawi location hierarchy.</p>
        </div>
      </div>

      <div className="container-page animate-fade-up py-10 space-y-8">
        <div className="card p-5">
          <p className="text-sm text-gray-700"><span className="font-medium text-gray-900">Hierarchy:</span> Country → Region → District → Town → Area → Property</p>
        </div>

        {regionOrder.filter((r) => tree[r]).map((region) => {
          const regionLocIds = data.locations.filter((l) => l.region === region).map((l) => l.id);
          const regionProps = data.properties.filter((p) => regionLocIds.includes(p.locationId));
          return (
            <section key={region} className="card overflow-hidden">
              <div className="px-6 py-5 bg-navy-50 border-b border-navy-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-navy-900">{region} Region</h2>
                  <p className="text-sm text-gray-600 mt-1">{regionProps.length} {regionProps.length === 1 ? "property" : "properties"} listed in this region</p>
                </div>
                <Link href={`/properties?region=${encodeURIComponent(region)}`} className="btn-secondary bg-white">View properties <ChevronRight className="h-4 w-4" /></Link>
              </div>
              <div className="p-6 grid gap-6 md:grid-cols-2">
                {Object.entries(tree[region]).map(([district, towns]) => (
                  <div key={district} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="h-4 w-4 text-navy-700" />
                      <h3 className="font-semibold text-gray-900">{district} District</h3>
                    </div>
                    <div className="space-y-3">
                      {Object.entries(towns).map(([town, areas]) => {
                        const townLocIds = data.locations.filter((l) => l.town === town).map((l) => l.id);
                        const count = data.properties.filter((p) => townLocIds.includes(p.locationId)).length;
                        return (
                          <div key={town} className="pl-6">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-medium text-gray-800">{town}</p>
                              <span className="text-xs text-gray-500">{count} {count === 1 ? "property" : "properties"}</span>
                            </div>
                            <div className="mt-1 flex flex-wrap gap-2">
                              {areas.map((area) => {
                                const loc = data.locations.find((l) => l.area === area && l.town === town);
                                const areaCount = data.properties.filter((p) => p.locationId === loc?.id).length;
                                return (
                                  <Link key={area} href={`/properties?region=${encodeURIComponent(region)}`} className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700 hover:bg-navy-50 hover:text-navy-800">
                                    {area} <span className="text-gray-400">({areaCount})</span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Available properties by location</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.properties.filter((p) => p.status === "available").map((p) => {
              const loc = data.locations.find((l) => l.id === p.locationId);
              return (
                <Link key={p.id} href={`/properties/${p.id}`} className="card p-4 hover:shadow-md transition-shadow flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center flex-shrink-0"><Building2 className="h-5 w-5" /></div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{p.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{loc?.area}, {loc?.town} · {loc?.region}</p>
                    <p className="text-sm font-semibold text-navy-800 mt-1">{formatMWK(p.priceMwK)}/mo</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
      <PublicFooter />
    </div>
  );
}

