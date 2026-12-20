import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Target, Eye, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="bg-navy-900 text-white py-10">
        <div className="container-page animate-fade-up">
          <p className="text-sm text-gray-300 mb-2">About HRGMS</p>
          <h1 className="text-3xl font-semibold text-white">Professional rental management for Malawi</h1>
          <p className="mt-2 text-gray-300 max-w-2xl">HRGMS is a multi-location property rental management platform designed to bring structure, transparency, and efficiency to the rental market.</p>
        </div>
      </div>
      <div className="container-page py-12 space-y-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <div className="h-11 w-11 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center mb-4"><Target className="h-5 w-5" /></div>
            <h2 className="text-xl font-semibold text-gray-900">Our mission</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              To simplify property rental management in Malawi by providing a single, reliable platform where property owners, managers, and tenants can connect, transact, and manage rentals with confidence.
            </p>
            <p className="mt-3 text-gray-700 leading-relaxed">
              We focus on the real operational needs of the local market — from location-based property discovery to clear rental records and accountable management workflows.
            </p>
          </div>
          <div className="card p-8">
            <div className="h-11 w-11 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center mb-4"><Eye className="h-5 w-5" /></div>
            <h2 className="text-xl font-semibold text-gray-900">Our vision</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              To become the trusted digital infrastructure for property rentals across Malawi and the wider region, enabling transparent access to housing and professional property operations at every scale.
            </p>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Starting with Malawi&apos;s key cities and districts, HRGMS is built to grow with communities and the property market.
            </p>
          </div>
        </div>

        <div className="card p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">What the platform supports</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Multi-location property listings across Malawi",
              "Role-based access for admins, managers, owners, and tenants",
              "Rental application and agreement tracking",
              "Payment records and financial reporting",
              "Maintenance request management",
              "Location hierarchy from region down to area",
              "Owner and tenant profile management",
              "Operational dashboards and analytics",
              "Responsive access on desktop and mobile",
            ].map((item) => (
              <div key={item} className="flex gap-2 text-sm text-gray-700">
                <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: "Regions covered", value: "3", note: "Southern, Central, Northern" },
            { label: "Key cities", value: "5+", note: "Blantyre, Lilongwe, Zomba, Mzuzu, Mangochi" },
            { label: "Built for", value: "All stakeholders", note: "Owners, tenants, managers, admins" },
          ].map((s) => (
            <div key={s.label} className="card p-6 text-center">
              <p className="text-2xl font-semibold text-navy-800">{s.value}</p>
              <p className="mt-1 font-medium text-gray-900">{s.label}</p>
              <p className="text-sm text-gray-500 mt-1">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}

