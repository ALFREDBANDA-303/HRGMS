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
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const heroImages = [
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80", alt: "Modern executive home in Malawi" },
  { src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80", alt: "Family house with garden" },
  { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=80", alt: "Apartment building exterior" },
  { src: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=80", alt: "Residential property in Lilongwe" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80", alt: "Modern rental home interior and exterior view" },
];

function CountUp({ end, suffix = "", duration = 1200 }: { end: number; suffix?: string; duration?: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, duration]);

  return <>{value}{suffix}</>;
}

export default function HomePage() {
  const { data } = useData();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroImages.length);
    }, 5000); // 5 seconds per slide
    return () => window.clearInterval(id);
  }, []);

  const featured = data.properties.filter((p) => p.featured).slice(0, 3);
  const regions = Array.from(new Set(data.locations.map((l) => l.region)));

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />

      {/* Hero */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((img, i) => (
            <div
              key={img.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === slide ? "opacity-100" : "opacity-0"}`}
              aria-hidden={i !== slide}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" priority={i === 0} />
            </div>
          ))}
          {/* Overlay for text readability (kept lighter so images remain visible) */}
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        </div>

        <div className="relative container-page py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 mb-5 animate-fade-up">
              <MapPin className="h-3.5 w-3.5" /> Trusted property rentals across Malawi
            </p>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight animate-fade-up anim-delay-100">
              Find and manage rental properties with confidence.
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-100 max-w-xl leading-relaxed animate-fade-up anim-delay-200">
              HRGMS connects property owners, tenants, and managers on one professional platform — from Blantyre to Lilongwe, Zomba, Mzuzu, and beyond.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up anim-delay-300">
              <Link href="/properties" className="btn-primary bg-white text-navy-900 hover:bg-gray-100">
                Browse Properties <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/register" className="btn border border-white/30 text-white hover:bg-white/10">
                Register as Tenant
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md animate-fade-up anim-delay-400">
              <div><p className="text-2xl font-semibold text-white"><CountUp end={data.properties.length} suffix="+" /></p><p className="text-xs text-gray-200 mt-1">Listed properties</p></div>
              <div><p className="text-2xl font-semibold text-white"><CountUp end={regions.length} /></p><p className="text-xs text-gray-200 mt-1">Regions covered</p></div>
              <div><p className="text-2xl font-semibold text-white"><CountUp end={data.owners.length} suffix="+" /></p><p className="text-xs text-gray-200 mt-1">Property owners</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="container-page py-14">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">Why HRGMS</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Built for the Malawi rental market</h2>
            <p className="mt-3 text-gray-600">A single platform for property discovery, tenant management, and rental operations across every region.</p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Building2, title: "Centralized property management", desc: "Manage listings, availability, and property details across multiple locations from one dashboard." },
            { icon: ShieldCheck, title: "Transparent rental process", desc: "Track applications, agreements, and payments with clear statuses and documented records." },
            { icon: Users, title: "Built for every stakeholder", desc: "Dedicated experiences for the System Owner and tenants, with clear workflows and records." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="card p-6 h-full">
                <div className="h-11 w-11 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured properties */}
      <section className="bg-white border-y border-gray-200 py-14">
        <div className="container-page">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">Featured listings</p>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Properties you can trust</h2>
                <p className="mt-2 text-gray-600">Hand-picked listings from verified owners across Malawi.</p>
              </div>
              <Link href="/properties" className="hidden sm:inline-flex btn-secondary">View all <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p, i) => {
              const loc = data.locations.find((l) => l.id === p.locationId);
              return (
                <Reveal key={p.id} delay={i * 100}>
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
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-lg font-semibold text-navy-800">{formatMWK(p.priceMwK)}<span className="text-xs font-normal text-gray-500">/month</span></p>
                      <p className="text-xs text-gray-500">{p.bedrooms > 0 ? `${p.bedrooms} bed · ` : ""}{p.bathrooms} bath</p>
                    </div>
                  </div>
                </Link>
                </Reveal>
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
          <Reveal>
          <div>
            <p className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-2">How it works</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">A clear path from search to move-in</h2>
            <p className="mt-3 text-gray-600">Whether you are a tenant looking for a home or an owner listing a property, HRGMS keeps every step organized.</p>
            <div className="mt-8 space-y-5">
              {[
                { icon: Search, title: "Search by location and preference", desc: "Filter properties by region, district, town, type, and budget." },
                { icon: Home, title: "Apply and review with confidence", desc: "Submit rental applications and track their status in one place." },
                { icon: Banknote, title: "Manage rentals and payments", desc: "The System Owner and tenants track agreements, collections, and maintenance transparently." },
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
          </Reveal>
          <Reveal delay={150}>
          <div className="card p-6 md:p-8 bg-navy-50 border-navy-100">
            <h3 className="text-lg font-semibold text-navy-900">For property owners</h3>
            <p className="mt-2 text-sm text-gray-700">List your property, reach verified tenants, and track your rental income across locations.</p>
            <ul className="mt-5 space-y-3">
              {["Register as a property owner", "List residential or commercial properties", "Review tenant applications", "Track rent and maintenance records"].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />{item}</li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary mt-6">List your property <ArrowRight className="h-4 w-4" /></Link>
          </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-800 text-white">
        <Reveal>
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
        </Reveal>
      </section>

      <PublicFooter />
    </div>
  );
}
