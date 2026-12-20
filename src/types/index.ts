export type UserRole = "system_owner" | "tenant" | "guest" | "property_owner";

export type PropertyStatus = "available" | "occupied" | "maintenance" | "pending_approval" | "inactive";
export type ApplicationStatus = "pending" | "under_review" | "approved" | "rejected" | "withdrawn";
export type AgreementStatus = "draft" | "active" | "expired" | "terminated" | "pending_signature";
export type PaymentStatus = "paid" | "pending" | "overdue" | "failed" | "refunded";
export type MaintenanceStatus = "open" | "in_progress" | "resolved" | "closed";
export type MaintenancePriority = "low" | "medium" | "high" | "urgent";
export type OwnerType = "registered" | "unregistered";
export type VerificationStatus = "verified" | "pending" | "unverified";
export type TenantRegistrationStatus = "pending_review" | "approved" | "rejected" | "suspended";

export interface Location {
  id: string;
  country: string;
  region: "Southern" | "Central" | "Northern";
  district: string;
  town: string;
  area: string;
}

export interface Property {
  id: string;
  name: string;
  description: string;
  type: "Apartment" | "House" | "Townhouse" | "Commercial" | "Lodge" | "Studio";
  category: "Residential" | "Commercial" | "Hospitality";
  status: PropertyStatus;
  locationId: string;
  address: string;
  priceMwK: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  amenities: string[];
  images: string[];
  ownerId: string;
  managerId?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Owner {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: OwnerType;
  verificationStatus: VerificationStatus;
  nationalId?: string;
  address: string;
  locationId: string;
  propertyIds: string[];
  totalIncomeMwK: number;
  joinedAt: string;
  avatar?: string;
  plan?: "free_trial" | "starter" | "professional" | "enterprise";
  subscriptionStatus?: "trial" | "active" | "past_due" | "paused";
  trialEndsAt?: string;
  nextBillingDate?: string;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationalId: string;
  occupation: string;
  employer: string;
  emergencyContact: string;
  currentPropertyId?: string | null;
  applicationIds: string[];
  agreementIds: string[];
  paymentIds: string[];
  status: "active" | "prospective" | "former";
  registrationStatus: TenantRegistrationStatus;
  joinedAt: string;
  avatar?: string;
}

export interface RentalApplication {
  id: string;
  propertyId: string;
  tenantId: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
  moveInDate: string;
  monthlyIncomeMwK: number;
  notes: string;
  reviewedBy?: string | null;
}

export interface RentalAgreement {
  id: string;
  propertyId: string;
  tenantId: string;
  ownerId: string;
  status: AgreementStatus;
  startDate: string;
  endDate: string;
  monthlyRentMwK: number;
  depositMwK: number;
  paymentDueDay: number;
  terms: string[];
  signedAt?: string;
}

export interface Payment {
  id: string;
  agreementId: string;
  tenantId: string;
  propertyId: string;
  amountMwK: number;
  method: "Bank Transfer" | "Mobile Money" | "Cash" | "Card";
  status: PaymentStatus;
  type: "Rent" | "Deposit" | "Maintenance" | "Late Fee";
  dueDate: string;
  paidAt?: string;
  reference: string;
  notes?: string;
}

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  tenantId: string;
  title: string;
  description: string;
  category: "Plumbing" | "Electrical" | "Structural" | "Appliance" | "Security" | "Other";
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  reportedAt: string;
  updatedAt: string;
  assignedTo?: string;
  resolutionNotes?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface Activity {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
  type: "property" | "payment" | "application" | "maintenance" | "user" | "agreement";
}

export interface DashboardStats {
  totalProperties: number;
  occupiedProperties: number;
  availableProperties: number;
  maintenanceProperties: number;
  totalTenants: number;
  totalOwners: number;
  monthlyRevenueMwK: number;
  outstandingRentMwK: number;
  pendingApplications: number;
  openMaintenance: number;
  occupancyRate: number;
  collectionRate: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  avatar?: string;
  status: "active" | "inactive";
  locationScope?: string;
}

export interface ChartDatum {
  month?: string;
  name?: string;
  value?: number;
  collected?: number;
  outstanding?: number;
  occupancy?: number;
  [key: string]: string | number | undefined;
}
