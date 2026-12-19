import type { Tenant } from "@/types";

export function getTenantById(tenants: Tenant[], id: string) {
  return tenants.find((t) => t.id === id);
}

export function filterTenants(tenants: Tenant[], q: string, status: string) {
  const query = q.toLowerCase().trim();
  return tenants.filter((t) => {
    if (status && status !== "all" && t.status !== status) return false;
    if (query) {
      const hay = `${t.name} ${t.email} ${t.phone} ${t.occupation} ${t.employer}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}
