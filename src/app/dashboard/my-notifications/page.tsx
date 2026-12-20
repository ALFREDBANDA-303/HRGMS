"use client";

import { useData } from "@/context/DataContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function MyNotificationsPage() {
  const { data, setData, currentTenant } = useData();
  if (!currentTenant) return <div className="card p-6">No tenant profile found.</div>;

  const items = data.notifications; // demo-wide notifications; in real app would be per-tenant
  const markRead = (id: string) => setData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => n.id === id ? { ...n, read: true } : n) }));
  const markAll = () => setData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) }));

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="My account" title="My Notifications" description="Notifications relevant to your tenancy (demo)." action={<button className="btn-secondary" onClick={markAll}>Mark all read</button>} />
      <div className="card divide-y divide-gray-100">
        {items.map((n) => (
          <button key={n.id} onClick={() => markRead(n.id)} className={cn("w-full text-left p-4 hover:bg-gray-50", !n.read && "bg-navy-50/30")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-900">{n.title}</p>
                <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                <p className="text-xs text-gray-500 mt-2">{formatDateTime(n.createdAt)}</p>
              </div>
              {!n.read && <span className="mt-1 h-2 w-2 rounded-full bg-navy-700 flex-shrink-0" />}
            </div>
          </button>
        ))}
        {items.length === 0 && <div className="p-8 text-center text-sm text-gray-500">No notifications.</div>}
      </div>
    </div>
  );
}
