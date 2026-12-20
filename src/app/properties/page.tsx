"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Search, SlidersHorizontal, BedDouble, Bath, Maximize } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { useData } from "@/context/DataContext";
import { formatMWK } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { formatLocation } from "@/services/locationService";
import { filterProperties, sortProperties } from "@/services/propertyService";
import { Reveal } from "@/components/ui/Reveal";

function PropertiesContent() {
  const { data } = useData();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [region, setRegion] = useState(searchParams.get("region") || "all");
  const [type, setType] = useState(searchParams.get("type") || "all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    setQ(searchParams.get("q") || "");
    setRegion(searchParams.get("region") || "all");
    setType(searchParams.get("type") || "all");
  }, [searchParams]);

  const locationsById = useMemo(() => Object.fromEntries(data.locations.map((l) => [l.id, l])), [data.locations]);
  const regions = Array.from(new Set(data.locations.map((l) => l.region)));
  const types = Array.from(new Set(data.properties.map((p) => p.type)));

  const filtered = useMemo(() => {
    const base = filterProperties(
      data.properties,
      { q, region, type, status: status as never, maxPrice: maxPrice ? Number(maxPrice) : undefined },
      locationsById
    );
    return sortProperties(base, sort);
  }, [data.properties, q, region, type, status, maxPrice, sort, locationsById]);

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="bg-navy-900 text-white py-10">
        <div className="container-page">
          <p className="text-sm text-gray-300 mb-2">Find your next property</p>
          <h1 className="text-3xl font-semibold text-white">Property Listings</h1>
          <p className="mt-2 text-gray-300 max-w-2xl">Browse available rentals across Malawi. Filter by region, type, and budget to find the right fit.</p>
        </div>
      </div>

      <div className="container-page py-8 animate-fade-up">
        <div className="card p-4 md:p-5 mb-6">
          <div className="flex items-center gap-2 mb-4 text-sm font-medium text-gray-700"><SlidersHorizontal className="h-4 w-4" />Search & filters</div>
          <div className="grid gap-3 md:grid-cols-5">
            <div className="md:col-span-2">
              <label className="label">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input className="input pl-9" placeholder="Name, area, or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Region</label>
              <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="all">All regions</option>
                {regions.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">All types</option>
                {types.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Sort by</label>
              <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-5 mt-3">
            <div>
              <label className="label">Status</label>
              <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">Any status</option>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
                <option value="pending_approval">Pending approval</option>
              </select>
            </div>
            <div>
              <label className="label">Max price (MWK)</label>
              <input className="input" type="number" placeholder="e.g. 1000000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
            <div className="flex items-end">
              <button className="btn-secondary w-full" onClick={() => { setQ(""); setRegion("all"); setType("all"); setStatus("all"); setSort("newest"); setMaxPrice(""); }}>Clear filters</button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">Showing <span className="font-medium text-gray-900">{filtered.length}</span> {filtered.length === 1 ? "property" : "properties"}</p>
        </div>

        {filtered.length === 0 ? (
          <div className="card p-10 text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-3"><Search className="h-5 w-5 text-gray-400" /></div>
            <h3 className="font-semibold text-gray-900">No properties found</h3>
            <p className="text-sm text-gray-600 mt-1">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => {
              const loc = locationsById[p.locationId];
              return (
                <Reveal key={p.id} delay={(i % 6) * 80}>
                  <Link href={`/properties/${p.id}`} className="card overflow-hidden group hover:shadow-md transition-shadow block h-full">
                    <div className="relative h-52 bg-gray-100">
                      <Image src={p.images[0]} alt={p.name} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                      <div className="absolute top-3 left-3"><StatusBadge status={p.status} className="bg-white/95" /></div>
                      <div className="absolute top-3 right-3"><span className="badge bg-navy-800 text-white">{p.type}</span></div>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-1"><MapPin className="h-3.5 w-3.5" />{formatLocation(loc)}</p>
                      <h3 className="font-semibold text-gray-900 group-hover:text-navy-700 transition-colors">{p.name}</h3>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">{p.description}</p>
                      <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
                        {p.bedrooms > 0 && <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{p.bedrooms} bed</span>}
                        <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.bathrooms} bath</span>
                        <span className="inline-flex items-center gap-1"><Maximize className="h-3.5 w-3.5" />{p.areaSqm} sqm</span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <p className="text-lg font-semibold text-navy-800">{formatMWK(p.priceMwK)}<span className="text-xs font-normal text-gray-500">/month</span></p>
                        <span className="text-sm font-medium text-navy-700">View details →</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
      <PublicFooter />
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f7fa]"><PublicHeader /><div className="container-page py-20 text-center text-gray-500">Loading properties...</div><PublicFooter /></div>}>
      <PropertiesContent />
    </Suspense>
  );
}

