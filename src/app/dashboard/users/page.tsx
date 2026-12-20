"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UsersRedirectPage() {
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard/settings"); }, [router]);
  return <div className="card p-6 text-sm text-gray-600">Redirecting to System Settings...</div>;
}
