"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { titleCase } from "@/lib/utils";

export default function ProfilePage() {
  const { currentUser, setData } = useData();
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) => u.id === currentUser.id ? { ...u, name, phone } : u),
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Account" title="My Profile" description="View and update your demo profile details." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <div className="h-14 w-14 rounded-full bg-navy-700 text-white flex items-center justify-center text-lg font-semibold">
            {currentUser.name.split(" ").filter(Boolean).slice(0,2).map((p)=>p[0]).join("").toUpperCase()}
          </div>
          <h2 className="mt-4 font-semibold text-gray-900">{currentUser.name}</h2>
          <p className="text-sm text-gray-600">{currentUser.email}</p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Role</span><span className="font-medium text-gray-900">{titleCase(currentUser.role)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><StatusBadge status={currentUser.status} /></div>
            <div className="flex justify-between"><span className="text-gray-500">Scope</span><span className="text-gray-900">{currentUser.locationScope || "—"}</span></div>
          </div>
        </div>
        <div className="card p-6 lg:col-span-2">
          <h2 className="font-semibold text-gray-900 mb-4">Profile details</h2>
          <form onSubmit={save} className="space-y-4 max-w-lg">
            <div>
              <label className="label">Full name</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="label">Email (read-only in demo)</label>
              <input className="input bg-gray-50" value={currentUser.email} readOnly />
            </div>
            <div>
              <label className="label">Phone</label>
              <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label className="label">Role (managed by admin / demo switcher)</label>
              <input className="input bg-gray-50" value={titleCase(currentUser.role)} readOnly />
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" className="btn-primary">Save changes</button>
              {saved && <span className="text-sm text-green-700">Saved (demo).</span>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
