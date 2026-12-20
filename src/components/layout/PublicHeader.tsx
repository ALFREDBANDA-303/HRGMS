"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/locations", label: "Locations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-700 text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-navy-800 tracking-wide">HRGMS</div>
            <div className="text-[11px] text-gray-500 -mt-0.5">Property Rental Management</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={cn("px-3 py-2 text-sm rounded-md transition-colors", active ? "text-navy-800 bg-navy-50 font-medium" : "text-gray-600 hover:text-navy-800 hover:bg-gray-50")}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Link href="/login" className="btn-secondary">Log in</Link>
          <Link href="/register" className="btn-primary">Register</Link>
        </div>
        <button className="md:hidden p-2 rounded-md hover:bg-gray-100" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container-page py-3 space-y-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={cn("block px-3 py-2 rounded-md text-sm", pathname === item.href ? "bg-navy-50 text-navy-800 font-medium" : "text-gray-700 hover:bg-gray-50")}>
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="btn-secondary flex-1">Log in</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">Register</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
