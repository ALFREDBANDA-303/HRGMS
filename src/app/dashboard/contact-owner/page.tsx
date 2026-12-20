"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ContactOwnerPage() {
  const { currentTenant, setData } = useData();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      notifications: [{ id: `ntf-${Date.now()}`, title: `Message from ${currentTenant.name}`, message: `${subject}: ${message}`, type: "info", read: false, createdAt: now, link: "/dashboard/settings" }, ...prev.notifications],
      activities: [{ id: `act-${Date.now()}`, actor: currentTenant.name, action: "sent a message to Platform Administrator", target: subject, createdAt: now, type: "user" }, ...prev.activities],
    }));
    setSent(true);
    setSubject("");
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Support" title="Contact Platform Administrator" description="Send a message to the Platform Administrator regarding your tenancy (demo)." />
      <div className="card p-6 max-w-2xl">
        {sent && <div className="mb-4 rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800">Message sent (demo). The Platform Administrator will see it in notifications.</div>}
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label">From</label><input className="input bg-gray-50" value={`${currentTenant.name} (${currentTenant.email})`} readOnly /></div>
          <div><label className="label">Subject *</label><input className="input" required value={subject} onChange={(e)=>setSubject(e.target.value)} placeholder="e.g. Question about my lease" /></div>
          <div><label className="label">Message *</label><textarea className="input min-h-[140px]" required value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Write your message..." /></div>
          <button type="submit" className="btn-primary">Send message</button>
        </form>
      </div>
    </div>
  );
}

