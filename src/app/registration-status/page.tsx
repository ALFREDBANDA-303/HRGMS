"use client";

import Link from "next/link";
import { Building2, Clock, CheckCircle2, XCircle, ArrowLeft } from "lucide-react";
import { useData } from "@/context/DataContext";
import { StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export default function RegistrationStatusPage() {
  const { data } = useData();
  const recentOwners = [...data.owners].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt)).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
      <div className="container-page py-6">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-navy-700 text-white flex items-center justify-center"><Building2 className="h-5 w-5" /></div>
          <span className="font-semibold text-navy-900">HRGMS</span>
        </Link>
      </div>
      <div className="flex-1 container-page py-6 max-w-4xl">
        <Link href="/register" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-navy-700 mb-4"><ArrowLeft className="h-4 w-4" />Back to registration</Link>
        <div className="card p-8">
          <h1 className="text-2xl font-semibold text-gray-900">Registration status</h1>
          <p className="text-sm text-gray-600 mt-1">Track owner registration and verification status. This demo view shows current owner records from local demo data.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <div className="flex items-center gap-2 text-green-800 font-medium"><CheckCircle2 className="h-4 w-4" />Verified</div>
              <p className="text-2xl font-semibold text-green-900 mt-2">{data.owners.filter((o) => o.verificationStatus === "verified").length}</p>
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
              <div className="flex items-center gap-2 text-amber-800 font-medium"><Clock className="h-4 w-4" />Pending</div>
              <p className="text-2xl font-semibold text-amber-900 mt-2">{data.owners.filter((o) => o.verificationStatus === "pending").length}</p>
            </div>
            <div className="rounded-lg bg-red-50 border border-red-200 p-4">
              <div className="flex items-center gap-2 text-red-800 font-medium"><XCircle className="h-4 w-4" />Unverified</div>
              <p className="text-2xl font-semibold text-red-900 mt-2">{data.owners.filter((o) => o.verificationStatus === "unverified").length}</p>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-500">
                  <th className="py-3 pr-4 font-medium">Owner</th>
                  <th className="py-3 pr-4 font-medium">Type</th>
                  <th className="py-3 pr-4 font-medium">Joined</th>
                  <th className="py-3 font-medium">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOwners.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-900">{o.name}</p>
                      <p className="text-xs text-gray-500">{o.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-gray-700 capitalize">{o.type}</td>
                    <td className="py-3 pr-4 text-gray-700">{formatDate(o.joinedAt)}</td>
                    <td className="py-3"><StatusBadge status={o.verificationStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex gap-3">
            <Link href="/login" className="btn-primary">Sign in</Link>
            <Link href="/contact" className="btn-secondary">Contact support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
