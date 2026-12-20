"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, formatMWK } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";

export default function MyStatementPage() {
  const { data, currentTenant } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;
  const payments = data.payments.filter((p) => p.tenantId === currentTenant.id).sort((a,b)=> (b.paidAt || b.dueDate).localeCompare(a.paidAt || a.dueDate));
  const paid = payments.filter((p)=>p.status==="paid").reduce((s,p)=>s+p.amountMwK,0);
  const outstanding = payments.filter((p)=>p.status==="pending"||p.status==="overdue").reduce((s,p)=>s+p.amountMwK,0);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My tenancy" title="Financial Statement" description="Your rent payment statement. Rent is paid directly to the property owner (not to Kweza Digital Solutions)." />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-gray-500">Total paid</p><p className="text-2xl font-semibold text-green-700 mt-1">{formatMWK(paid)}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Outstanding balance</p><p className="text-2xl font-semibold text-amber-700 mt-1">{formatMWK(outstanding)}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Transactions</p><p className="text-2xl font-semibold text-navy-800 mt-1">{payments.length}</p></div>
      </div>
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200"><h2 className="font-semibold text-gray-900">Statement details</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Date</th><th className="py-3 px-4 font-medium">Reference/Receipt</th><th className="py-3 px-4 font-medium">Type</th><th className="py-3 px-4 font-medium">Amount</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {payments.map((p)=>(<tr key={p.id}><td className="py-3 px-4 text-gray-700">{formatDate(p.paidAt || p.dueDate)}</td><td className="py-3 px-4 font-medium text-gray-900">{p.reference}</td><td className="py-3 px-4 text-gray-700">{p.type}</td><td className="py-3 px-4 text-gray-700">{formatMWK(p.amountMwK)}</td><td className="py-3 px-4"><StatusBadge status={p.status} /></td></tr>))}
            </tbody>
          </table>
        </div>
        {payments.length===0 && <div className="p-8 text-center text-sm text-gray-500">No transactions yet.</div>}
      </div>
    </div>
  );
}
