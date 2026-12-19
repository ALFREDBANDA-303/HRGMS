"use client";

import Link from "next/link";
import { Building2, Users, UserSquare2, Banknote, AlertCircle, Wrench, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import { useData } from "@/context/DataContext";
import { computeStats } from "@/services/dashboardService";
import { formatMWK, formatDateTime, statusTone } from "@/lib/utils";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from "recharts";

const COLORS = ["#1e3a5f", "#3a6690", "#d97706", "#dc2626", "#64748b"];

export default function DashboardOverviewPage() {
  const { data, role, currentUser } = useData();
  const stats = computeStats(data);

  const recentApplications = [...data.applications].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, 4);
  const recentPayments = [...data.payments].sort((a, b) => b.dueDate.localeCompare(a.dueDate)).slice(0, 5);
  const recentActivities = [...data.activities].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const myProps = role === "property_owner"
    ? data.properties.filter((p) => data.owners.find((o) => o.email === currentUser.email)?.propertyIds.includes(p.id))
    : data.properties;
  const myApplications = role === "tenant"
    ? data.applications.filter((a) => data.tenants.find((t) => t.email === currentUser.email)?.id === a.tenantId)
    : recentApplications;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title={`Welcome back, ${currentUser.name.split(" ")[0]}`}
        description="Here's what's happening across your property portfolio today. This dashboard reflects demo data stored locally in your browser."
        action={<Link href="/dashboard/properties" className="btn-primary">Manage properties <ArrowRight className="h-4 w-4" /></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total properties" value={stats.totalProperties} icon={Building2} tone="navy" subtext={`${stats.availableProperties} available now`} />
        <StatCard label="Occupancy rate" value={`${stats.occupancyRate}%`} icon={TrendingUp} tone="green" subtext={`${stats.occupiedProperties} occupied`} />
        <StatCard label="Monthly collections" value={formatMWK(stats.monthlyRevenueMwK)} icon={Banknote} tone="slate" subtext={`${stats.collectionRate}% collection rate`} />
        <StatCard label="Outstanding rent" value={formatMWK(stats.outstandingRentMwK)} icon={AlertCircle} tone="amber" subtext={`${stats.pendingApplications} pending applications`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Rent collection (last 6 months)</h2>
              <p className="text-sm text-gray-500">Collected vs outstanding (MWK)</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.charts.monthlyRevenue} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip formatter={(value: number) => formatMWK(value)} />
                <Legend />
                <Bar dataKey="collected" name="Collected" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outstanding" name="Outstanding" fill="#d97706" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900">Property status</h2>
          <p className="text-sm text-gray-500 mb-2">Current portfolio breakdown</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.charts.propertyStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {data.charts.propertyStatus.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Recent rental applications</h2>
              <p className="text-sm text-gray-500">Latest applications across the platform</p>
            </div>
            <Link href="/dashboard/applications" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="py-2.5 pr-4 font-medium">Applicant</th>
                  <th className="py-2.5 pr-4 font-medium">Property</th>
                  <th className="py-2.5 pr-4 font-medium">Move-in</th>
                  <th className="py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentApplications.map((a) => {
                  const tenant = data.tenants.find((t) => t.id === a.tenantId);
                  const prop = data.properties.find((p) => p.id === a.propertyId);
                  return (
                    <tr key={a.id}>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-gray-900">{tenant?.name || a.tenantId}</p>
                        <p className="text-xs text-gray-500">{tenant?.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-gray-700">{prop?.name || a.propertyId}</td>
                      <td className="py-3 pr-4 text-gray-700">{a.moveInDate}</td>
                      <td className="py-3"><StatusBadge status={a.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900">Recent activity</h2>
          <p className="text-sm text-gray-500 mb-4">Latest actions in the system</p>
          <div className="space-y-4">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="mt-0.5 h-8 w-8 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm text-gray-800"><span className="font-medium">{a.actor}</span> {a.action} <span className="font-medium">{a.target}</span></p>
                  <p className="text-xs text-gray-500 mt-0.5">{formatDateTime(a.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Recent payments</h2>
              <p className="text-sm text-gray-500">Latest payment records</p>
            </div>
            <Link href="/dashboard/payments" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="py-2.5 pr-4 font-medium">Reference</th>
                  <th className="py-2.5 pr-4 font-medium">Amount</th>
                  <th className="py-2.5 pr-4 font-medium">Method</th>
                  <th className="py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentPayments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-900">{p.reference}</p>
                      <p className="text-xs text-gray-500">{p.type} · Due {p.dueDate}</p>
                    </td>
                    <td className="py-3 pr-4 text-gray-700">{formatMWK(p.amountMwK)}</td>
                    <td className="py-3 pr-4 text-gray-700">{p.method}</td>
                    <td className="py-3"><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Occupancy by region</h2>
              <p className="text-sm text-gray-500">Portfolio occupancy snapshot</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.charts.occupancyByRegion} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Line type="monotone" dataKey="occupancy" name="Occupancy" stroke="#1e3a5f" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {data.charts.occupancyByRegion.map((r) => (
              <div key={r.name} className="rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-500">{r.name}</p>
                <p className="text-lg font-semibold text-gray-900">{r.occupancy}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
