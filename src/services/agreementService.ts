import type { RentalAgreement } from "@/types";

export function getAgreementById(agreements: RentalAgreement[], id: string) {
  return agreements.find((a) => a.id === id);
}

export function filterAgreements(agreements: RentalAgreement[], q: string, status: string, propertyNameById: Record<string, string>, tenantNameById: Record<string, string>) {
  const query = q.toLowerCase().trim();
  return agreements.filter((a) => {
    if (status && status !== "all" && a.status !== status) return false;
    if (query) {
      const hay = `${a.id} ${propertyNameById[a.propertyId] || ""} ${tenantNameById[a.tenantId] || ""}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}
