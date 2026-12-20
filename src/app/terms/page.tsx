import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="container-page py-12 max-w-4xl animate-fade-up">
        <div className="card p-8">
          <h1 className="text-2xl font-semibold text-gray-900">Terms and Conditions</h1>
          <p className="text-sm text-gray-500 mt-1">Last updated: 2026</p>
          <div className="mt-6 space-y-5 text-sm text-gray-700 leading-relaxed">
            <p><strong>1. About HRGMS.</strong> HRGMS (Housing & Rental Gestion Management System) is a property rental management platform provided by Kweza Digital Solutions Ltd, Malawi.</p>
            <p><strong>2. Platform use.</strong> Users may use the platform to list, browse, manage, and track rental properties, tenants, applications, agreements, and related records in accordance with applicable laws.</p>
            <p><strong>3. Accounts.</strong> Users are responsible for maintaining the confidentiality of their account credentials and for activities under their accounts.</p>
            <p><strong>4. Subscriptions.</strong> Property owners may subscribe to paid plans for platform access. Subscription fees are payable to Kweza Digital Solutions Ltd. Trial and plan terms are shown on the Pricing page.</p>
            <p><strong>5. Rental payments.</strong> Rental payments, deposits, and other tenancy-related payments are made directly between tenants and property owners. Kweza Digital Solutions Ltd does not act as a real estate agent, payment collector, escrow agent, or money transmitter for rental payments and does not receive rental money.</p>
            <p><strong>6. User content.</strong> Users are responsible for the accuracy of information they submit, including property listings, tenant records, and payment records.</p>
            <p><strong>7. Availability.</strong> We aim to keep the platform available but do not guarantee uninterrupted service.</p>
            <p><strong>8. Limitation.</strong> To the extent permitted by law, Kweza Digital Solutions Ltd is not liable for disputes between landlords and tenants or for losses arising from user-provided information.</p>
            <p><strong>9. Contact.</strong> Kweza Digital Solutions Ltd, Malawi. Website: <a className="text-navy-700 hover:underline" href="https://kwezadigitalsolutions.com" target="_blank" rel="noreferrer">kwezadigitalsolutions.com</a>. Email: <a className="text-navy-700 hover:underline" href="mailto:info@kwezadigitalsolutions.com">info@kwezadigitalsolutions.com</a>.</p>
          </div>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

