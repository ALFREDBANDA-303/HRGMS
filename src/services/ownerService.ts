import type { Owner } from "@/types";

export function getOwnerById(owners: Owner[], id: string) {
  return owners.find((o) => o.id === id);
}

export function filterOwners(owners: Owner[], q: string, type: string, verification: string) {
  const query = q.toLowerCase().trim();
  return owners.filter((o) => {
    if (type && type !== "all" && o.type !== type) return false;
    if (verification && verification !== "all" && o.verificationStatus !== verification) return false;
    if (query) {
      const hay = `${o.name} ${o.email} ${o.phone} ${o.address}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}
