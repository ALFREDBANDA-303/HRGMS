import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function BillingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="container-page py-12 max-w-4xl animate-fade-up">
        <div className="card p-8">
          <h1 className="text-2xl font-semibold text-gray-900">Billing & Refund Policy</h1>
          <p className="text-sm text-gray-500 mt-1">Last updated: 2026</p>
          <div className="mt-6 space-y-5 text-sm text-gray-700 leading-relaxed">
            <p><strong>1. Platform subscriptions.</strong> HRGMS subscription fees are charged for access to the platform and are payable to Kweza Digital Solutions Ltd.</p>
            <p><strong>2. Free trial.</strong> New property owners may receive a 14-day free trial (as shown on the Pricing page). After the trial, a paid plan is required to continue access.</p>
            <p><strong>3. Payment methods.</strong> Platform subscription payments may be made via supported methods such as mobile money, Visa, Mastercard, or virtual cards (subject to availability).</p>
            <p><strong>4. Non-payment.</strong> If subscription payment is overdue, the platform administrator may pause the property owner account until payment is made.</p>
            <p><strong>5. Refunds.</strong> Subscription refund requests are handled on a case-by-case basis. Contact support within 7 days of a billing issue.</p>
            <p><strong>6. Rental payments disclaimer.</strong> Rent, deposits, and tenancy payments are transactions between tenants and property owners. Kweza Digital Solutions Ltd does not collect, hold, process, or receive rental money and is not responsible for rental payment disputes.</p>
            <p><strong>7. Contact.</strong> Billing support: <a className="text-navy-700 hover:underline" href="mailto:info@kwezadigitalsolutions.com">info@kwezadigitalsolutions.com</a> | <a className="text-navy-700 hover:underline" href="https://kwezadigitalsolutions.com" target="_blank" rel="noreferrer">kwezadigitalsolutions.com</a> | WhatsApp: <a className="text-navy-700 hover:underline" href="https://wa.me/265883640508" target="_blank" rel="noreferrer">0883 640 508</a>.</p>
          </div>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

