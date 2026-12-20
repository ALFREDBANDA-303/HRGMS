"use client";

import { useMemo, useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatMWK } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#1e3a5f", "#3a6690", "#5a86b0", "#d97706", "#16a34a", "#dc2626"];

export default function ReportsPage() {
  const { data, role } = useData();
  const [region, setRegion] = useState("all");

  const filteredProps = useMemo(() => {
    if (region === "all") return data.properties;
    const locIds = data.locations.filter((l) => l.region === region).map((l) => l.id);
    return data.properties.filter((p) => locIds.includes(p.locationId));
  }, [data.properties, data.locations, region]);

  const byRegion = ["Southern", "Central", "Northern"].map((r) => {
    const locIds = data.locations.filter((l) => l.region === r).map((l) => l.id);
    const props = data.properties.filter((p) => locIds.includes(p.locationId));
    const occupied = props.filter((p) => p.status === "occupied").length;
    return { name: r, properties: props.length, occupied, available: props.filter((p) => p.status === "available").length };
  });

  const statusData = [
    { name: "Occupied", value: filteredProps.filter((p) => p.status === "occupied").length },
    { name: "Available", value: filteredProps.filter((p) => p.status === "available").length },
    { name: "Maintenance", value: filteredProps.filter((p) => p.status === "maintenance").length },
    { name: "Pending", value: filteredProps.filter((p) => p.status === "pending_approval").length },
  ].filter((d) => d.value > 0);

  const revenueByOwner = data.owners.map((o) => ({ name: o.name.split(" ").slice(0, 2).join(" "), income: o.totalIncomeMwK })).sort((a, b) => b.income - a.income).slice(0, 6);
  const paymentSummary = {
    collected: data.payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amountMwK, 0),
    outstanding: data.payments.filter((p) => p.status === "pending" || p.status === "overdue").reduce((s, p) => s + p.amountMwK, 0),
  };
  const appsByStatus = ["pending", "under_review", "approved", "rejected"].map((s) => ({ name: s.replace(/_/g, " "), value: data.applications.filter((a) => a.status === s).length }));

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Analytics" title="Reports & Analytics" description="Review portfolio performance, occupancy, collections, and operational metrics." action={
        <select className="input w-auto" value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="all">All regions</option>
          <option value="Southern">Southern Region</option>
          <option value="Central">Central Region</option>
          <option value="Northern">Northern Region</option>
        </select>
      } />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card p-5"><p className="text-sm text-gray-500">Properties in scope</p><p className="text-2xl font-semibold text-gray-900 mt-1">{filteredProps.length}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Occupancy</p><p className="text-2xl font-semibold text-gray-900 mt-1">{filteredProps.length ? Math.round((filteredProps.filter((p) => p.status === "occupied").length / filteredProps.length) * 100) : 0}%</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Rent collected (demo)</p><p className="text-2xl font-semibold text-navy-800 mt-1">{formatMWK(paymentSummary.collected)}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Outstanding rent</p><p className="text-2xl font-semibold text-amber-700 mt-1">{formatMWK(paymentSummary.outstanding)}</p></div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Properties by region</h2>
          <p className="text-sm text-gray-500 mb-4">Distribution and occupancy</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byRegion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="properties" name="Properties" fill="#1e3a5f" radius={[4,4,0,0]} />
                <Bar dataKey="occupied" name="Occupied" fill="#16a34a" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Status breakdown</h2>
          <p className="text-sm text-gray-500 mb-4">{region === "all" ? "All properties" : `${region} Region`}</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={95} label>
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Rental income by owner</h2>
          <p className="text-sm text-gray-500 mb-4">Top owners by recorded income (demo)</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByOwner} layout="vertical" margin={{ left: 20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v/1000000).toFixed(1)}M`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={90} />
                <Tooltip formatter={(v: number) => formatMWK(v)} />
                <Bar dataKey="income" name="Income" fill="#3a6690" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Application statistics</h2>
          <p className="text-sm text-gray-500 mb-4">Current application pipeline</p>
          <div className="space-y-4 mt-6">
            {appsByStatus.map((a) => (
              <div key={a.name}>
                <div className="flex justify-between text-sm mb-1"><span className="text-gray-700 capitalize">{a.name}</span><span className="font-medium text-gray-900">{a.value}</span></div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-navy-700 rounded-full" style={{ width: `${data.applications.length ? (a.value / data.applications.length) * 100 : 0}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-gray-100 pt-4 grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-gray-500">Total tenants</p><p className="font-semibold text-gray-900 text-lg">{data.tenants.length}</p></div>
            <div><p className="text-gray-500">Open maintenance</p><p className="font-semibold text-gray-900 text-lg">{data.maintenanceRequests.filter((m) => m.status === "open" || m.status === "in_progress").length}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
