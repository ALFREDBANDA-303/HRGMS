import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="bg-navy-900 text-gray-300 mt-16">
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
            A professional platform for managing rental properties across Malawi, connecting owners, tenants, and property managers.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/properties" className="hover:text-white">Browse Properties</Link></li>
            <li><Link href="/locations" className="hover:text-white">Locations</Link></li>
            <li><Link href="/register" className="hover:text-white">Create Account</Link></li>
            <li><Link href="/login" className="hover:text-white">Sign In</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Management Portal</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gray-400" /><span>Off Chilembwe Road, Blantyre, Malawi</span></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-gray-400" /><span>+265 1 820 000</span></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-gray-400" /><span>info@hrgms.mw</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} HRGMS. All rights reserved. Demo platform for Malawi property rentals.</p>
          <p>Frontend demo — no real transactions.</p>
        </div>
      </div>
    </footer>
  );
}
