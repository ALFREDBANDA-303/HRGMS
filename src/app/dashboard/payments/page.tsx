"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";
import { filterPayments, summarizePayments } from "@/services/paymentService";
import { StatCard } from "@/components/ui/StatCard";
import { Banknote, Clock, AlertTriangle, Wallet } from "lucide-react";

export default function PaymentsPage() {
  const { data, setData, role } = useData();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [method, setMethod] = useState("all");
  const tenantNames = useMemo(() => Object.fromEntries(data.tenants.map((t) => [t.id, t.name])), [data.tenants]);
  const propNames = useMemo(() => Object.fromEntries(data.properties.map((p) => [p.id, p.name])), [data.properties]);
  const filtered = filterPayments(data.payments, q, status, method);
  const summary = summarizePayments(data.payments);

  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  const markPaid = (id: string) => {
    setData((prev) => ({
      ...prev,
      payments: prev.payments.map((p) => p.id === id ? { ...p, status: "paid", paidAt: new Date().toISOString().slice(0, 10), notes: (p.notes || "") + " (marked paid in demo)" } : p),
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Finance" title="Payments & Rent Collection" description="Track rent payments, outstanding balances, and transaction statuses. Demo records only — no real payments are processed." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Collected (demo)" value={formatMWK(summary.collected)} icon={Banknote} tone="green" />
        <StatCard label="Pending" value={formatMWK(summary.pending)} icon={Clock} tone="amber" />
        <StatCard label="Overdue" value={formatMWK(summary.overdue)} icon={AlertTriangle} tone="red" />
        <StatCard label="Total tracked" value={formatMWK(summary.total)} icon={Wallet} tone="navy" />
      </div>

      <div className="card p-4 grid gap-3 md:grid-cols-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search reference, type..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <select className="input" value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="all">All methods</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Mobile Money">Mobile Money</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">Reference</th>
                <th className="py-3 px-4 font-medium">Tenant / Property</th>
                <th className="py-3 px-4 font-medium">Amount</th>
                <th className="py-3 px-4 font-medium">Method</th>
                <th className="py-3 px-4 font-medium">Due / Paid</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4"><p className="font-medium text-gray-900">{p.reference}</p><p className="text-xs text-gray-500">{p.type}</p></td>
                  <td className="py-3 px-4"><p className="text-gray-900">{tenantNames[p.tenantId] || p.tenantId}</p><p className="text-xs text-gray-500">{propNames[p.propertyId] || p.propertyId}</p></td>
                  <td className="py-3 px-4 text-gray-700">{formatMWK(p.amountMwK)}</td>
                  <td className="py-3 px-4 text-gray-700">{p.method}</td>
                  <td className="py-3 px-4 text-gray-700"><div>Due {formatDate(p.dueDate)}</div><div className="text-xs text-gray-500">{p.paidAt ? `Paid ${formatDate(p.paidAt)}` : "Not paid"}</div></td>
                  <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                  <td className="py-3 px-4">
                    {p.status !== "paid" ? (
                      <button onClick={() => markPaid(p.id)} className="text-xs font-medium text-navy-700 hover:underline">Mark paid (demo)</button>
                    ) : <span className="text-xs text-gray-400">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No payments found.</div>}
      </div>
      <p className="text-xs text-gray-500">Note: Payment records are demo data. &quot;Mark paid&quot; updates local demo state only and does not process real transactions.</p>
    </div>
  );
}
