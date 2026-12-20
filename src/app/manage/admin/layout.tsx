import { DashboardShell } from "@/components/layout/DashboardShell";

export default function ManageAdminLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
