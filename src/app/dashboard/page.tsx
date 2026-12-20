"use client";

import Link from "next/link";
import { Building2, Users, Banknote, AlertCircle, ArrowRight, CheckCircle2, FileText, Wallet, Wrench } from "lucide-react";
import { useData } from "@/context/DataContext";
import { computeStats } from "@/services/dashboardService";
import { formatMWK, formatDateTime, formatDate } from "@/lib/utils";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#1e3a5f", "#3a6690", "#d97706", "#dc2626", "#64748b"];

export default function DashboardOverviewPage() {
  const { data, role, currentUser, currentTenant, setData } = useData();
  const stats = computeStats(data);

  if (role === "guest") {
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Guest view" title="Welcome to HRGMS" description="Guests can browse available properties and register as tenants. Sign in as a tenant or system owner for dashboard access." />
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900">What you can do</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Browse and search available properties.</li>
            <li>View property details and prices.</li>
            <li>Register as a tenant.</li>
            <li>Log in to your tenant account.</li>
          </ul>
          <div className="mt-5 flex gap-3">
            <Link href="/properties" className="btn-primary">Browse properties</Link>
            <Link href="/register" className="btn-secondary">Register as tenant</Link>
          </div>
        </div>
      </div>
    );
  }

  if (role === "tenant") {
    const t = currentTenant;
    const myApps = data.applications.filter((a) => a.tenantId === t?.id);
    // agreements available via my-agreements page
    const myPayments = data.payments.filter((p) => p.tenantId === t?.id);
    const myMaintenance = data.maintenanceRequests.filter((m) => m.tenantId === t?.id);
    const myProperty = data.properties.find((p) => p.id === t?.currentPropertyId);
    const outstanding = myPayments.filter((p) => p.status === "pending" || p.status === "overdue").reduce((s, p) => s + p.amountMwK, 0);
    const nextDue = myPayments.filter((p) => p.status === "pending" || p.status === "overdue").sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Tenant dashboard"
          title={`Welcome, ${currentUser.name.split(" ")[0]}`}
          description="This is your private tenant dashboard. Only your own records are shown here."
        />

        {!t && <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">No tenant profile is linked to this account. Please contact the System Owner.</div>}

        {t && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Registration status" value={t.registrationStatus.replace(/_/g, " ")} icon={CheckCircle2} tone={t.registrationStatus === "approved" ? "green" : t.registrationStatus === "pending_review" ? "amber" : "red"} subtext={`Joined ${formatDate(t.joinedAt)}`} />
              <StatCard label="My applications" value={myApps.length} icon={FileText} tone="navy" subtext={`${myApps.filter((a) => a.status === "pending").length} pending`} />
              <StatCard label="Outstanding balance" value={formatMWK(outstanding)} icon={Wallet} tone={outstanding > 0 ? "amber" : "green"} subtext={nextDue ? `Next due ${formatDate(nextDue.dueDate)}` : "No upcoming dues"} />
              <StatCard label="Maintenance requests" value={myMaintenance.length} icon={Wrench} tone="slate" subtext={`${myMaintenance.filter((m) => m.status === "open" || m.status === "in_progress").length} open`} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">My property</h2>
                  <Link href="/dashboard/my-property" className="text-sm text-navy-700 font-medium hover:underline">View</Link>
                </div>
                {myProperty ? (
                  <div className="space-y-2 text-sm">
                    <p className="font-medium text-gray-900">{myProperty.name}</p>
                    <p className="text-gray-600">{myProperty.address}</p>
                    <p className="text-gray-700"><span className="text-gray-500">Rent:</span> {formatMWK(myProperty.priceMwK)}/month</p>
                    <StatusBadge status={myProperty.status} />
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">No property assigned yet. Once your application is approved and an agreement is active, your property will appear here.</p>
                )}
              </div>

              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">Recent notifications</h2>
                  <Link href="/dashboard/my-notifications" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
                </div>
                <div className="space-y-3">
                  {data.notifications.slice(0, 4).map((n) => (
                    <div key={n.id} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-medium text-gray-900">{n.title}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">My recent payments</h2>
                  <Link href="/dashboard/my-payments" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
                </div>
                {myPayments.length === 0 ? <p className="text-sm text-gray-600">No payment records yet.</p> : (
                  <div className="space-y-3">
                    {myPayments.slice(0, 4).map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-3 text-sm border-b border-gray-100 pb-2 last:border-0">
                        <div><p className="font-medium text-gray-900">{p.type} — {formatMWK(p.amountMwK)}</p><p className="text-xs text-gray-500">Due {formatDate(p.dueDate)}</p></div>
                        <StatusBadge status={p.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-gray-900">My applications</h2>
                  <Link href="/dashboard/my-applications" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
                </div>
                {myApps.length === 0 ? <p className="text-sm text-gray-600">No applications yet. <Link href="/properties" className="text-navy-700 hover:underline">Browse properties</Link> to apply.</p> : (
                  <div className="space-y-3">
                    {myApps.map((a) => {
                      const prop = data.properties.find((p) => p.id === a.propertyId);
                      return (
                        <div key={a.id} className="flex items-center justify-between gap-3 text-sm border-b border-gray-100 pb-2 last:border-0">
                          <div><p className="font-medium text-gray-900">{prop?.name || a.propertyId}</p><p className="text-xs text-gray-500">Submitted {formatDate(a.submittedAt)}</p></div>
                          <StatusBadge status={a.status} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  if (role === "property_owner") {
    const owner = data.owners.find((o) => o.email.toLowerCase() === currentUser.email.toLowerCase());
    const myProps = data.properties.filter((p) => owner?.propertyIds.includes(p.id));
    const myAgreements = data.agreements.filter((a) => owner?.propertyIds.includes(a.propertyId));
    const myPayments = data.payments.filter((p) => myProps.some((prop) => prop.id === p.propertyId));
    const collected = myPayments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amountMwK, 0);
    const outstanding = myPayments.filter((p) => p.status === "pending" || p.status === "overdue").reduce((s, p) => s + p.amountMwK, 0);

    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Property Owner" title={`Welcome, ${currentUser.name.split(" ")[0]}`} description="Manage your properties, track rent payments, generate receipts, and manage your platform subscription." action={<Link href="/dashboard/owner-billing" className="btn-primary">Subscription & Billing</Link>} />
        {!owner && <div className="card p-6 text-sm text-amber-800 bg-amber-50 border-amber-200">No owner profile is linked to this account.</div>}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="My properties" value={myProps.length} icon={Building2} tone="navy" subtext={`${myProps.filter((p)=>p.status==="available").length} available`} />
          <StatCard label="Active agreements" value={myAgreements.filter((a)=>a.status==="active").length} icon={FileText} tone="slate" />
          <StatCard label="Rent collected" value={formatMWK(collected)} icon={Banknote} tone="green" />
          <StatCard label="Outstanding" value={formatMWK(outstanding)} icon={AlertCircle} tone={outstanding>0?"amber":"green"} />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4"><h2 className="text-base font-semibold text-gray-900">Subscription status</h2><Link href="/dashboard/owner-billing" className="text-sm text-navy-700 font-medium hover:underline">Manage</Link></div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Plan</span><span className="font-medium text-gray-900 capitalize">{(owner?.plan || "starter").replace(/_/g," ")}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Status</span><StatusBadge status={owner?.subscriptionStatus || "trial"} /></div>
              <div className="flex justify-between"><span className="text-gray-500">Trial ends / Next billing</span><span className="text-gray-900">{owner?.subscriptionStatus === "trial" ? formatDate(owner?.trialEndsAt) : formatDate(owner?.nextBillingDate)}</span></div>
            </div>
            {owner?.subscriptionStatus === "paused" && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">Your account is paused due to billing. Please make a payment to reactivate.</div>}
          </div>
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4"><h2 className="text-base font-semibold text-gray-900">Recent payments</h2><Link href="/dashboard/owner-payments" className="text-sm text-navy-700 font-medium hover:underline">View all</Link></div>
            <div className="space-y-3">
              {myPayments.slice(0,4).map((p) => {
                const tenant = data.tenants.find((t)=>t.id===p.tenantId);
                return <div key={p.id} className="flex items-center justify-between gap-3 text-sm border-b border-gray-100 pb-2 last:border-0"><div><p className="font-medium text-gray-900">{tenant?.name || "Tenant"} — {formatMWK(p.amountMwK)}</p><p className="text-xs text-gray-500">{formatDate(p.dueDate)}</p></div><StatusBadge status={p.status} /></div>;
              })}
              {myPayments.length === 0 && <p className="text-sm text-gray-500">No payment records yet.</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // System Owner view
  const recentApplications = [...data.applications].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, 5);
  const recentActivities = [...data.activities].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);
  const pendingTenants = data.tenants.filter((t) => t.registrationStatus === "pending_review");
  const activeSubs = data.owners.filter((o) => o.subscriptionStatus === "active").length;
  const trialSubs = data.owners.filter((o) => o.subscriptionStatus === "trial").length;
  const pausedSubs = data.owners.filter((o) => o.subscriptionStatus === "paused" || o.subscriptionStatus === "past_due").length;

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
        description="Oversee property owner subscriptions, billing status, platform usage, and operations across HRGMS."
        action={<Link href="/manage/admin/tenants" className="btn-primary">Review tenants <ArrowRight className="h-4 w-4" /></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered property owners" value={data.owners.length} icon={Users} tone="navy" subtext={`${data.properties.length} properties listed`} />
        <StatCard label="Tenant users" value={stats.totalTenants} icon={Users} tone="slate" subtext={`${pendingTenants.length} pending review`} />
        <StatCard label="Active subscriptions" value={activeSubs} icon={Banknote} tone="green" subtext={`${trialSubs} on free trial`} />
        <StatCard label="Needs attention" value={pausedSubs} icon={AlertCircle} tone="amber" subtext="Paused / past due accounts" />
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Property owner subscriptions & billing</h2>
            <p className="text-sm text-gray-500">Oversee free trials, subscriptions, and pause accounts until payment is made (demo).</p>
          </div>
          <Link href="/pricing" className="text-sm text-navy-700 font-medium hover:underline">View pricing plans</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Owner</th>
                <th className="py-3 px-4 font-medium">Properties</th>
                <th className="py-3 px-4 font-medium">Plan</th>
                <th className="py-3 px-4 font-medium">Subscription</th>
                <th className="py-3 px-4 font-medium">Trial / Next billing</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.owners.map((o) => (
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

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div><h2 className="text-base font-semibold text-gray-900">Rent collection (last 6 months)</h2><p className="text-sm text-gray-500">Collected vs outstanding (MWK)</p></div>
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
            <div><h2 className="text-base font-semibold text-gray-900">Recent rental applications</h2><p className="text-sm text-gray-500">Review and process applications</p></div>
            <Link href="/dashboard/applications" className="text-sm text-navy-700 font-medium hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-200 text-left text-gray-500"><th className="py-2.5 pr-4 font-medium">Applicant</th><th className="py-2.5 pr-4 font-medium">Property</th><th className="py-2.5 pr-4 font-medium">Move-in</th><th className="py-2.5 font-medium">Status</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {recentApplications.map((a) => {
                  const tenant = data.tenants.find((t) => t.id === a.tenantId);
                  const prop = data.properties.find((p) => p.id === a.propertyId);
                  return (
                    <tr key={a.id}>
                      <td className="py-3 pr-4"><p className="font-medium text-gray-900">{tenant?.name || a.tenantId}</p><p className="text-xs text-gray-500">{tenant?.email}</p></td>
                      <td className="py-3 pr-4 text-gray-700">{prop?.name || a.propertyId}</td>
                      <td className="py-3 pr-4 text-gray-700">{formatDate(a.moveInDate)}</td>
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
          <p className="text-sm text-gray-500 mb-4">Latest system actions</p>
          <div className="space-y-4">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="mt-0.5 h-8 w-8 rounded-full bg-navy-50 text-navy-700 flex items-center justify-center flex-shrink-0"><CheckCircle2 className="h-4 w-4" /></div>
                <div>
                  <p className="text-sm text-gray-800"><span className="font-medium">{a.actor}</span> {a.action} <span className="font-medium">{a.target}</span></p>
                  <p className="text-xs text-gray-500 mt-0.5">{formatDateTime(a.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
