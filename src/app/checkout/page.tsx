"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CreditCard, Smartphone, CheckCircle2, Lock } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

const plans: Record<string, { name: string; price: number }> = {
  free_trial: { name: "Free Trial (14 days)", price: 0 },
  starter: { name: "Starter", price: 15 },
  professional: { name: "Professional", price: 39 },
};

function CheckoutContent() {
  const sp = useSearchParams();
  const planKey = sp.get("plan") || "starter";
  const plan = plans[planKey] || plans.starter;
  const [method, setMethod] = useState<"mobile_money" | "card">("mobile_money");
  const [paid, setPaid] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", cardNumber: "", expiry: "", cvc: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaid(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="container-page py-10">
        <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h1 className="text-2xl font-semibold text-gray-900">Checkout</h1>
            <p className="text-sm text-gray-600 mt-1">Pay for your HRGMS platform subscription (demo). No real payment is processed.</p>

            {paid ? (
              <div className="mt-6 rounded-lg bg-green-50 border border-green-200 p-6 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-3"><CheckCircle2 className="h-6 w-6" /></div>
                <h2 className="font-semibold text-green-900">Payment submitted (demo)</h2>
                <p className="text-sm text-green-800 mt-2">Your {plan.name} subscription payment of ${plan.price} USD was recorded as a demo transaction. In production this would be confirmed by the payment provider.</p>
                <div className="mt-5 flex gap-3 justify-center"><Link href="/dashboard/owner-billing" className="btn-primary">Go to billing</Link><Link href="/pricing" className="btn-secondary">Back to pricing</Link></div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-4">
                <div>
                  <label className="label">Payment method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={()=>setMethod("mobile_money")} className={`rounded-lg border p-4 text-left ${method==="mobile_money"?"border-navy-700 bg-navy-50":"border-gray-200"}`}>
                      <Smartphone className="h-5 w-5 text-navy-700 mb-2" />
                      <p className="text-sm font-medium text-gray-900">Mobile Money</p>
                      <p className="text-xs text-gray-500">Airtel Money / TNM Mpamba</p>
                    </button>
                    <button type="button" onClick={()=>setMethod("card")} className={`rounded-lg border p-4 text-left ${method==="card"?"border-navy-700 bg-navy-50":"border-gray-200"}`}>
                      <CreditCard className="h-5 w-5 text-navy-700 mb-2" />
                      <p className="text-sm font-medium text-gray-900">Card</p>
                      <p className="text-xs text-gray-500">Visa / Mastercard / Virtual card</p>
                    </button>
                  </div>
                </div>
                <div><label className="label">Full name</label><input className="input" required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} /></div>
                <div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} /></div>
                {method === "mobile_money" ? (
                  <div><label className="label">Mobile money number</label><input className="input" required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} placeholder="+265 ..." /></div>
                ) : (
                  <>
                    <div><label className="label">Card number</label><input className="input" required value={form.cardNumber} onChange={(e)=>setForm({...form,cardNumber:e.target.value})} placeholder="4111 1111 1111 1111" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="label">Expiry</label><input className="input" required value={form.expiry} onChange={(e)=>setForm({...form,expiry:e.target.value})} placeholder="MM/YY" /></div>
                      <div><label className="label">CVC</label><input className="input" required value={form.cvc} onChange={(e)=>setForm({...form,cvc:e.target.value})} placeholder="123" /></div>
                    </div>
                  </>
                )}
                <button type="submit" className="btn-primary w-full"><Lock className="h-4 w-4" />Pay ${plan.price} USD (Demo)</button>
                <p className="text-xs text-gray-500 text-center">Demo checkout only. No real charge is made.</p>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Order summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Plan</span><span className="font-medium text-gray-900">{plan.name}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Billing</span><span className="text-gray-900">{plan.price === 0 ? "14-day trial" : "Monthly"}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Currency</span><span className="text-gray-900">USD</span></div>
                <div className="border-t border-gray-100 pt-3 flex justify-between"><span className="font-medium text-gray-900">Total</span><span className="font-semibold text-navy-800">${plan.price} USD</span></div>
              </div>
            </div>
            <div className="card p-6 bg-amber-50 border-amber-200">
              <h3 className="font-semibold text-amber-900">Important</h3>
              <p className="text-sm text-amber-800 mt-2">This payment is for HRGMS platform subscription only (Kweza Digital Solutions Ltd). Tenant rental payments are made directly between tenant and property owner and are not collected by Kweza Digital Solutions Ltd.</p>
            </div>
          </div>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

export default function CheckoutPage() {
  return <Suspense fallback={<div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center">Loading...</div>}><CheckoutContent /></Suspense>;
}
