"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2, LayoutDashboard, Building, MapPin, Users, FileText, ScrollText,
  CreditCard, Wrench, BarChart3, Shield, Bell, Menu, X, LogOut, ChevronDown, UserCircle2,
  BadgeCheck, Home, Wallet, Mail, ClipboardList,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn, initials } from "@/lib/utils";
import { useData } from "@/context/DataContext";
import type { UserRole } from "@/types";

interface NavItem { href: string; label: string; icon: React.ComponentType<{ className?: string }>; roles?: UserRole[]; }

const adminBase = "/manage/admin";
const tenantBase = "/dashboard";

const navItems: NavItem[] = [
  { href: adminBase, label: "Overview", icon: LayoutDashboard, roles: ["system_owner"] },
  { href: `${adminBase}/properties`, label: "Properties", icon: Building, roles: ["system_owner"] },
  { href: `${adminBase}/locations`, label: "Locations", icon: MapPin, roles: ["system_owner"] },
  { href: `${adminBase}/tenants`, label: "Tenants", icon: Users, roles: ["system_owner"] },
  { href: `${adminBase}/applications`, label: "Applications", icon: FileText, roles: ["system_owner"] },
  { href: `${adminBase}/agreements`, label: "Agreements", icon: ScrollText, roles: ["system_owner"] },
  { href: `${adminBase}/payments`, label: "Payments", icon: CreditCard, roles: ["system_owner"] },
  { href: `${adminBase}/maintenance`, label: "Maintenance", icon: Wrench, roles: ["system_owner"] },
  { href: `${adminBase}/reports`, label: "Reports", icon: BarChart3, roles: ["system_owner"] },
  { href: `${adminBase}/settings`, label: "System Settings", icon: Shield, roles: ["system_owner"] },
  { href: `${adminBase}/profile`, label: "Account", icon: UserCircle2, roles: ["system_owner"] },
  // Tenant
  { href: tenantBase, label: "Overview", icon: LayoutDashboard, roles: ["tenant", "guest"] },
  { href: `${tenantBase}/my-profile`, label: "My Profile", icon: UserCircle2, roles: ["tenant"] },
  { href: `${tenantBase}/my-registration`, label: "My Registration Status", icon: BadgeCheck, roles: ["tenant"] },
  { href: `${tenantBase}/my-property`, label: "My Property", icon: Home, roles: ["tenant"] },
  { href: `${tenantBase}/my-applications`, label: "My Applications", icon: ClipboardList, roles: ["tenant"] },
  { href: `${tenantBase}/my-agreement`, label: "My Rental Agreement", icon: ScrollText, roles: ["tenant"] },
  { href: `${tenantBase}/my-payments`, label: "My Payments", icon: Wallet, roles: ["tenant"] },
  { href: `${tenantBase}/my-statement`, label: "Financial Statement", icon: BarChart3, roles: ["tenant"] },
  { href: `${tenantBase}/my-maintenance`, label: "My Maintenance Requests", icon: Wrench, roles: ["tenant"] },
  { href: `${tenantBase}/my-notifications`, label: "My Notifications", icon: Bell, roles: ["tenant"] },
  { href: `${tenantBase}/contact-owner`, label: "Contact Platform Administrator", icon: Mail, roles: ["tenant"] },
  // Property Owner
  { href: tenantBase, label: "Overview", icon: LayoutDashboard, roles: ["property_owner"] },
  { href: `${tenantBase}/owner-properties`, label: "My Properties", icon: Building, roles: ["property_owner"] },
  { href: `${tenantBase}/owner-payments`, label: "Payments & Receipts", icon: CreditCard, roles: ["property_owner"] },
  { href: `${tenantBase}/owner-statement`, label: "Financial Statement", icon: BarChart3, roles: ["property_owner"] },
  { href: `${tenantBase}/owner-billing`, label: "Subscription & Billing", icon: Wallet, roles: ["property_owner"] },
];

