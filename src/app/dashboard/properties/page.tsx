"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Eye, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMWK } from "@/lib/utils";
import { formatLocation } from "@/services/locationService";
import type { Property, PropertyStatus } from "@/types";

const emptyForm = {
  name: "", description: "", type: "Apartment" as Property["type"], category: "Residential" as Property["category"],
  status: "available" as PropertyStatus, locationId: "loc-1", address: "", priceMwK: 0, bedrooms: 1, bathrooms: 1, areaSqm: 50,
  amenities: "Parking, Security", ownerId: "own-1",
};

export default function DashboardPropertiesPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [region, setRegion] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const locationsById = useMemo(() => Object.fromEntries(data.locations.map((l) => [l.id, l])), [data.locations]);
  const ownersById = useMemo(() => Object.fromEntries(data.owners.map((o) => [o.id, o])), [data.owners]);

  const filtered = data.properties.filter((p) => {
    const loc = locationsById[p.locationId];
    const hay = `${p.name} ${p.address} ${loc?.area || ""} ${loc?.town || ""}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (status !== "all" && p.status !== status) return false;
    if (region !== "all" && loc?.region !== region) return false;
    return true;
  });

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const openNew = () => { setEditingId(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (p: Property) => {
    setEditingId(p.id);
    setForm({
      name: p.name, description: p.description, type: p.type, category: p.category, status: p.status,
      locationId: p.locationId, address: p.address, priceMwK: p.priceMwK, bedrooms: p.bedrooms, bathrooms: p.bathrooms,
      areaSqm: p.areaSqm, amenities: p.amenities.join(", "), ownerId: p.ownerId,
    });
    setShowForm(true);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const amenities = form.amenities.split(",").map((s) => s.trim()).filter(Boolean);
    if (editingId) {
      setData((prev) => ({
        ...prev,
        properties: prev.properties.map((p) => p.id === editingId ? { ...p, ...form, amenities, updatedAt: new Date().toISOString().slice(0, 10) } : p),
        activities: [{ id: `act-${Date.now()}`, actor: "Dashboard User", action: "updated property", target: form.name, createdAt: new Date().toISOString(), type: "property" }, ...prev.activities],
      }));
    } else {
      const id = `prop-${Date.now()}`;
      setData((prev) => ({
        ...prev,
        properties: [...prev.properties, {
          id, ...form, amenities, images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80"],
          managerId: "usr-5", featured: false, createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10),
        }],
        activities: [{ id: `act-${Date.now()}`, actor: "Dashboard User", action: "added new property", target: form.name, createdAt: new Date().toISOString(), type: "property" }, ...prev.activities],
      }));
    }
    setShowForm(false);
  };

  const updateStatus = (id: string, next: PropertyStatus) => {
    setData((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => p.id === id ? { ...p, status: next, updatedAt: new Date().toISOString().slice(0, 10) } : p),
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Management"
        title="Properties"
        description="Manage property listings, availability, pricing, and approvals across all locations."
        action={<button onClick={openNew} className="btn-primary"><Plus className="h-4 w-4" />Add property</button>}
      />

      <div className="card p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input className="input pl-9" placeholder="Search properties..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="maintenance">Maintenance</option>
            <option value="pending_approval">Pending approval</option>
            <option value="inactive">Inactive</option>
          </select>
          <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            <option value="Southern">Southern</option>
            <option value="Central">Central</option>
            <option value="Northern">Northern</option>
          </select>
        </div>
      </div>

      {showForm && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">{editingId ? "Edit property" : "Add new property"}</h2>
            <button onClick={() => setShowForm(false)} className="p-2 rounded hover:bg-gray-100"><X className="h-4 w-4" /></button>
          </div>
          <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="label">Property name *</label>
              <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="label">Description *</label>
              <textarea className="input min-h-[90px]" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Property["type"] })}>
                {["Apartment","House","Townhouse","Commercial","Lodge","Studio"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Property["category"] })}>
                {["Residential","Commercial","Hospitality"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Location</label>
              <select className="input" value={form.locationId} onChange={(e) => setForm({ ...form, locationId: e.target.value })}>
                {data.locations.map((l) => <option key={l.id} value={l.id}>{l.area}, {l.town} ({l.region})</option>)}
              </select>
            </div>
            <div>
              <label className="label">Owner</label>
              <select className="input" value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
                {data.owners.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Address *</label>
              <input className="input" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </div>
            <div>
              <label className="label">Monthly rent (MWK) *</label>
              <input className="input" type="number" min={0} required value={form.priceMwK} onChange={(e) => setForm({ ...form, priceMwK: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Bedrooms</label>
              <input className="input" type="number" min={0} value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Bathrooms</label>
              <input className="input" type="number" min={0} value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Area (sqm)</label>
              <input className="input" type="number" min={0} value={form.areaSqm} onChange={(e) => setForm({ ...form, areaSqm: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PropertyStatus })}>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
                <option value="pending_approval">Pending approval</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label">Amenities (comma separated)</label>
              <input className="input" value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} placeholder="Parking, Security, Water Tank" />
            </div>
            <div className="md:col-span-2 flex gap-3 justify-end pt-2">
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn-primary">{editingId ? "Save changes" : "Add property"}</button>
            </div>
          </form>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Property</th>
                <th className="py-3 px-4 font-medium">Location</th>
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Rent</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => {
                const loc = locationsById[p.locationId];
                const owner = ownersById[p.ownerId];
                return (
                  <tr key={p.id} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.type} · {p.category}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{formatLocation(loc)}</td>
                    <td className="py-3 px-4 text-gray-700">{owner?.name || "—"}</td>
                    <td className="py-3 px-4 text-gray-700">{formatMWK(p.priceMwK)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={p.status} />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <select className="text-xs border border-gray-200 rounded px-2 py-1 bg-white" value={p.status} onChange={(e) => updateStatus(p.id, e.target.value as PropertyStatus)}>
                          <option value="available">Available</option>
                          <option value="occupied">Occupied</option>
                          <option value="maintenance">Maintenance</option>
                          <option value="pending_approval">Pending</option>
                          <option value="inactive">Inactive</option>
                        </select>
                        <button onClick={() => openEdit(p)} className="p-1.5 rounded hover:bg-gray-100 text-gray-600" title="Edit"><Pencil className="h-4 w-4" /></button>
                        <Link href={`/properties/${p.id}`} className="p-1.5 rounded hover:bg-gray-100 text-gray-600" title="View public page"><Eye className="h-4 w-4" /></Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No properties match your filters.</div>}
      </div>
    </div>
  );
}
