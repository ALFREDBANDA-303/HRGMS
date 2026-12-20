"use client";

import Link from "next/link";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

const plans = [
  { name: "Free Trial", price: "$0 / 14 days", note: "14-day trial for new property owners" },
  { name: "Starter", price: "$15 / month", note: "For small landlords" },
  { name: "Professional", price: "$39 / month", note: "For growing portfolios" },
  { name: "Enterprise", price: "Custom", note: "For large organisations" },
];

export default function AdminBillingPage() {
  const { data, setData } = useData();
  const owners = data.owners;
  const active = owners.filter((o) => o.subscriptionStatus === "active").length;
  const trial = owners.filter((o) => o.subscriptionStatus === "trial").length;
  const paused = owners.filter((o) => o.subscriptionStatus === "paused" || o.subscriptionStatus === "past_due").length;

  const toggleOwnerSub = (ownerId: string) => {
    setData((prev) => ({
      ...prev,
      owners: prev.owners.map((o) =>
        o.id === ownerId
          ? { ...o, subscriptionStatus: o.subscriptionStatus === "paused" ? "active" : "paused" }
          : o
      ),
      activities: [
        {
          id: `act-${Date.now()}`,
          actor: "Platform Administrator",
          action: "updated billing/subscription status for",
          target: prev.owners.find((o) => o.id === ownerId)?.name || "property owner",
          createdAt: new Date().toISOString(),
          type: "user" as const,
        },
        ...prev.activities,
      ],
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Billing & Subscriptions"
        description="Oversee property owner subscriptions, free trials, and account access. Pause owner accounts until platform payment is made."
        action={<Link href="/pricing" className="btn-secondary">View pricing page</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card p-5"><p className="text-sm text-gray-500">Registered owners</p><p className="text-2xl font-semibold text-gray-900 mt-1">{owners.length}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Active subscriptions</p><p className="text-2xl font-semibold text-green-700 mt-1">{active}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Free trials (14 days)</p><p className="text-2xl font-semibold text-amber-700 mt-1">{trial}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Paused / Past due</p><p className="text-2xl font-semibold text-red-700 mt-1">{paused}</p></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Pricing plans (platform)</h2>
          <div className="space-y-3">
            {plans.map((p) => (
              <div key={p.name} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.note}</p>
                </div>
                <p className="text-sm font-semibold text-navy-800">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-5 bg-amber-50 border-amber-200">
          <h2 className="text-base font-semibold text-amber-900 mb-2">Billing policy reminder</h2>
          <p className="text-sm text-amber-800">Platform subscription fees are paid to Kweza Digital Solutions Ltd for HRGMS access.</p>
          <p className="text-sm text-amber-800 mt-3">Rental payments are made directly between tenants and property owners. Kweza Digital Solutions Ltd does not collect, hold, or receive rental money.</p>
          <p className="text-sm text-amber-800 mt-3">Use <span className="font-medium">Pause account</span> when a property owner has not paid their platform subscription.</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Owner subscription status</h2>
          <p className="text-sm text-gray-500">Manage platform access by subscription status (demo).</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Owner</th>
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
    </div>
  );
}
