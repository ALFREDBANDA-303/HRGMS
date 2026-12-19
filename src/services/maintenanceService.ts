import type { MaintenanceRequest } from "@/types";

export function getMaintenanceById(items: MaintenanceRequest[], id: string) {
  return items.find((m) => m.id === id);
}

export function filterMaintenance(items: MaintenanceRequest[], q: string, status: string, priority: string) {
  const query = q.toLowerCase().trim();
  return items.filter((m) => {
    if (status && status !== "all" && m.status !== status) return false;
    if (priority && priority !== "all" && m.priority !== priority) return false;
    if (query) {
      const hay = `${m.title} ${m.description} ${m.category} ${m.id}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}
