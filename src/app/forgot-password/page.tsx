"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, ArrowLeft, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <div className="container-page py-6">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-navy-700 text-white flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <span className="font-semibold text-navy-900">HRGMS</span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md card p-8">
          <h1 className="text-2xl font-semibold text-gray-900">Reset your password</h1>
          <p className="text-sm text-gray-600 mt-1">Enter your email and we&apos;ll send a reset link. (Demo only — no email is sent.)</p>
          {sent ? (
            <div className="mt-6 rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">
              If an account exists for <span className="font-medium">{email}</span>, a password reset link would be sent. This is a demo interface.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-4">
              <div>
                <label className="label">Email address</label>
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <button type="submit" className="btn-primary w-full"><Mail className="h-4 w-4" />Send reset link</button>
            </form>
          )}
          <Link href="/login" className="mt-6 inline-flex items-center gap-2 text-sm text-navy-700 hover:underline"><ArrowLeft className="h-4 w-4" />Back to sign in</Link>
        </div>
      </div>
    </div>
  );
}
