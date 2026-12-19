"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { MapPin, BedDouble, Bath, Maximize, ArrowLeft, CheckCircle2, Calendar, Building2, Phone, Mail } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { useData } from "@/context/DataContext";
import { formatMWK, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";
import { formatLocation } from "@/services/locationService";

export default function PropertyDetailPage() {
  const params = useParams<{ id: string }>();
  const { data } = useData();
  const property = data.properties.find((p) => p.id === params.id);
  const [activeImage, setActiveImage] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen bg-[#f5f7fa]">
        <PublicHeader />
        <div className="container-page py-20 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Property not found</h1>
          <p className="mt-2 text-gray-600">The property you are looking for does not exist or may have been removed.</p>
          <Link href="/properties" className="btn-primary mt-6 inline-flex">Back to properties</Link>
        </div>
        <PublicFooter />
      </div>
    );
  }

  const loc = data.locations.find((l) => l.id === property.locationId);
  const owner = data.owners.find((o) => o.id === property.ownerId);
  const similar = data.properties.filter((p) => p.id !== property.id && (p.locationId === property.locationId || p.type === property.type)).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="container-page py-8">
        <Link href="/properties" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-navy-700 mb-4">
          <ArrowLeft className="h-4 w-4" /> Back to properties
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="card overflow-hidden">
              <div className="relative h-[320px] md:h-[440px] bg-gray-100">
                <Image src={property.images[activeImage] || property.images[0]} alt={property.name} fill className="object-cover" priority />
                <div className="absolute top-4 left-4 flex gap-2">
                  <StatusBadge status={property.status} className="bg-white/95" />
                  <span className="badge bg-navy-800 text-white">{property.category}</span>
                </div>
              </div>
              {property.images.length > 1 && (
                <div className="p-3 flex gap-3 overflow-x-auto bg-white">
                  {property.images.map((img, idx) => (
                    <button key={img} onClick={() => setActiveImage(idx)} className={`relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden border-2 ${idx === activeImage ? "border-navy-700" : "border-transparent hover:border-gray-300"}`}>
                      <Image src={img} alt={`${property.name} ${idx + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-1"><MapPin className="h-4 w-4" />{formatLocation(loc)}</p>
                  <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">{property.name}</h1>
                  <p className="text-sm text-gray-500 mt-1">{property.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-navy-800">{formatMWK(property.priceMwK)}</p>
                  <p className="text-sm text-gray-500">per month</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-1"><BedDouble className="h-4 w-4" />Bedrooms</div>
                  <p className="font-semibold text-gray-900">{property.bedrooms > 0 ? property.bedrooms : "—"}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-1"><Bath className="h-4 w-4" />Bathrooms</div>
                  <p className="font-semibold text-gray-900">{property.bathrooms}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-1"><Maximize className="h-4 w-4" />Area</div>
                  <p className="font-semibold text-gray-900">{property.areaSqm} sqm</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-1"><Building2 className="h-4 w-4" />Type</div>
                  <p className="font-semibold text-gray-900">{property.type}</p>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />{a}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-sm text-gray-500 flex flex-wrap gap-4">
                <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />Listed {formatDate(property.createdAt)}</span>
                <span>Property ID: {property.id.toUpperCase()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900">Interested in this property?</h3>
              <p className="text-sm text-gray-600 mt-1">Send an enquiry or apply to rent this property. Our team will follow up.</p>
              {property.status === "available" ? (
                <div className="mt-4 space-y-3">
                  <Link href={`/register?intent=tenant&property=${property.id}`} className="btn-primary w-full">Apply to rent</Link>
                  <button onClick={() => setInquirySent(true)} className="btn-secondary w-full">Send enquiry</button>
                  {inquirySent && <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">Thank you — your enquiry has been recorded (demo). Our team will contact you.</p>}
                </div>
              ) : (
                <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
                  This property is currently <span className="font-medium">{property.status.replace(/_/g, " ")}</span>. You can still send an enquiry.
                  <button onClick={() => setInquirySent(true)} className="btn-secondary w-full mt-3 bg-white">Send enquiry</button>
                  {inquirySent && <p className="text-sm text-green-700 mt-2">Enquiry recorded (demo).</p>}
                </div>
              )}
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Listed by</h3>
              <p className="font-medium text-gray-900">{owner?.name || "Property Owner"}</p>
              <p className="text-sm text-gray-500 mt-0.5">{owner?.type === "registered" ? "Registered owner" : "Property owner"} · {owner?.verificationStatus === "verified" ? "Verified" : "Verification pending"}</p>
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-gray-400" />{owner?.phone || "—"}</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-gray-400" />{owner?.email || "—"}</div>
              </div>
              <p className="mt-4 text-xs text-gray-500">Contact details shown for demo purposes.</p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
              <div className="text-sm text-gray-700 space-y-1">
                <p><span className="text-gray-500">Area:</span> {loc?.area}</p>
                <p><span className="text-gray-500">Town:</span> {loc?.town}</p>
                <p><span className="text-gray-500">District:</span> {loc?.district}</p>
                <p><span className="text-gray-500">Region:</span> {loc?.region} Region</p>
                <p><span className="text-gray-500">Country:</span> {loc?.country}</p>
              </div>
            </div>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Similar properties</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {similar.map((p) => {
                const l = data.locations.find((x) => x.id === p.locationId);
                return (
                  <Link key={p.id} href={`/properties/${p.id}`} className="card overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="relative h-44 bg-gray-100">
                      <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{formatLocation(l)}</p>
                      <h3 className="font-semibold text-gray-900 mt-1 group-hover:text-navy-700">{p.name}</h3>
                      <p className="text-navy-800 font-semibold mt-2">{formatMWK(p.priceMwK)}<span className="text-xs font-normal text-gray-500">/mo</span></p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <PublicFooter />
    </div>
  );
}
