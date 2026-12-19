import type { Location } from "@/types";

export function getLocationById(locations: Location[], id: string) {
  return locations.find((l) => l.id === id);
}

export function formatLocation(loc?: Location | null) {
  if (!loc) return "—";
  return `${loc.area}, ${loc.town}, ${loc.district}`;
}

export function regions(locations: Location[]) {
  return Array.from(new Set(locations.map((l) => l.region)));
}

export function districtsByRegion(locations: Location[], region?: string) {
  return Array.from(new Set(locations.filter((l) => !region || l.region === region).map((l) => l.district)));
}

export function townsByDistrict(locations: Location[], district?: string) {
  return Array.from(new Set(locations.filter((l) => !district || l.district === district).map((l) => l.town)));
}

export function areasByTown(locations: Location[], town?: string) {
  return Array.from(new Set(locations.filter((l) => !town || l.town === town).map((l) => l.area)));
}
