"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, MapPin, ShieldCheck, Users, Search, Home, Banknote, CheckCircle2 } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { useData } from "@/context/DataContext";
import { formatMWK } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { formatLocation } from "@/services/locationService";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data } = useData();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [type, setType] = useState("all");

  const featured = data.properties.filter((p) => p.featured).slice(0, 3);
  const regions = Array.from(new Set(data.locations.map((l) => l.region)));
  const types = Array.from(new Set(data.properties.map((p) => p.type)));

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (region !== "all") params.set("region", region);
    if (type !== "all") params.set("type", type);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />

      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80" alt="Modern property in Malawi" fill className="object-cover opacity-25" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
        </div>
        <div className="relative container-page py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/20 mb-5">
              <MapPin className="h-3.5 w-3.5" /> Trusted property rentals across Malawi
            </p>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
              Find and manage rental properties with confidence.
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-200 max-w-xl leading-relaxed">
              HRGMS connects property owners, tenants, and managers on one professional platform — from Blantyre to Lilongwe, Zomba, Mzuzu, and beyond.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/properties" className="btn-primary bg-white text-navy-900 hover:bg-gray-100">
                Browse Properties <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/register" className="btn border border-white/30 text-white hover:bg-white/10">
                List Your Property
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div><p className="text-2xl font-semibold text-white">{data.properties.length}+</p><p className="text-xs text-gray-300 mt-1">Listed properties</p></div>
              <div><p className="text-2xl font-semibold text-white">{regions.length}</p><p className="text-xs text-gray-300 mt-1">Regions covered</p></div>
              <div><p className="text-2xl font-semibold text-white">{data.owners.length}+</p><p className="text-xs text-gray-300 mt-1">Property owners</p></div>
            </div>
          </div>

          {/* Search card */}
          <form onSubmit={onSearch} className="mt-10 bg-white rounded-xl shadow-lg p-4 md:p-5 grid gap-3 md:grid-cols-4 items-end">
            <div className="md:col-span-1">
              <label className="label">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input className="input pl-9" placeholder="Property, area, or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Region</label>
              <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="all">All regions</option>
                {regions.map((r) => <option key={r} value={r}>{r} Region</option>)}
              </select>
            </div>
            <div>
              <label className="label">Property type</label>
              <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">All types</option>
                {types.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <button type="submit" className="btn-primary w-full h-[42px]">
              <Search className="h-4 w-4" /> Search properties
            </button>
          </form>
        </div>
      </section>

      {/* Value props */}
      <section className="container-page py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">Why HRGMS</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Built for the Malawi rental market</h2>
          <p className="mt-3 text-gray-600">A single platform for property discovery, tenant management, and rental operations across every region.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Building2, title: "Centralized property management", desc: "Manage listings, availability, and property details across multiple locations from one dashboard." },
            { icon: ShieldCheck, title: "Transparent rental process", desc: "Track applications, agreements, and payments with clear statuses and documented records." },
            { icon: Users, title: "Built for every stakeholder", desc: "Dedicated experiences for administrators, property owners, tenants, and property managers." },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <div className="h-11 w-11 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured properties */}
      <section className="bg-white border-y border-gray-200 py-14">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">Featured listings</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Properties you can trust</h2>
              <p className="mt-2 text-gray-600">Hand-picked listings from verified owners across Malawi.</p>
            </div>
            <Link href="/properties" className="hidden sm:inline-flex btn-secondary">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p) => {
              const loc = data.locations.find((l) => l.id === p.locationId);
              return (
                <Link key={p.id} href={`/properties/${p.id}`} className="card overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="relative h-52 bg-gray-100">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                    <div className="absolute top-3 left-3"><StatusBadge status={p.status} className="bg-white/95" /></div>
                    <div className="absolute top-3 right-3"><span className="badge bg-navy-800 text-white">{p.type}</span></div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 flex items-center gap-1 mb-1"><MapPin className="h-3.5 w-3.5" />{formatLocation(loc)}</p>
                    <h3 className="font-semibold text-gray-900 group-hover:text-navy-700 transition-colors">{p.name}</h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{p.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-lg font-semibold text-navy-800">{formatMWK(p.priceMwK)}<span className="text-xs font-normal text-gray-500">/month</span></p>
                      <p className="text-xs text-gray-500">{p.bedrooms > 0 ? `${p.bedrooms} bed · ` : ""}{p.bathrooms} bath</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 sm:hidden">
            <Link href="/properties" className="btn-secondary w-full">View all properties</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">How it works</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">A clear path from search to move-in</h2>
            <p className="mt-3 text-gray-600">Whether you are a tenant looking for a home or an owner listing a property, HRGMS keeps every step organized.</p>
            <div className="mt-8 space-y-5">
              {[
                { icon: Search, title: "Search by location and preference", desc: "Filter properties by region, district, town, type, and budget." },
                { icon: Home, title: "Apply and review with confidence", desc: "Submit rental applications and track their status in one place." },
                { icon: Banknote, title: "Manage rentals and payments", desc: "Owners and managers track agreements, collections, and maintenance transparently." },
              ].map((s, i) => (
                <div key={s.title} className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-navy-700 text-white text-sm font-semibold">{i + 1}</div>
                  <div>
                    <h3 className="font-medium text-gray-900">{s.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6 md:p-8 bg-navy-50 border-navy-100">
            <h3 className="text-lg font-semibold text-navy-900">For property owners</h3>
            <p className="mt-2 text-sm text-gray-700">List your property, reach verified tenants, and track your rental income across locations.</p>
            <ul className="mt-5 space-y-3">
              {["Register as a property owner", "List residential or commercial properties", "Review tenant applications", "Track rent and maintenance records"].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />{item}</li>
              ))}
            </ul>
            <Link href="/register" className="btn-primary mt-6">Register as an owner <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-800 text-white">
        <div className="container-page py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">Ready to manage your rentals the professional way?</h2>
            <p className="mt-2 text-gray-200">Join HRGMS and bring clarity to property rental management in Malawi.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/properties" className="btn bg-white text-navy-900 hover:bg-gray-100">Find a property</Link>
            <Link href="/contact" className="btn border border-white/30 text-white hover:bg-white/10">Talk to us</Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
