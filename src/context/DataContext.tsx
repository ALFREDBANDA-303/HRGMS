"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import seed from "@/data/mock-data.json";
import type {
  Activity,
  DashboardStats,
  Location,
  MaintenanceRequest,
  Notification,
  Owner,
  Payment,
  Property,
  RentalAgreement,
  RentalApplication,
  Tenant,
  User,
  UserRole,
} from "@/types";

export interface AppData {
  locations: Location[];
  owners: Owner[];
  properties: Property[];
  tenants: Tenant[];
  applications: RentalApplication[];
  agreements: RentalAgreement[];
  payments: Payment[];
  maintenanceRequests: MaintenanceRequest[];
  notifications: Notification[];
  activities: Activity[];
  users: User[];
  dashboardStats: DashboardStats;
  charts: typeof seed.charts;
}

interface DataContextValue {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
  currentUser: User;
  currentTenant: Tenant | null;
  setCurrentUserById: (id: string) => void;
  role: UserRole;
  resetDemoData: () => void;
  hydrated: boolean;
}

const DataContext = createContext<DataContextValue | null>(null);

const STORAGE_KEY = "hrgms-demo-data-v2";
const USER_KEY = "hrgms-demo-user-v2";

function cloneSeed(): AppData {
  return JSON.parse(JSON.stringify(seed)) as AppData;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(cloneSeed());
  const [currentUserId, setCurrentUserId] = useState<string>("usr-owner");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const rawUser = window.localStorage.getItem(USER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppData;
        // basic shape check
        if (parsed && Array.isArray(parsed.properties) && Array.isArray(parsed.users)) {
          setData(parsed);
        }
      }
      if (rawUser) setCurrentUserId(rawUser);
    } catch {
      // ignore corrupt local data
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(USER_KEY, currentUserId);
    } catch {
      // ignore
    }
  }, [currentUserId, hydrated]);

  const currentUser = useMemo(() => {
    return data.users.find((u) => u.id === currentUserId) ?? data.users[0];
  }, [data.users, currentUserId]);

  const currentTenant = useMemo(() => {
    if (currentUser.role !== "tenant") return null;
    return data.tenants.find((t) => t.email.toLowerCase() === currentUser.email.toLowerCase()) ?? null;
  }, [currentUser, data.tenants]);

  const value: DataContextValue = {
    data,
    setData,
    currentUser,
    currentTenant,
    setCurrentUserById: setCurrentUserId,
    role: currentUser.role,
    resetDemoData: () => {
      setData(cloneSeed());
      setCurrentUserId("usr-owner");
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(USER_KEY);
      } catch {
        // ignore
      }
    },
    hydrated,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
