"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Building2, UserPlus, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useData } from "@/context/DataContext";

const steps = [
  { id: 1, title: "Account", description: "Basic contact details" },
  { id: 2, title: "Personal details", description: "Identity and employment" },
  { id: 3, title: "Tenancy info", description: "Address and emergency contact" },
  { id: 4, title: "Security", description: "Create your password" },
  { id: 5, title: "Review", description: "Confirm and submit" },
];

function RegisterContent() {
  const { setData } = useData();
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirm: "", nationalId: "", occupation: "", employer: "", emergencyContact: "", address: "",
  });
  const [error, setError] = useState("");
  const propertyId = searchParams.get("property") || "";

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const validateStep = () => {
    if (step === 1) {
      if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return "Please fill in name, email, and phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please enter a valid email address.";
    }
    if (step === 4) {
      if (form.password.length < 6) return "Password should be at least 6 characters (demo).";
      if (form.password !== form.confirm) return "Passwords do not match.";
    }
    return "";
  };

  const next = () => {
    const msg = validateStep();
    if (msg) { setError(msg); return; }
    setError("");
    setStep((s) => Math.min(5, s + 1));
  };
  const back = () => { setError(""); setStep((s) => Math.max(1, s - 1)); };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = validateStep();
    if (msg) { setError(msg); return; }
    // final validation
    if (!form.name || !form.email || !form.phone || !form.password) { setError("Please complete the required fields."); setStep(1); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); setStep(4); return; }

    const now = new Date().toISOString();
    const today = now.slice(0, 10);
    const tenantId = `ten-${Date.now()}`;
    const userId = `usr-ten-${tenantId}`;
    const appId = propertyId ? `app-${Date.now()}` : null;

    setData((prev) => ({
      ...prev,
      tenants: [...prev.tenants, {
        id: tenantId, name: form.name, email: form.email, phone: form.phone, nationalId: form.nationalId || "Pending",
        occupation: form.occupation || "—", employer: form.employer || "—", emergencyContact: form.emergencyContact || "—",
        currentPropertyId: null, applicationIds: appId ? [appId] : [], agreementIds: [], paymentIds: [],
        status: "prospective", registrationStatus: "pending_review", joinedAt: today,
      }],
      users: [...prev.users, { id: userId, name: form.name, email: form.email, role: "tenant", phone: form.phone, status: "active", locationScope: "Tenant account" }],
      applications: appId ? [...prev.applications, {
        id: appId, propertyId, tenantId, status: "pending", submittedAt: today, updatedAt: today, moveInDate: today,
        monthlyIncomeMwK: 0, notes: "Submitted during tenant registration (demo).", reviewedBy: null,
      }] : prev.applications,
      notifications: [
        { id: `ntf-${Date.now()}`, title: "New tenant registration", message: `${form.name} registered and is awaiting verification.`, type: "info", read: false, createdAt: now, link: "/manage/admin/tenants" },
        ...prev.notifications,
      ],
      activities: [
        { id: `act-${Date.now()}`, actor: form.name, action: "submitted tenant registration", target: propertyId ? "with a property application" : "for account approval", createdAt: now, type: "user" },
        ...prev.activities,
      ],
    }));
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <div className="container-page py-6">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-navy-700 text-white flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <span className="font-semibold text-navy-900">HRGMS</span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-3xl animate-fade-up">
          <div className="card p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-700 mb-1">Tenant registration</p>
                <h1 className="text-2xl font-semibold text-gray-900">Create your account</h1>
                <p className="text-sm text-gray-600 mt-1">Complete the steps below. The System Owner will review your registration (demo workflow).</p>
              </div>
              {!submitted && <div className="text-sm font-medium text-navy-800 bg-navy-50 px-3 py-1.5 rounded-lg">Step {step} of {steps.length}</div>}
            </div>

            {!submitted && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <p className="text-sm font-medium text-gray-900">{steps[step - 1].title}</p>
                  <p className="text-xs text-gray-500">{steps[step - 1].description}</p>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {steps.map((s) => (
                    <div key={s.id} className="text-center">
                      <div className={`h-2 rounded-full ${s.id <= step ? "bg-navy-700" : "bg-gray-200"}`} />
                      <p className={`mt-2 text-[11px] ${s.id === step ? "text-navy-800 font-semibold" : "text-gray-500"}`}>{s.id}. {s.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {submitted ? (
              <div className="mt-8 rounded-lg bg-green-50 border border-green-200 p-8 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-3"><CheckCircle2 className="h-6 w-6" /></div>
                <h2 className="font-semibold text-green-900 text-lg">Registration submitted (demo)</h2>
                <p className="text-sm text-green-800 mt-2 max-w-md mx-auto">
                  {form.name}, your tenant account was created with status <span className="font-medium">Pending Review</span>. The System Owner can review and approve it from the admin portal.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <Link href="/login" className="btn-primary">Go to sign in</Link>
                  <Link href="/registration-status" className="btn-secondary">View registration status</Link>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8">
                {error && <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-gray-900">Step 1: Account details</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2"><label className="label">Full name <span className="text-red-500">*</span></label><input className="input" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Tadala Nkhoma" /></div>
                      <div><label className="label">Email address <span className="text-red-500">*</span></label><input className="input" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></div>
                      <div><label className="label">Phone number <span className="text-red-500">*</span></label><input className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+265 ..." /></div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-gray-900">Step 2: Personal details</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className="label">National ID</label><input className="input" value={form.nationalId} onChange={(e) => update("nationalId", e.target.value)} placeholder="MW-NID-XXXXXX" /></div>
                      <div><label className="label">Occupation</label><input className="input" value={form.occupation} onChange={(e) => update("occupation", e.target.value)} placeholder="e.g. Accountant" /></div>
                      <div className="sm:col-span-2"><label className="label">Employer</label><input className="input" value={form.employer} onChange={(e) => update("employer", e.target.value)} placeholder="e.g. National Bank of Malawi" /></div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-gray-900">Step 3: Tenancy information</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className="label">Current address / area</label><input className="input" value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Area / Town" /></div>
                      <div><label className="label">Emergency contact</label><input className="input" value={form.emergencyContact} onChange={(e) => update("emergencyContact", e.target.value)} placeholder="+265 ..." /></div>
                    </div>
                    {propertyId && <div className="rounded-lg bg-navy-50 border border-navy-100 px-3 py-2 text-sm text-navy-800">Property interest: <span className="font-medium">{propertyId}</span> (a demo application will be created on submission).</div>}
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-gray-900">Step 4: Security</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className="label">Password <span className="text-red-500">*</span></label><input className="input" type="password" value={form.password} onChange={(e) => update("password", e.target.value)} placeholder="Create a password" /></div>
                      <div><label className="label">Confirm password <span className="text-red-500">*</span></label><input className="input" type="password" value={form.confirm} onChange={(e) => update("confirm", e.target.value)} placeholder="Repeat password" /></div>
                    </div>
                    <p className="text-xs text-gray-500">Demo only — do not use a real password. Minimum 6 characters for this demo.</p>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-gray-900">Step 5: Review & submit</h2>
                    <div className="rounded-lg border border-gray-200 divide-y divide-gray-100 text-sm">
                      {[
                        ["Full name", form.name], ["Email", form.email], ["Phone", form.phone], ["National ID", form.nationalId || "—"],
                        ["Occupation", form.occupation || "—"], ["Employer", form.employer || "—"], ["Address", form.address || "—"],
                        ["Emergency contact", form.emergencyContact || "—"], ["Password", form.password ? "••••••••" : "—"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 px-4 py-3"><span className="text-gray-500">{k}</span><span className="font-medium text-gray-900 text-right">{v}</span></div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">By submitting, you confirm this is a demo registration. The System Owner will review and approve/reject your tenant account.</p>
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button type="button" onClick={back} className="btn-secondary" disabled={step === 1}>
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  {step < 5 ? (
                    <button type="button" onClick={next} className="btn-primary">
                      Next <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button type="submit" className="btn-primary">
                      <UserPlus className="h-4 w-4" /> Submit registration
                    </button>
                  )}
                </div>
              </form>
            )}

            {!submitted && (
              <p className="mt-6 text-sm text-gray-600 text-center">
                Already have an account? <Link href="/login" className="text-navy-700 font-medium hover:underline">Sign in</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center text-gray-500">Loading...</div>}>
      <RegisterContent />
    </Suspense>
  );
}

