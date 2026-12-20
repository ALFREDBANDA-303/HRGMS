import Link from "next/link";
import { Building2, Mail, MapPin, Phone, Globe, MessageCircle } from "lucide-react";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export function PublicFooter() {
  return (
    <footer className="bg-navy-900 text-gray-300">
      <div className="container-page py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-wide">HRGMS</div>
              <div className="text-[11px] text-gray-400">Property Rental Management</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            A professional platform for managing rental properties across Malawi, connecting property owners and tenants.
          </p>
          <p className="text-xs text-gray-400 mt-4 leading-relaxed">
            A product of <span className="text-gray-200 font-medium">Kweza Digital Solutions Ltd</span> (Malawi).
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/properties" className="hover:text-white">Browse Properties</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/register" className="hover:text-white">Tenant Registration</Link></li>
            <li><Link href="/login" className="hover:text-white">Sign In</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Company & Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/billing-policy" className="hover:text-white">Billing & Refund Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Contact (Kweza Digital Solutions)</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gray-400" /><span>Lilongwe, Malawi</span></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-gray-400" /><span>+265 883 640 508</span></li>
            <li className="flex gap-2"><MessageCircle className="h-4 w-4 mt-0.5 text-gray-400" /><a className="hover:text-white" href="https://wa.me/265883640508?text=Hello%20Kweza%20Digital%20Solutions%2C%20I%20need%20assistance%20with%20HRGMS." target="_blank" rel="noreferrer">WhatsApp: 0883 640 508</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-gray-400" /><a className="hover:text-white" href="mailto:info@kwezadigitalsolutions.com">info@kwezadigitalsolutions.com</a></li>
            <li className="flex gap-2"><Globe className="h-4 w-4 mt-0.5 text-gray-400" /><a className="hover:text-white" href="https://kwezadigitalsolutions.com" target="_blank" rel="noreferrer">kwezadigitalsolutions.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-4 flex flex-col gap-2 text-xs text-gray-400">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} HRGMS. A property of Kweza Digital Solutions Ltd, Malawi. All rights reserved.</p>
            <p>Demo platform — no real transactions.</p>
          </div>
          <p className="text-gray-500">Rental payments are made directly between tenants and property owners. Kweza Digital Solutions Ltd does not collect, hold, or receive rental payments.</p>
        </div>
      </div>
      <WhatsAppFloat />
    </footer>
  );
}
