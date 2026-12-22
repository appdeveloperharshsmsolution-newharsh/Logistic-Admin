export type VehicleStatus = "Active" | "In Maintenance" | "Idle" | "Inactive";
export type DriverStatus = "Available" | "On Trip" | "Off Duty" | "Suspended";
export type TripStatus = "Scheduled" | "In Transit" | "Delivered" | "Delayed" | "Cancelled";
export type DispatchStatus = "Pending" | "Assigned" | "Dispatched" | "Completed";
export type MaintenanceStatus = "Scheduled" | "In Progress" | "Completed" | "Overdue";
export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue" | "Partially Paid";
export type PaymentStatus = "Completed" | "Pending" | "Failed" | "Refunded";
export type UserStatus = "Active" | "Inactive";

export interface Vehicle {
  id: string;
  registration: string;
  make: string;
  model: string;
  year: number;
  type: string;
  capacityTons: number;
  fuelType: string;
  status: VehicleStatus;
  odometerKm: number;
  driverId?: string | null;
  insuranceExpiry: string;
  fitnessExpiry?: string | null;
  vin?: string | null;
  notes?: string | null;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenseNo: string;
  licenseExpiry: string;
  experienceYears: number;
  status: DriverStatus;
  rating: number;
  vehicleId?: string;
  joinedOn: string;
  address: string;
  tripsCompleted: number;
}

export interface Route {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estHours: number;
  stops: string[];
  tollCost: number;
  active: boolean;
}

export interface Trip {
  id: string;
  routeId: string;
  vehicleId: string;
  driverId: string;
  customer: string;
  cargo: string;
  weightTons: number;
  startDate: string;
  endDate: string;
  status: TripStatus;
  freight: number;
  progress: number;
}

export interface Dispatch {
  id: string;
  tripId: string;
  vehicleId: string;
  driverId: string;
  scheduledAt: string;
  priority: "Low" | "Normal" | "High" | "Urgent";
  status: DispatchStatus;
  notes: string;
}

export interface FuelRecord {
  id: string;
  vehicleId: string;
  driverId: string;
  date: string;
  liters: number;
  pricePerLiter: number;
  odometerKm: number;
  station: string;
  paymentMode: string;
}

export interface Maintenance {
  id: string;
  vehicleId: string;
  type: string;
  description: string;
  scheduledDate: string;
  completedDate?: string;
  vendor: string;
  cost: number;
  status: MaintenanceStatus;
  odometerKm: number;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  vehicleId?: string;
  tripId?: string;
  paidBy: string;
  status: "Approved" | "Pending" | "Rejected";
}

export interface InvoiceItem {
  description: string;
  qty: number;
  rate: number;
}

export interface Invoice {
  id: string;
  customer: string;
  customerEmail: string;
  tripId?: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  taxPct: number;
  status: InvoiceStatus;
  paid: number;
}

export interface Payment {
  id: string;
  invoiceId: string;
  customer: string;
  amount: number;
  date: string;
  method: string;
  reference: string;
  status: PaymentStatus;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "alert" | "info" | "success" | "warning";
  time: string;
  read: boolean;
  link?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: UserStatus;
  lastLogin: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: Record<string, Array<"view" | "create" | "edit" | "delete">>;
}

// ───────────── Mobile app (LogiX) ─────────────
export type ShipmentStatus = "Pending" | "Picked Up" | "In Transit" | "Out for Delivery" | "Delivered" | "Cancelled";

export interface ShipmentContact {
  name: string;
  phone: string;
  address: string;
  city: string;
}

/** A row of the backend's shipment_view. */
export interface Shipment {
  id: string;
  customerId: string;
  pickup: ShipmentContact;
  dropoff: ShipmentContact;
  packageType: string;
  weightKg: number;
  vehicleType: "Bike" | "Mini Truck" | "Truck";
  express: boolean;
  insurance: boolean;
  notes?: string | null;
  distanceKm: number;
  price: number;
  discount: number;
  promoCode?: string | null;
  paymentMethod: "Wallet" | "UPI" | "Card" | "Cash";
  driverPay: number;
  status: ShipmentStatus;
  driverId?: string | null;
  acceptedAt?: string | null;
  deliveredAt?: string | null;
  eta?: string | null;
  deliveryOtp: string;
  rating?: number | null;
  cancelReason?: string | null;
  createdAt: string;
  fromCity: string;
  toCity: string;
  customerName: string;
  customerPhone: string;
  driverName?: string | null;
  driverPhone?: string | null;
  driverVehicle?: string | null;
}

export interface ShipmentDetail extends Shipment {
  events: { status: string; note: string; createdAt: string }[];
  messages: { id: number; sender: "customer" | "driver"; body: string; createdAt: string }[];
}

export interface ShipmentSummary {
  unassigned: number;
  active: number;
  deliveredToday: number;
  revenueToday: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  company?: string | null;
  wallet: number;
  rating: number;
  status: "Active" | "Blocked";
  lastLogin?: string | null;
  createdAt: string;
  shipments: number;
  spent: number;
}

export interface WalletTransaction {
  id: number;
  amount: number;
  kind: "Top-up" | "Payment" | "Refund" | "Adjustment";
  shipmentId?: string | null;
  note?: string | null;
  createdAt: string;
}

export interface Payout {
  id: string;
  driverId: string;
  amount: number;
  status: "Processing" | "Paid" | "Failed";
  createdAt: string;
  driverName: string;
  driverPhone: string;
  bankAccount?: string | null;
}
