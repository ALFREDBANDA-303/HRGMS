"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";

export default function MyProfilePage() {
  const { currentTenant, setData } = useData();
  const [phone, setPhone] = useState(currentTenant?.phone || "");
  const [occupation, setOccupation] = useState(currentTenant?.occupation || "");
  const [employer, setEmployer] = useState(currentTenant?.employer || "");
  const [emergencyContact, setEmergencyContact] = useState(currentTenant?.emergencyContact || "");
  const [saved, setSaved] = useState(false);

  if (!currentTenant) return <div className="card p-6">No tenant profile found for this account.</div>;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      tenants: prev.tenants.map((t) => t.id === currentTenant.id ? { ...t, phone, occupation, employer, emergencyContact } : t),
      users: prev.users.map((u) => u.email.toLowerCase() === currentTenant.email.toLowerCase() ? { ...u, phone } : u),
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My account" title="My Profile" description="View and update your personal information. Only your own profile is shown." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900">{currentTenant.name}</h2>
          <p className="text-sm text-gray-600">{currentTenant.email}</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3"><span className="text-gray-500">National ID</span><span className="text-gray-900">{currentTenant.nationalId}</span></div>
            <div className="flex justify-between gap-3"><span className="text-gray-500">Registration</span><StatusBadge status={currentTenant.registrationStatus} /></div>
            <div className="flex justify-between gap-3"><span className="text-gray-500">Account status</span><StatusBadge status={currentTenant.status} /></div>
          </div>
        </div>
        <div className="card p-6 lg:col-span-2">
          <h3 className="font-semibold text-gray-900 mb-4">Update personal details</h3>
          <form onSubmit={save} className="space-y-4 max-w-lg">
            <div><label className="label">Full name (read-only)</label><input className="input bg-gray-50" value={currentTenant.name} readOnly /></div>
            <div><label className="label">Email (read-only)</label><input className="input bg-gray-50" value={currentTenant.email} readOnly /></div>
            <div><label className="label">Phone</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
            <div><label className="label">Occupation</label><input className="input" value={occupation} onChange={(e) => setOccupation(e.target.value)} /></div>
            <div><label className="label">Employer</label><input className="input" value={employer} onChange={(e) => setEmployer(e.target.value)} /></div>
            <div><label className="label">Emergency contact</label><input className="input" value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} /></div>
            <div className="flex items-center gap-3"><button type="submit" className="btn-primary">Save changes</button>{saved && <span className="text-sm text-green-700">Saved (demo).</span>}</div>
          </form>
        </div>
      </div>
    </div>
  );
}
