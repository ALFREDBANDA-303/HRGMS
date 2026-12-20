"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function AdminOwnersPage() {
  const { data, setData } = useData();
  const owners = data.owners;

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
          action: "updated subscription status for",
          target: prev.owners.find((o) => o.id === ownerId)?.name || "property owner",
          createdAt: new Date().toISOString(),
          type: "user" as const,
        },
        ...prev.activities,
      ],
    }));
  };

  const active = owners.filter((o) => o.subscriptionStatus === "active").length;
  const trial = owners.filter((o) => o.subscriptionStatus === "trial").length;
  const paused = owners.filter((o) => o.subscriptionStatus === "paused" || o.subscriptionStatus === "past_due").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Property Owners"
        description="Oversee registered property owners, their plan status, and platform access. Pause accounts until subscription payment is made."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-gray-500">Total owners</p><p className="text-2xl font-semibold text-gray-900 mt-1">{owners.length}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Active / Trial</p><p className="text-2xl font-semibold text-green-700 mt-1">{active} <span className="text-base text-amber-700 font-medium">/ {trial} trial</span></p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Paused / Past due</p><p className="text-2xl font-semibold text-red-700 mt-1">{paused}</p></div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Registered property owners</h2>
          <p className="text-sm text-gray-500">Platform subscription controls (demo). Rental payments remain between tenants and property owners.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Contact</th>
                <th className="py-3 px-4 font-medium">Properties</th>
                <th className="py-3 px-4 font-medium">Plan</th>
                <th className="py-3 px-4 font-medium">Subscription</th>
                <th className="py-3 px-4 font-medium">Trial / Next billing</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {owners.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">{o.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{o.type}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    <p>{o.email}</p>
                    <p className="text-xs text-gray-500">{o.phone}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{o.propertyIds.length}</td>
                  <td className="py-3 px-4 text-gray-700 capitalize">{(o.plan || "starter").replace(/_/g, " ")}</td>
                  <td className="py-3 px-4"><StatusBadge status={o.subscriptionStatus || "trial"} /></td>
                  <td className="py-3 px-4 text-gray-700">
                    {o.subscriptionStatus === "trial"
                      ? `Trial ends ${formatDate(o.trialEndsAt || "")}`
                      : o.nextBillingDate
                        ? `Next billing ${formatDate(o.nextBillingDate)}`
                        : "—"}
                  </td>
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
        {owners.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No property owners registered yet.</div>}
      </div>
    </div>
  );
}
