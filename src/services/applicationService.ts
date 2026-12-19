import type { RentalApplication } from "@/types";

export function getApplicationById(applications: RentalApplication[], id: string) {
  return applications.find((a) => a.id === id);
}

export function filterApplications(applications: RentalApplication[], q: string, status: string, propertyNameById: Record<string, string>, tenantNameById: Record<string, string>) {
  const query = q.toLowerCase().trim();
  return applications.filter((a) => {
    if (status && status !== "all" && a.status !== status) return false;
    if (query) {
      const hay = `${a.id} ${propertyNameById[a.propertyId] || ""} ${tenantNameById[a.tenantId] || ""} ${a.notes}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}
