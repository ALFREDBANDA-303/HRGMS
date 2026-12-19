import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMWK(amount: number): string {
  return `MWK ${amount.toLocaleString("en-MW")}`;
}

export function formatDate(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function formatDateTime(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function titleCase(s: string): string {
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function statusTone(status: string): "success" | "warning" | "danger" | "info" | "neutral" {
  const s = status.toLowerCase();
  if (["available", "active", "approved", "paid", "resolved", "verified", "occupied", "closed", "success"].includes(s)) return "success";
  if (["pending", "pending_approval", "under_review", "in_progress", "maintenance", "open", "draft", "pending_signature", "warning"].includes(s)) return "warning";
  if (["rejected", "overdue", "failed", "terminated", "inactive", "expired", "urgent", "unverified", "withdrawn", "error"].includes(s)) return "danger";
  if (["info", "prospective"].includes(s)) return "info";
  return "neutral";
}

export function initials(name: string): string {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}
