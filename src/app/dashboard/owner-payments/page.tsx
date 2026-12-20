"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate, formatMWK } from "@/lib/utils";

export default function OwnerPaymentsPage() {
  const { data, setData, currentUser } = useData();
  const owner = data.owners.find((o) => o.email.toLowerCase() === currentUser.email.toLowerCase());
  const myProps = data.properties.filter((p) => owner?.propertyIds.includes(p.id));
  const myPropIds = new Set(myProps.map((p) => p.id));
  const payments = data.payments.filter((p) => myPropIds.has(p.propertyId)).sort((a,b)=>b.dueDate.localeCompare(a.dueDate));
  const tenants = data.tenants;
  const [form, setForm] = useState({ tenantId: tenants[0]?.id || "", propertyId: myProps[0]?.id || "", amountMwK: 0, type: "Rent" as "Rent" | "Deposit" | "Maintenance" | "Late Fee", method: "Mobile Money" as "Mobile Money" | "Bank Transfer" | "Cash" | "Card", dueDate: new Date().toISOString().slice(0,10) });
  const [message, setMessage] = useState("");

  const recordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.propertyId || !form.tenantId || !form.amountMwK) return;
    const id = `pay-${Date.now()}`;
    const receipt = `RCT-${Date.now().toString().slice(-6)}`;
    const now = new Date().toISOString();
    const today = now.slice(0,10);
    setData((prev) => ({
      ...prev,
      payments: [{ id, agreementId: prev.agreements.find((a)=>a.tenantId===form.tenantId && a.propertyId===form.propertyId)?.id || "", tenantId: form.tenantId, propertyId: form.propertyId, amountMwK: Number(form.amountMwK), method: form.method, status: "paid", type: form.type, dueDate: form.dueDate, paidAt: today, reference: receipt, notes: `Recorded by property owner. Receipt ${receipt} generated.` }, ...prev.payments],
      notifications: [{ id:`ntf-${Date.now()}`, title:"Payment receipt generated", message:`Receipt ${receipt} for ${formatMWK(Number(form.amountMwK))} (${form.type}) was recorded and sent to your dashboard.`, type:"success", read:false, createdAt: now, link:"/dashboard/my-payments" }, ...prev.notifications],
      activities: [{ id:`act-${Date.now()}`, actor: currentUser.name, action: "recorded payment and generated receipt", target: `${receipt} (${formatMWK(Number(form.amountMwK))})`, createdAt: now, type:"payment" }, ...prev.activities],
    }));
    setMessage(`Payment recorded. Receipt ${receipt} generated and sent to tenant dashboard (demo).`);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Property Owner" title="Payments & Receipts" description="Record rent payments and generate receipts for tenants. Receipts are sent to the tenant dashboard (demo)." />
      {message && <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800">{message}</div>}
      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Record payment / generate receipt</h2>
        <form onSubmit={recordPayment} className="grid gap-4 md:grid-cols-3">
          <div><label className="label">Tenant</label><select className="input" value={form.tenantId} onChange={(e)=>setForm({...form,tenantId:e.target.value})}>{tenants.map((t)=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
          <div><label className="label">Property</label><select className="input" value={form.propertyId} onChange={(e)=>setForm({...form,propertyId:e.target.value})}>{myProps.map((p)=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div><label className="label">Amount (MWK)</label><input className="input" type="number" min={0} value={form.amountMwK} onChange={(e)=>setForm({...form,amountMwK:Number(e.target.value)})} /></div>
          <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e)=>setForm({...form,type:e.target.value as "Rent" | "Deposit" | "Maintenance" | "Late Fee"})}><option>Rent</option><option>Deposit</option><option>Maintenance</option><option>Late Fee</option></select></div>
          <div><label className="label">Method</label><select className="input" value={form.method} onChange={(e)=>setForm({...form,method:e.target.value as "Mobile Money" | "Bank Transfer" | "Cash" | "Card"})}><option>Mobile Money</option><option>Bank Transfer</option><option>Cash</option><option>Card</option></select></div>
          <div><label className="label">Due date</label><input className="input" type="date" value={form.dueDate} onChange={(e)=>setForm({...form,dueDate:e.target.value})} /></div>
          <div className="md:col-span-3 flex justify-end"><button type="submit" className="btn-primary">Record payment & generate receipt</button></div>
        </form>
        <p className="text-xs text-gray-500 mt-3">Demo only. Rental payments are between tenant and property owner. Kweza Digital Solutions Ltd does not collect or receive rental payments.</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Receipt/Ref</th><th className="py-3 px-4 font-medium">Tenant</th><th className="py-3 px-4 font-medium">Amount</th><th className="py-3 px-4 font-medium">Date</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {payments.map((p) => { const t = data.tenants.find((x)=>x.id===p.tenantId); return (
                <tr key={p.id}><td className="py-3 px-4 font-medium text-gray-900">{p.reference}<div className="text-xs text-gray-500">{p.type} · {p.method}</div></td><td className="py-3 px-4 text-gray-700">{t?.name || p.tenantId}</td><td className="py-3 px-4 text-gray-700">{formatMWK(p.amountMwK)}</td><td className="py-3 px-4 text-gray-700">{formatDate(p.paidAt || p.dueDate)}</td><td className="py-3 px-4"><StatusBadge status={p.status} /></td></tr>
              ); })}
            </tbody>
          </table>
        </div>
        {payments.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No payments found.</div>}
      </div>
    </div>
  );
}
