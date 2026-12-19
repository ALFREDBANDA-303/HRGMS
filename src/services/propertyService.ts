import type { Property, PropertyStatus } from "@/types";

export interface PropertyFilters {
  q?: string;
  status?: PropertyStatus | "all";
  locationId?: string;
  region?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
}

export function filterProperties(properties: Property[], filters: PropertyFilters, locationsById: Record<string, { region: string; town: string; area: string; district: string }>) {
  const q = (filters.q || "").toLowerCase().trim();
  return properties.filter((p) => {
    if (filters.status && filters.status !== "all" && p.status !== filters.status) return false;
    if (filters.locationId && p.locationId !== filters.locationId) return false;
    if (filters.type && filters.type !== "all" && p.type !== filters.type) return false;
    if (filters.minPrice && p.priceMwK < filters.minPrice) return false;
    if (filters.maxPrice && p.priceMwK > filters.maxPrice) return false;
    const loc = locationsById[p.locationId];
    if (filters.region && filters.region !== "all" && loc?.region !== filters.region) return false;
    if (q) {
      const hay = `${p.name} ${p.description} ${p.type} ${p.address} ${loc?.area || ""} ${loc?.town || ""} ${loc?.district || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function getPropertyById(properties: Property[], id: string) {
  return properties.find((p) => p.id === id);
}

export function sortProperties(properties: Property[], sort: string) {
  const copy = [...properties];
  switch (sort) {
    case "price_asc": return copy.sort((a, b) => a.priceMwK - b.priceMwK);
    case "price_desc": return copy.sort((a, b) => b.priceMwK - a.priceMwK);
    case "newest": return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "name": return copy.sort((a, b) => a.name.localeCompare(b.name));
    default: return copy;
  }
}
