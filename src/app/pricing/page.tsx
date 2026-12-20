import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

const plans = [
  { name: "Free Trial", price: "$0", period: "14 days", desc: "Try HRGMS before subscribing.", features: ["Up to 2 properties", "Tenant management", "Applications & agreements", "Basic reports", "Email support"], cta: "Start free trial", plan: "free_trial", featured: false },
  { name: "Starter", price: "$15", period: "per month", desc: "For small landlords and property owners.", features: ["Up to 10 properties", "Tenant & owner records", "Rent tracking & receipts", "Maintenance tracking", "Basic reports", "WhatsApp/email support"], cta: "Choose Starter", plan: "starter", featured: false },
  { name: "Professional", price: "$39", period: "per month", desc: "Best for growing property portfolios.", features: ["Up to 50 properties", "Everything in Starter", "Financial statements", "Subscription billing portal", "Priority support", "Multi-location management"], cta: "Choose Professional", plan: "professional", featured: true },
  { name: "Enterprise", price: "Custom", period: "contact us", desc: "For large portfolios and organisations.", features: ["Unlimited properties", "Everything in Professional", "Dedicated onboarding", "Custom reporting", "SLA support"], cta: "Contact sales", plan: "enterprise", featured: false },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="bg-navy-900 text-white py-12">
        <div className="container-page text-center animate-fade-up">
          <p className="text-sm text-gray-300 mb-2">Pricing</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-white">Simple pricing for property owners</h1>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">Start with a 14-day free trial. Upgrade when you&apos;re ready. Subscription fees are for platform access only.</p>
        </div>
      </div>
      <div className="container-page py-12">
        <div className="grid gap-6 lg:grid-cols-4 animate-fade-up anim-delay-100">
          {plans.map((p) => (
            <div key={p.name} className={`card p-6 flex flex-col ${p.featured ? "border-navy-700 ring-1 ring-navy-700" : ""}`}>
              {p.featured && <span className="inline-flex self-start mb-3 badge bg-navy-700 text-white">Recommended</span>}
              <h2 className="text-xl font-semibold text-gray-900">{p.name}</h2>
              <div className="mt-3"><span className="text-3xl font-bold text-navy-900">{p.price}</span> <span className="text-sm text-gray-500">/ {p.period}</span></div>
              <p className="mt-3 text-sm text-gray-600">{p.desc}</p>
              <ul className="mt-5 space-y-2 flex-1">
                {p.features.map((f) => <li key={f} className="flex gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />{f}</li>)}
              </ul>
              <Link href={p.plan === "enterprise" ? "/contact" : `/checkout?plan=${p.plan}`} className={`mt-6 ${p.featured ? "btn-primary" : "btn-secondary"} w-full justify-center`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <div className="mt-10 card p-6 bg-navy-50 border-navy-100 text-sm text-gray-700">
          <p className="font-medium text-gray-900">Important billing note</p>
          <p className="mt-2">HRGMS subscription payments (platform fees) are paid to Kweza Digital Solutions Ltd. Rent payments made by tenants are paid directly to property owners and are <span className="font-medium">not</span> collected, held, or processed by Kweza Digital Solutions Ltd.</p>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

