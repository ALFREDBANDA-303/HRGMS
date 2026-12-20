import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="container-page py-12 max-w-4xl animate-fade-up">
        <div className="card p-8">
          <h1 className="text-2xl font-semibold text-gray-900">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mt-1">Last updated: 2026</p>
          <div className="mt-6 space-y-5 text-sm text-gray-700 leading-relaxed">
            <p><strong>1. Who we are.</strong> HRGMS is operated by Kweza Digital Solutions Ltd, Malawi.</p>
            <p><strong>2. Information we collect.</strong> We may collect account information (name, email, phone), property information, tenancy records, and usage data needed to provide the service.</p>
            <p><strong>3. How we use information.</strong> To provide and improve the platform, manage accounts, process platform subscriptions, communicate with users, and support security.</p>
            <p><strong>4. Rental payments.</strong> HRGMS may display rent records entered by users. Rental payments are made directly between tenants and property owners; Kweza Digital Solutions Ltd does not collect or receive rental payments.</p>
            <p><strong>5. Sharing.</strong> We do not sell personal data. We may share data with service providers (e.g. hosting/payment processors for platform subscriptions) where necessary.</p>
            <p><strong>6. Security.</strong> We take reasonable measures to protect data, but no system is completely secure.</p>
            <p><strong>7. Your rights.</strong> You may request access, correction, or deletion of your personal data subject to legal requirements.</p>
            <p><strong>8. Contact.</strong> For privacy requests, contact <a className="text-navy-700 hover:underline" href="mailto:info@kwezadigitalsolutions.com">info@kwezadigitalsolutions.com</a> or visit <a className="text-navy-700 hover:underline" href="https://kwezadigitalsolutions.com" target="_blank" rel="noreferrer">kwezadigitalsolutions.com</a>.</p>
          </div>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

