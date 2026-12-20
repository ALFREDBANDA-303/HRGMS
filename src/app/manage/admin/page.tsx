"use client";

import Link from "next/link";
import { Building2, Users, UserCircle2, AlertCircle, CreditCard, CheckCircle2 } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function PlatformAdminOverview() {
  const { data, setData } = useData();
  const owners = data.owners;
  const tenants = data.tenants;
  const properties = data.properties;
  const active = owners.filter((o) => o.subscriptionStatus === "active").length;
  const trial = owners.filter((o) => o.subscriptionStatus === "trial").length;
  const paused = owners.filter((o) => o.subscriptionStatus === "paused" || o.subscriptionStatus === "past_due").length;

  const toggleOwnerSub = (ownerId: string) => {
    setData((prev) => ({
      ...prev,
      owners: prev.owners.map((o) => o.id === ownerId ? { ...o, subscriptionStatus: o.subscriptionStatus === "paused" ? "active" : "paused" } : o),
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Platform overview"
        description="Oversee the entire HRGMS platform: property owner accounts, subscriptions, tenant users, and listed properties."
        action={<Link href="/manage/admin/billing" className="btn-primary"><CreditCard className="h-4 w-4" />Billing oversight</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered property owners" value={owners.length} icon={Users} tone="navy" subtext={`${active} active subscriptions`} />
        <StatCard label="Tenant users" value={tenants.length} icon={UserCircle2} tone="slate" subtext={`${tenants.filter((t) => t.registrationStatus === "approved").length} approved`} />
        <StatCard label="Listed properties" value={properties.length} icon={Building2} tone="green" subtext={`${properties.filter((p) => p.status === "available").length} available`} />
        <StatCard label="Accounts needing attention" value={paused} icon={AlertCircle} tone={paused > 0 ? "amber" : "green"} subtext={`${trial} on free trial`} />
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Property owner accounts & subscriptions</h2>
            <p className="text-sm text-gray-500">Pause accounts until subscription payment is made. 14-day free trial supported.</p>
          </div>
          <Link href="/manage/admin/owners" className="text-sm text-navy-700 font-medium hover:underline">View all owners</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Properties</th>
                <th className="py-3 px-4 font-medium">Plan</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Trial / Next billing</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {owners.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4"><p className="font-medium text-gray-900">{o.name}</p><p className="text-xs text-gray-500">{o.email}</p></td>
                  <td className="py-3 px-4 text-gray-700">{o.propertyIds.length}</td>
                  <td className="py-3 px-4 text-gray-700 capitalize">{(o.plan || "starter").replace(/_/g, " ")}</td>
                  <td className="py-3 px-4"><StatusBadge status={o.subscriptionStatus || "trial"} /></td>
                  <td className="py-3 px-4 text-gray-700">{o.subscriptionStatus === "trial" ? `Trial ends ${formatDate(o.trialEndsAt || "")}` : (o.nextBillingDate ? `Next billing ${formatDate(o.nextBillingDate)}` : "—")}</td>
                  <td className="py-3 px-4">
                    <button onClick={() => toggleOwnerSub(o.id)} className="text-xs font-medium text-navy-700 hover:underline">
                      {o.subscriptionStatus === "paused" ? "Activate account" : "Pause account"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Platform summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Property owners</span><span className="font-medium text-gray-900">{owners.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Tenant users</span><span className="font-medium text-gray-900">{tenants.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Properties</span><span className="font-medium text-gray-900">{properties.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Active subscriptions</span><span className="font-medium text-green-700">{active}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Free trials</span><span className="font-medium text-amber-700">{trial}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Paused / past due</span><span className="font-medium text-red-700">{paused}</span></div>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Recent platform activity</h2>
          <div className="space-y-3">
            {data.activities.slice(0, 6).map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="mt-0.5 h-7 w-7 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center flex-shrink-0"><CheckCircle2 className="h-4 w-4" /></div>
                <div>
                  <p className="text-sm text-gray-800"><span className="font-medium">{a.actor}</span> {a.action} <span className="font-medium">{a.target}</span></p>
                  <p className="text-xs text-gray-500">{formatDate(a.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
