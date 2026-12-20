"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle, AlertCircle } from "lucide-react";

export default function MyRegistrationPage() {
  const { currentTenant } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;

  const status = currentTenant.registrationStatus;
  const steps = [
    { label: "Registration submitted", done: true, note: `Submitted on ${formatDate(currentTenant.joinedAt)}` },
    { label: "System Owner review", done: status !== "pending_review", note: status === "pending_review" ? "Awaiting review by System Owner" : "Reviewed" },
    { label: "Decision", done: status === "approved" || status === "rejected" || status === "suspended", note: status === "approved" ? "Approved" : status === "rejected" ? "Rejected" : status === "suspended" ? "Suspended" : "Pending" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My account" title="My Registration Status" description="Track your tenant registration and verification progress." />
      <div className="card p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-sm text-gray-500">Current status</p>
            <div className="mt-2"><StatusBadge status={status} /></div>
          </div>
          <div className="text-sm text-gray-600">Tenant: <span className="font-medium text-gray-900">{currentTenant.name}</span></div>
        </div>
        <div className="mt-6 space-y-4">
          {steps.map((s, i) => (
            <div key={i} className="flex gap-3">
              <div className="mt-0.5">
                {s.done ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <Clock className="h-5 w-5 text-amber-500" />}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{s.label}</p>
                <p className="text-xs text-gray-500">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
        {status === "rejected" && <div className="mt-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800 flex gap-2"><XCircle className="h-4 w-4 mt-0.5" />Your registration was rejected. Please contact the System Owner for assistance.</div>}
        {status === "suspended" && <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800 flex gap-2"><AlertCircle className="h-4 w-4 mt-0.5" />Your account is suspended. Contact the System Owner for clarification.</div>}
        {status === "approved" && <div className="mt-6 rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">Your registration is approved. You can apply for properties and manage your tenancy from this dashboard.</div>}
      </div>
    </div>
  );
}
