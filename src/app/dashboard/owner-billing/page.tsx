"use client";

import Link from "next/link";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function OwnerBillingPage() {
  const { data, currentUser } = useData();
  const owner = data.owners.find((o) => o.email.toLowerCase() === currentUser.email.toLowerCase());

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Property Owner" title="Subscription & Billing" description="Manage your HRGMS platform subscription. Rental payments from tenants are separate and are not collected by Kweza Digital Solutions." action={<Link href="/pricing" className="btn-primary">View plans</Link>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Current subscription</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Plan</span><span className="font-medium text-gray-900 capitalize">{(owner?.plan || "starter").replace(/_/g," ")}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><StatusBadge status={owner?.subscriptionStatus || "trial"} /></div>
            <div className="flex justify-between"><span className="text-gray-500">Trial ends</span><span className="text-gray-900">{formatDate(owner?.trialEndsAt) || "—"}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Next billing date</span><span className="text-gray-900">{formatDate(owner?.nextBillingDate) || "—"}</span></div>
          </div>
          {owner?.subscriptionStatus === "paused" && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">Your account is paused due to billing. Make a payment to restore access.</div>}
          <div className="mt-6 flex gap-3">
            <Link href="/checkout?plan=professional" className="btn-primary">Pay / Upgrade</Link>
            <Link href="/pricing" className="btn-secondary">Compare plans</Link>
          </div>
        </div>
        <div className="card p-6 bg-navy-50 border-navy-100">
          <h2 className="font-semibold text-navy-900 mb-2">Billing notice</h2>
          <p className="text-sm text-gray-700">HRGMS subscription fees are paid to Kweza Digital Solutions Ltd for platform access.</p>
          <p className="text-sm text-gray-700 mt-3">Tenant rent payments are made directly between the tenant and the property owner. Kweza Digital Solutions Ltd does not act as an agent for rent collection and does not receive rental money.</p>
        </div>
      </div>
    </div>
  );
}