const roleLabels: Record<UserRole, string> = {
  system_owner: "Platform Administrator",
  tenant: "Tenant",
  guest: "Guest",
  property_owner: "Property Owner",
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data, currentUser, role, setCurrentUserById, resetDemoData } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/manage/admin/login") return;
    if (role === "system_owner" && pathname.startsWith("/dashboard")) {
      const suffix = pathname === "/dashboard" ? "" : pathname.replace("/dashboard", "");
      router.replace(`/manage/admin${suffix}`);
    }
    if (role !== "system_owner" && pathname.startsWith("/manage/admin")) {
      router.replace("/manage/admin/login");
    }
  }, [role, pathname, router]);

  if (pathname === "/manage/admin/login") {
    return <>{children}</>;
  }

  const visibleNav = navItems.filter((item) => !item.roles || item.roles.includes(role));
  const unread = data.notifications.filter((n) => !n.read).length;

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      {visibleNav.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              active ? "bg-navy-700 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  // Role switcher lists all demo users directly below.

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-navy-900 text-white flex flex-col shadow-xl">
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <Link href="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center"><Building2 className="h-4 w-4" /></div>
                <span className="font-semibold">HRGMS</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="p-2 rounded hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <NavLinks onNavigate={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:flex-col bg-navy-900 text-white" style={{ width: "17rem" }}>
        <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10">
          <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <div>
            <div className="text-sm font-bold tracking-wide">HRGMS</div>
            <div className="text-[11px] text-gray-400 -mt-0.5">Rental Management Portal</div>
          </div>
        </div>
        <NavLinks />
        <div className="p-4 border-t border-white/10">
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-[11px] uppercase tracking-wider text-gray-400 mb-1">Demo role</p>
            <p className="text-sm font-medium text-white">{roleLabels[role]}</p>
            <p className="text-xs text-gray-400 mt-0.5 truncate">{currentUser.name}</p>
          </div>
          <Link href="/" className="mt-3 flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg">
            <LogOut className="h-4 w-4" /> Back to website
          </Link>
        </div>
      </aside>

      <div className="lg:pl-[17rem]">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 gap-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 -ml-2 rounded-md hover:bg-gray-100" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5 text-gray-700" />
            </button>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{role === "system_owner" ? "Platform Administrator" : role === "tenant" ? "Tenant Dashboard" : role === "property_owner" ? "Property Owner Dashboard" : "Guest View"}</p>
              <p className="text-xs text-gray-500">Malawi Property Rental Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <button onClick={() => { setRoleOpen((v) => !v); setNotifOpen(false); }} className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 bg-white">
                <Shield className="h-4 w-4 text-navy-700" />
                <span className="hidden md:inline max-w-[160px] truncate">{roleLabels[role]}</span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              {roleOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Switch demo role</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Frontend demo only — not real auth.</p>
                  </div>
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase">Platform Administrator</div>
                  {data.users.filter((u) => u.role === "system_owner").map((u) => (
                    <button key={u.id} onClick={() => { setCurrentUserById(u.id); setRoleOpen(false); router.push("/manage/admin"); }} className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between gap-2", u.id === currentUser.id && "bg-navy-50")}>
                      <div><p className="text-sm text-gray-900">{u.name}</p><p className="text-xs text-gray-500">Full system access</p></div>
                      {u.id === currentUser.id && <span className="text-[10px] font-medium text-navy-700 bg-navy-100 px-1.5 py-0.5 rounded">Active</span>}
                    </button>
                  ))}
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase border-t border-gray-100 mt-1">Tenant accounts</div>
                  {data.users.filter((u) => u.role === "tenant").map((u) => (
                    <button key={u.id} onClick={() => { setCurrentUserById(u.id); setRoleOpen(false); router.push("/dashboard"); }} className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between gap-2", u.id === currentUser.id && "bg-navy-50")}>
                      <div><p className="text-sm text-gray-900">{u.name}</p><p className="text-xs text-gray-500">Tenant dashboard</p></div>
                      {u.id === currentUser.id && <span className="text-[10px] font-medium text-navy-700 bg-navy-100 px-1.5 py-0.5 rounded">Active</span>}
                    </button>
                  ))}
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase border-t border-gray-100 mt-1">Property Owners</div>
                  {data.users.filter((u) => u.role === "property_owner").map((u) => (
                    <button key={u.id} onClick={() => { setCurrentUserById(u.id); setRoleOpen(false); router.push("/dashboard"); }} className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between gap-2", u.id === currentUser.id && "bg-navy-50")}>
                      <div><p className="text-sm text-gray-900">{u.name}</p><p className="text-xs text-gray-500">Property owner dashboard</p></div>
                      {u.id === currentUser.id && <span className="text-[10px] font-medium text-navy-700 bg-navy-100 px-1.5 py-0.5 rounded">Active</span>}
                    </button>
                  ))}
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 uppercase border-t border-gray-100 mt-1">Guest</div>
                  {data.users.filter((u) => u.role === "guest").map((u) => (
                    <button key={u.id} onClick={() => { setCurrentUserById(u.id); setRoleOpen(false); router.push("/"); }} className={cn("w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center justify-between gap-2", u.id === currentUser.id && "bg-navy-50")}>
                      <div><p className="text-sm text-gray-900">Guest view</p><p className="text-xs text-gray-500">Public browsing only</p></div>
                      {u.id === currentUser.id && <span className="text-[10px] font-medium text-navy-700 bg-navy-100 px-1.5 py-0.5 rounded">Active</span>}
                    </button>
                  ))}
                  <div className="border-t border-gray-100 p-2">
                    <button onClick={() => { resetDemoData(); setRoleOpen(false); }} className="w-full text-left px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-50 rounded">Reset demo data</button>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button onClick={() => { setNotifOpen((v) => !v); setRoleOpen(false); }} className="relative p-2 rounded-lg border border-gray-200 hover:bg-gray-50 bg-white" aria-label="Notifications">
                <Bell className="h-5 w-5 text-gray-600" />
                {unread > 0 && <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-medium flex items-center justify-center">{unread}</span>}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">Notifications</p>
                    <span className="text-xs text-gray-500">{unread} unread</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                    {data.notifications.slice(0, 6).map((n) => (
                      <Link key={n.id} href={n.link || "/dashboard"} onClick={() => setNotifOpen(false)} className={cn("block px-4 py-3 hover:bg-gray-50", !n.read && "bg-navy-50/40")}>
                        <p className="text-sm font-medium text-gray-900">{n.title}</p>
                        <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">{n.message}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
              <div className="h-8 w-8 rounded-full bg-navy-700 text-white flex items-center justify-center text-xs font-semibold">
                {initials(currentUser.name)}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900 leading-tight">{currentUser.name}</p>
                <p className="text-[11px] text-gray-500 leading-tight">{roleLabels[role]}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

