"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import { StatCard } from "@/components/ui/StatCard";
import { Banknote, AlertCircle, CalendarClock } from "lucide-react";

export default function MyPaymentsPage() {
  const { currentTenant, data } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;
  const payments = data.payments.filter((p) => p.tenantId === currentTenant.id).sort((a,b)=>b.dueDate.localeCompare(a.dueDate));
  const outstanding = payments.filter((p) => p.status === "pending" || p.status === "overdue").reduce((s,p)=>s+p.amountMwK,0);
  const paid = payments.filter((p) => p.status === "paid").reduce((s,p)=>s+p.amountMwK,0);
  const nextDue = payments.filter((p) => p.status === "pending" || p.status === "overdue").sort((a,b)=>a.dueDate.localeCompare(b.dueDate))[0];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="My Payments" description="View your payment records, outstanding balance, and due dates." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total paid" value={formatMWK(paid)} icon={Banknote} tone="green" />
        <StatCard label="Outstanding balance" value={formatMWK(outstanding)} icon={AlertCircle} tone={outstanding>0?"amber":"green"} />
        <StatCard label="Next due date" value={nextDue ? formatDate(nextDue.dueDate) : "None"} icon={CalendarClock} tone="navy" subtext={nextDue ? formatMWK(nextDue.amountMwK) : "No upcoming dues"} />
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Reference</th><th className="py-3 px-4 font-medium">Type</th><th className="py-3 px-4 font-medium">Amount</th><th className="py-3 px-4 font-medium">Due date</th><th className="py-3 px-4 font-medium">Paid date</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 px-4 font-medium text-gray-900">{p.reference}</td>
                  <td className="py-3 px-4 text-gray-700">{p.type}</td>
                  <td className="py-3 px-4 text-gray-700">{formatMWK(p.amountMwK)}</td>
                  <td className="py-3 px-4 text-gray-700">{formatDate(p.dueDate)}</td>
                  <td className="py-3 px-4 text-gray-700">{p.paidAt ? formatDate(p.paidAt) : "—"}</td>
                  <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {payments.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No payment records yet.</div>}
      </div>
      <p className="text-xs text-gray-500">Demo records only. No real payments are processed.</p>
    </div>
  );
}
