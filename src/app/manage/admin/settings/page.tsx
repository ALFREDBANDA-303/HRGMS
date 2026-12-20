"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useData } from "@/context/DataContext";

export default function AdminPlatformSettingsPage() {
  const { resetDemoData } = useData();
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    platformName: "HRGMS",
    companyName: "Kweza Digital Solutions Ltd",
    supportEmail: "info@kwezadigitalsolutions.com",
    whatsapp: "+265 000 000 000",
    trialDays: 14,
    currency: "USD",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Administrator"
        title="Platform Settings"
        description="Platform-level configuration and oversight settings (demo)."
      />

      {saved && <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800">Settings saved (demo only, not persisted to backend).</div>}

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Platform details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="label">Platform name</label><input className="input" value={settings.platformName} onChange={(e) => setSettings({ ...settings, platformName: e.target.value })} /></div>
          <div><label className="label">Company</label><input className="input" value={settings.companyName} onChange={(e) => setSettings({ ...settings, companyName: e.target.value })} /></div>
          <div><label className="label">Support email</label><input className="input" value={settings.supportEmail} onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })} /></div>
          <div><label className="label">WhatsApp number</label><input className="input" value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} /></div>
          <div><label className="label">Free trial days</label><input className="input" type="number" min={0} value={settings.trialDays} onChange={(e) => setSettings({ ...settings, trialDays: Number(e.target.value) })} /></div>
          <div><label className="label">Subscription currency</label><input className="input" value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} /></div>
        </div>
        <div className="mt-5 flex gap-3">
          <button className="btn-primary" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 2500); }}>Save settings</button>
          <button className="btn-secondary" onClick={() => { if (confirm("Reset demo data to defaults?")) resetDemoData(); }}>Reset demo data</button>
        </div>
      </div>

      <div className="card p-6 bg-amber-50 border-amber-200">
        <h2 className="font-semibold text-amber-900 mb-2">Platform policy note</h2>
        <p className="text-sm text-amber-800">HRGMS subscription payments are collected by Kweza Digital Solutions Ltd (platform fee). Rental payments are made directly between tenants and property owners. Kweza Digital Solutions Ltd does not collect, hold, or receive rental money.</p>
      </div>
    </div>
  );
}
