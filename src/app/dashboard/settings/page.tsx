"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";

export default function SettingsPage() {
  const { data, role, resetDemoData } = useData();
  if (role !== "system_owner") return <div className="card p-6">Access denied. This page is for the System Owner only (demo restriction).</div>;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Platform Administrator" title="System Settings" description="Platform configuration and demo controls (frontend-only)." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Platform summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Platform</span><span className="font-medium text-gray-900">HRGMS (Malawi)</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Mode</span><span className="font-medium text-gray-900">Frontend demo</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Registered users</span><span className="font-medium text-gray-900">{data.users.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Tenants</span><span className="font-medium text-gray-900">{data.tenants.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Properties</span><span className="font-medium text-gray-900">{data.properties.length}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Data storage</span><span className="font-medium text-gray-900">Local browser (demo)</span></div>
          </div>
        </div>
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Demo controls</h2>
          <p className="text-sm text-gray-600 mb-4">Reset all demo data to the original seed state. This clears local changes (applications, status updates, added records).</p>
          <button onClick={resetDemoData} className="btn-danger">Reset demo data</button>
        </div>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">User accounts (demo)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200"><tr className="text-left text-gray-500"><th className="py-3 px-4 font-medium">Name</th><th className="py-3 px-4 font-medium">Email</th><th className="py-3 px-4 font-medium">Role</th><th className="py-3 px-4 font-medium">Status</th></tr></thead>
            <tbody className="divide-y divide-gray-100">
              {data.users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4 font-medium text-gray-900">{u.name}</td>
                  <td className="py-3 px-4 text-gray-700">{u.email}</td>
                  <td className="py-3 px-4 text-gray-700 capitalize">{u.role.replace(/_/g, " ")}</td>
                  <td className="py-3 px-4"><StatusBadge status={u.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

