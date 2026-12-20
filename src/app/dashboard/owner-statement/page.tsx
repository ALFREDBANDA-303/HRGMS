"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, formatMWK } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/Badge";

export default function OwnerStatementPage() {
  const { data, currentUser } = useData();
  const owner = data.owners.find((o) => o.email.toLowerCase() === currentUser.email.toLowerCase());
  const myProps = data.properties.filter((p) => owner?.propertyIds.includes(p.id));
  const myPropIds = new Set(myProps.map((p) => p.id));
  const payments = data.payments.filter((p) => myPropIds.has(p.propertyId)).sort((a,b)=> (b.paidAt || b.dueDate).localeCompare(a.paidAt || a.dueDate));
  const collected = payments.filter((p)=>p.status==="paid").reduce((s,p)=>s+p.amountMwK,0);
  const outstanding = payments.filter((p)=>p.status==="pending"||p.status==="overdue").reduce((s,p)=>s+p.amountMwK,0);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Property Owner" title="Financial Statement" description="Summary of rental income and transactions for your properties (demo). Rental payments are between tenant and property owner." />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-gray-500">Total collected</p><p className="text-2xl font-semibold text-green-700 mt-1">{formatMWK(collected)}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Outstanding</p><p className="text-2xl font-semibold text-amber-700 mt-1">{formatMWK(outstanding)}</p></div>
        <div className="card p-5"><p className="text-sm text-gray-500">Net tracked</p><p className="text-2xl font-semibold text-navy-800 mt-1">{formatMWK(collected - 0)}</p></div>
      </div>
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200"><h2 className="font-semibold text-gray-900">Transaction statement</h2></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Date</th><th className="py-3 px-4 font-medium">Reference</th><th className="py-3 px-4 font-medium">Tenant</th><th className="py-3 px-4 font-medium">Type</th><th className="py-3 px-4 font-medium">Amount</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {payments.map((p)=>{ const t=data.tenants.find((x)=>x.id===p.tenantId); return (
                <tr key={p.id}><td className="py-3 px-4 text-gray-700">{formatDate(p.paidAt || p.dueDate)}</td><td className="py-3 px-4 text-gray-900 font-medium">{p.reference}</td><td className="py-3 px-4 text-gray-700">{t?.name||"—"}</td><td className="py-3 px-4 text-gray-700">{p.type}</td><td className="py-3 px-4 text-gray-700">{formatMWK(p.amountMwK)}</td><td className="py-3 px-4"><StatusBadge status={p.status} /></td></tr>
              );})}
            </tbody>
          </table>
        </div>
        {payments.length===0 && <div className="p-8 text-center text-sm text-gray-500">No transactions yet.</div>}
      </div>
    </div>
  );
}
