"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { titleCase } from "@/lib/utils";
import type { UserRole } from "@/types";

const roles: UserRole[] = ["super_admin", "regional_manager", "area_manager", "property_manager", "property_owner", "tenant", "guest"];

export default function UsersPage() {
  const { data, setData, currentUser } = useData();
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");

  const filtered = data.users.filter((u) => {
    const hay = `${u.name} ${u.email} ${u.role}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (role !== "all" && u.role !== role) return false;
    return true;
  });

  const updateRole = (id: string, next: UserRole) => {
    setData((prev) => ({ ...prev, users: prev.users.map((u) => u.id === id ? { ...u, role: next } : u) }));
  };
  const toggleStatus = (id: string) => {
    setData((prev) => ({ ...prev, users: prev.users.map((u) => u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u) }));
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Administration" title="User Management" description="Manage staff accounts, roles, and account statuses. Role changes here affect the demo experience only." />
      {currentUser.role !== "super_admin" && (
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
          You are viewing this page as <span className="font-medium">{titleCase(currentUser.role)}</span>. In a live system this page would be restricted to Super Administrators. The demo role switcher allows access for review.
        </div>
      )}
      <div className="card p-4 grid gap-3 md:grid-cols-3">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search users..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="all">All roles</option>
          {roles.map((r) => <option key={r} value={r}>{titleCase(r)}</option>)}
        </select>
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-500">
                <th className="py-3 px-4 font-medium">User</th>
                <th className="py-3 px-4 font-medium">Role</th>
                <th className="py-3 px-4 font-medium">Scope</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50/50">
                  <td className="py-3 px-4"><p className="font-medium text-gray-900">{u.name}</p><p className="text-xs text-gray-500">{u.email}{u.phone ? ` · ${u.phone}` : ""}</p></td>
                  <td className="py-3 px-4">
                    <select className="text-xs border border-gray-200 rounded px-2 py-1.5 bg-white" value={u.role} onChange={(e) => updateRole(u.id, e.target.value as UserRole)}>
                      {roles.map((r) => <option key={r} value={r}>{titleCase(r)}</option>)}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{u.locationScope || "—"}</td>
                  <td className="py-3 px-4"><StatusBadge status={u.status} /></td>
                  <td className="py-3 px-4">
                    <button onClick={() => toggleStatus(u.id)} className="text-xs font-medium text-navy-700 hover:underline">
                      {u.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
