import type { Payment } from "@/types";

export function getPaymentById(payments: Payment[], id: string) {
  return payments.find((p) => p.id === id);
}

export function filterPayments(payments: Payment[], q: string, status: string, method: string) {
  const query = q.toLowerCase().trim();
  return payments.filter((p) => {
    if (status && status !== "all" && p.status !== status) return false;
    if (method && method !== "all" && p.method !== method) return false;
    if (query) {
      const hay = `${p.reference} ${p.type} ${p.notes || ""} ${p.id}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function summarizePayments(payments: Payment[]) {
  const collected = payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amountMwK, 0);
  const pending = payments.filter((p) => p.status === "pending").reduce((s, p) => s + p.amountMwK, 0);
  const overdue = payments.filter((p) => p.status === "overdue").reduce((s, p) => s + p.amountMwK, 0);
  return { collected, pending, overdue, total: collected + pending + overdue };
}
