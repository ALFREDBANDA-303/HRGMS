import type { AppData } from "@/context/DataContext";

export function computeStats(data: AppData) {
  const totalProperties = data.properties.length;
  const occupiedProperties = data.properties.filter((p) => p.status === "occupied").length;
  const availableProperties = data.properties.filter((p) => p.status === "available").length;
  const maintenanceProperties = data.properties.filter((p) => p.status === "maintenance").length;
  const totalTenants = data.tenants.length;
  const totalOwners = data.owners.length;
  const monthlyRevenueMwK = data.payments.filter((p) => p.status === "paid" && p.type === "Rent").reduce((s, p) => s + p.amountMwK, 0);
  const outstandingRentMwK = data.payments.filter((p) => (p.status === "pending" || p.status === "overdue") && p.type === "Rent").reduce((s, p) => s + p.amountMwK, 0);
  const pendingApplications = data.applications.filter((a) => a.status === "pending" || a.status === "under_review").length;
  const openMaintenance = data.maintenanceRequests.filter((m) => m.status === "open" || m.status === "in_progress").length;
  const occupancyRate = totalProperties ? Math.round((occupiedProperties / totalProperties) * 100) : 0;
  const denom = monthlyRevenueMwK + outstandingRentMwK;
  const collectionRate = denom ? Math.round((monthlyRevenueMwK / denom) * 100) : 0;
  return {
    totalProperties,
    occupiedProperties,
    availableProperties,
    maintenanceProperties,
    totalTenants,
    totalOwners,
    monthlyRevenueMwK,
    outstandingRentMwK,
    pendingApplications,
    openMaintenance,
    occupancyRate,
    collectionRate,
  };
}
