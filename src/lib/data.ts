// Mock data for the admin panel. Replace these with API calls when the backend is ready.
import type {
  Dispatch, Driver, Expense, FuelRecord, Invoice, Maintenance, Notification,
  Payment, Role, Route, Trip, User, Vehicle,
} from "./types";

export const vehicles: Vehicle[] = [
  { id: "VH-1001", registration: "MH 12 AB 4521", make: "Tata", model: "Signa 4825.TK", year: 2022, type: "Tipper", capacityTons: 25, fuelType: "Diesel", status: "Active", odometerKm: 84210, driverId: "DR-201", insuranceExpiry: "2027-03-14", fitnessExpiry: "2027-08-01", vin: "MAT448025N1234567" },
  { id: "VH-1002", registration: "MH 14 CD 7788", make: "Ashok Leyland", model: "Ecomet 1615", year: 2021, type: "Container", capacityTons: 10, fuelType: "Diesel", status: "Active", odometerKm: 121530, driverId: "DR-202", insuranceExpiry: "2027-01-22", fitnessExpiry: "2026-12-30", vin: "MB1ECO1615M887766" },
  { id: "VH-1003", registration: "GJ 01 EF 3300", make: "Eicher", model: "Pro 3015", year: 2023, type: "Box Truck", capacityTons: 9, fuelType: "Diesel", status: "In Maintenance", odometerKm: 40120, insuranceExpiry: "2027-06-10", fitnessExpiry: "2028-02-11", vin: "MC2PRO3015P003300" },
  { id: "VH-1004", registration: "KA 05 GH 9012", make: "BharatBenz", model: "2823R", year: 2020, type: "Trailer", capacityTons: 28, fuelType: "Diesel", status: "Active", odometerKm: 198400, driverId: "DR-204", insuranceExpiry: "2026-12-28", fitnessExpiry: "2027-04-19", vin: "MEC2823R0L9012345" },
  { id: "VH-1005", registration: "DL 01 JK 5566", make: "Mahindra", model: "Blazo X 35", year: 2022, type: "Tanker", capacityTons: 22, fuelType: "Diesel", status: "Idle", odometerKm: 72300, insuranceExpiry: "2027-09-05", fitnessExpiry: "2027-11-30", vin: "MA1BLZX35N5566778" },
  { id: "VH-1006", registration: "TN 09 LM 1122", make: "Tata", model: "Ace Gold EV", year: 2024, type: "Mini Truck", capacityTons: 1, fuelType: "Electric", status: "Active", odometerKm: 15800, driverId: "DR-206", insuranceExpiry: "2027-10-02", fitnessExpiry: "2029-10-02", vin: "MAT1ACEEV24112233" },
  { id: "VH-1007", registration: "RJ 14 NP 8890", make: "Ashok Leyland", model: "Dost+", year: 2019, type: "Pickup", capacityTons: 1.5, fuelType: "CNG", status: "Inactive", odometerKm: 231000, insuranceExpiry: "2026-11-30", fitnessExpiry: "2026-12-20", vin: "MB1DOSTP19889012" },
  { id: "VH-1008", registration: "MH 04 QR 2468", make: "Eicher", model: "Pro 2049", year: 2023, type: "Box Truck", capacityTons: 5, fuelType: "Diesel", status: "Active", odometerKm: 36550, driverId: "DR-203", insuranceExpiry: "2027-05-18", fitnessExpiry: "2028-05-18", vin: "MC2PRO2049P246813" },
];

export const drivers: Driver[] = [
  { id: "DR-201", name: "Rajesh Kumar", phone: "+91 98200 11223", email: "rajesh.k@fleetflow.in", licenseNo: "MH12 20150012345", licenseExpiry: "2028-04-11", experienceYears: 12, status: "On Trip", rating: 4.8, vehicleId: "VH-1001", joinedOn: "2019-06-01", address: "Hadapsar, Pune, MH", tripsCompleted: 642 },
  { id: "DR-202", name: "Suresh Patil", phone: "+91 98220 44556", email: "suresh.p@fleetflow.in", licenseNo: "MH14 20170098765", licenseExpiry: "2027-02-09", experienceYears: 9, status: "On Trip", rating: 4.6, vehicleId: "VH-1002", joinedOn: "2020-01-15", address: "Chinchwad, Pune, MH", tripsCompleted: 488 },
  { id: "DR-203", name: "Amit Sharma", phone: "+91 99300 77889", email: "amit.s@fleetflow.in", licenseNo: "MH04 20180034567", licenseExpiry: "2029-07-21", experienceYears: 7, status: "Available", rating: 4.4, vehicleId: "VH-1008", joinedOn: "2021-03-10", address: "Thane West, MH", tripsCompleted: 356 },
  { id: "DR-204", name: "Mohammed Irfan", phone: "+91 97400 22334", email: "irfan.m@fleetflow.in", licenseNo: "KA05 20120056789", licenseExpiry: "2027-01-05", experienceYears: 15, status: "On Trip", rating: 4.9, vehicleId: "VH-1004", joinedOn: "2018-08-20", address: "Whitefield, Bengaluru, KA", tripsCompleted: 811 },
  { id: "DR-205", name: "Harpreet Singh", phone: "+91 98110 55667", email: "harpreet.s@fleetflow.in", licenseNo: "DL01 20160078901", licenseExpiry: "2026-12-31", experienceYears: 10, status: "Off Duty", rating: 4.5, joinedOn: "2019-11-05", address: "Dwarka, New Delhi, DL", tripsCompleted: 520 },
  { id: "DR-206", name: "Karthik R", phone: "+91 94440 88990", email: "karthik.r@fleetflow.in", licenseNo: "TN09 20200011122", licenseExpiry: "2030-05-14", experienceYears: 4, status: "Available", rating: 4.2, vehicleId: "VH-1006", joinedOn: "2022-07-01", address: "T. Nagar, Chennai, TN", tripsCompleted: 198 },
  { id: "DR-207", name: "Vikram Meena", phone: "+91 98290 33445", email: "vikram.m@fleetflow.in", licenseNo: "RJ14 20140045678", licenseExpiry: "2026-10-30", experienceYears: 11, status: "Suspended", rating: 3.6, joinedOn: "2020-04-12", address: "Jaipur, RJ", tripsCompleted: 402 },
];

export const routes: Route[] = [
  { id: "RT-301", name: "Pune → Mumbai Express", origin: "Pune, MH", destination: "Mumbai, MH", distanceKm: 150, estHours: 3.5, stops: ["Lonavala", "Panvel"], tollCost: 640, active: true },
  { id: "RT-302", name: "Mumbai → Ahmedabad", origin: "Mumbai, MH", destination: "Ahmedabad, GJ", distanceKm: 525, estHours: 10, stops: ["Vapi", "Surat", "Vadodara"], tollCost: 1850, active: true },
  { id: "RT-303", name: "Bengaluru → Chennai", origin: "Bengaluru, KA", destination: "Chennai, TN", distanceKm: 346, estHours: 6.5, stops: ["Hosur", "Vellore"], tollCost: 1120, active: true },
  { id: "RT-304", name: "Delhi → Jaipur", origin: "New Delhi, DL", destination: "Jaipur, RJ", distanceKm: 281, estHours: 5, stops: ["Gurugram", "Neemrana", "Kotputli"], tollCost: 980, active: true },
  { id: "RT-305", name: "Pune → Hyderabad", origin: "Pune, MH", destination: "Hyderabad, TS", distanceKm: 560, estHours: 11, stops: ["Solapur", "Zaheerabad"], tollCost: 1690, active: false },
];

export const trips: Trip[] = [
  { id: "TR-5001", routeId: "RT-301", vehicleId: "VH-1001", driverId: "DR-201", customer: "Reliance Retail", cargo: "FMCG goods", weightTons: 18, startDate: "2026-12-16", endDate: "2026-12-16", status: "In Transit", freight: 28500, progress: 62 },
  { id: "TR-5002", routeId: "RT-302", vehicleId: "VH-1002", driverId: "DR-202", customer: "Amul Dairy", cargo: "Packaged dairy", weightTons: 8, startDate: "2026-12-15", endDate: "2026-12-16", status: "Delayed", freight: 54000, progress: 48 },
  { id: "TR-5003", routeId: "RT-303", vehicleId: "VH-1004", driverId: "DR-204", customer: "Tata Steel", cargo: "Steel coils", weightTons: 26, startDate: "2026-12-16", endDate: "2026-12-17", status: "In Transit", freight: 72000, progress: 30 },
  { id: "TR-5004", routeId: "RT-304", vehicleId: "VH-1008", driverId: "DR-203", customer: "Flipkart", cargo: "E-commerce parcels", weightTons: 4, startDate: "2026-12-18", endDate: "2026-12-18", status: "Scheduled", freight: 21000, progress: 0 },
  { id: "TR-4998", routeId: "RT-301", vehicleId: "VH-1006", driverId: "DR-206", customer: "BigBasket", cargo: "Groceries", weightTons: 0.9, startDate: "2026-12-14", endDate: "2026-12-14", status: "Delivered", freight: 6500, progress: 100 },
  { id: "TR-4995", routeId: "RT-302", vehicleId: "VH-1001", driverId: "DR-201", customer: "Asian Paints", cargo: "Paint drums", weightTons: 20, startDate: "2026-12-11", endDate: "2026-12-12", status: "Delivered", freight: 51000, progress: 100 },
  { id: "TR-4990", routeId: "RT-303", vehicleId: "VH-1004", driverId: "DR-204", customer: "Hindustan Unilever", cargo: "Home care", weightTons: 22, startDate: "2026-12-09", endDate: "2026-12-10", status: "Delivered", freight: 66000, progress: 100 },
  { id: "TR-4987", routeId: "RT-304", vehicleId: "VH-1005", driverId: "DR-205", customer: "Indian Oil", cargo: "Lubricants", weightTons: 15, startDate: "2026-12-08", endDate: "2026-12-08", status: "Cancelled", freight: 0, progress: 0 },
  { id: "TR-4982", routeId: "RT-301", vehicleId: "VH-1002", driverId: "DR-202", customer: "Reliance Retail", cargo: "Apparel", weightTons: 6, startDate: "2026-12-05", endDate: "2026-12-05", status: "Delivered", freight: 19500, progress: 100 },
];

export const dispatches: Dispatch[] = [
  { id: "DS-801", tripId: "TR-5001", vehicleId: "VH-1001", driverId: "DR-201", scheduledAt: "2026-12-16T06:00", priority: "High", status: "Dispatched", notes: "Dock 4 pickup" },
  { id: "DS-802", tripId: "TR-5002", vehicleId: "VH-1002", driverId: "DR-202", scheduledAt: "2026-12-15T22:00", priority: "Urgent", status: "Dispatched", notes: "Reefer temp 4°C" },
  { id: "DS-803", tripId: "TR-5003", vehicleId: "VH-1004", driverId: "DR-204", scheduledAt: "2026-12-16T05:30", priority: "Normal", status: "Dispatched", notes: "" },
  { id: "DS-804", tripId: "TR-5004", vehicleId: "VH-1008", driverId: "DR-203", scheduledAt: "2026-12-18T07:00", priority: "Normal", status: "Assigned", notes: "Collect e-way bill" },
  { id: "DS-805", tripId: "", vehicleId: "", driverId: "", scheduledAt: "2026-12-19T09:00", priority: "Low", status: "Pending", notes: "Awaiting vehicle allocation – Mumbai to Surat" },
];

export const fuelRecords: FuelRecord[] = [
  { id: "FL-9001", vehicleId: "VH-1001", driverId: "DR-201", date: "2026-12-15", liters: 210, pricePerLiter: 90.2, odometerKm: 84010, station: "IOCL Hadapsar", paymentMode: "Fuel Card" },
  { id: "FL-9002", vehicleId: "VH-1002", driverId: "DR-202", date: "2026-12-15", liters: 140, pricePerLiter: 90.5, odometerKm: 121300, station: "HPCL Talegaon", paymentMode: "Fuel Card" },
  { id: "FL-9003", vehicleId: "VH-1004", driverId: "DR-204", date: "2026-12-14", liters: 260, pricePerLiter: 88.9, odometerKm: 198100, station: "BPCL Hosur", paymentMode: "UPI" },
  { id: "FL-9004", vehicleId: "VH-1008", driverId: "DR-203", date: "2026-12-13", liters: 85, pricePerLiter: 90.1, odometerKm: 36400, station: "Shell Thane", paymentMode: "Cash" },
  { id: "FL-9005", vehicleId: "VH-1001", driverId: "DR-201", date: "2026-12-11", liters: 205, pricePerLiter: 90.0, odometerKm: 83350, station: "IOCL Vapi", paymentMode: "Fuel Card" },
  { id: "FL-9006", vehicleId: "VH-1005", driverId: "DR-205", date: "2026-12-07", liters: 180, pricePerLiter: 89.6, odometerKm: 72200, station: "IOCL Dwarka", paymentMode: "Fuel Card" },
];

export const maintenance: Maintenance[] = [
  { id: "MN-601", vehicleId: "VH-1003", type: "Engine Overhaul", description: "Replace piston rings and gaskets", scheduledDate: "2026-12-14", vendor: "Eicher Service, Ahmedabad", cost: 48000, status: "In Progress", odometerKm: 40120 },
  { id: "MN-602", vehicleId: "VH-1002", type: "Oil Change", description: "Engine oil + filter replacement", scheduledDate: "2026-12-20", vendor: "QuickLube Pune", cost: 6500, status: "Scheduled", odometerKm: 121530 },
  { id: "MN-603", vehicleId: "VH-1004", type: "Tyre Replacement", description: "Replace 4 rear tyres", scheduledDate: "2026-12-10", vendor: "MRF Tyres Bengaluru", cost: 88000, status: "Overdue", odometerKm: 198400 },
  { id: "MN-604", vehicleId: "VH-1001", type: "Brake Service", description: "Brake pad and drum inspection", scheduledDate: "2026-12-02", completedDate: "2026-12-02", vendor: "Tata Motors Service", cost: 12400, status: "Completed", odometerKm: 82000 },
  { id: "MN-605", vehicleId: "VH-1006", type: "Battery Check", description: "EV battery health diagnostics", scheduledDate: "2026-12-28", vendor: "Tata EV Care", cost: 2500, status: "Scheduled", odometerKm: 15800 },
];

export const expenses: Expense[] = [
  { id: "EX-701", category: "Toll", description: "Mumbai–Pune expressway toll", amount: 640, date: "2026-12-16", vehicleId: "VH-1001", tripId: "TR-5001", paidBy: "Rajesh Kumar", status: "Approved" },
  { id: "EX-702", category: "Driver Allowance", description: "Night halt allowance", amount: 1200, date: "2026-12-15", vehicleId: "VH-1002", tripId: "TR-5002", paidBy: "Suresh Patil", status: "Pending" },
  { id: "EX-703", category: "Repairs", description: "Puncture repair", amount: 450, date: "2026-12-14", vehicleId: "VH-1004", paidBy: "Mohammed Irfan", status: "Approved" },
  { id: "EX-704", category: "Office", description: "Stationery and printing", amount: 3200, date: "2026-12-12", paidBy: "Admin", status: "Approved" },
  { id: "EX-705", category: "Parking", description: "Overnight parking – Surat", amount: 300, date: "2026-12-11", vehicleId: "VH-1001", tripId: "TR-4995", paidBy: "Rajesh Kumar", status: "Rejected" },
  { id: "EX-706", category: "Loading/Unloading", description: "Labour charges at warehouse", amount: 2500, date: "2026-12-10", vehicleId: "VH-1004", tripId: "TR-4990", paidBy: "Mohammed Irfan", status: "Approved" },
];

export const invoices: Invoice[] = [
  { id: "INV-2026-118", customer: "Reliance Retail", customerEmail: "ap@relianceretail.com", tripId: "TR-4982", issueDate: "2026-12-06", dueDate: "2026-12-21", items: [{ description: "Freight – Pune → Mumbai (TR-4982)", qty: 1, rate: 19500 }, { description: "Loading charges", qty: 1, rate: 1500 }], taxPct: 12, status: "Sent", paid: 0 },
  { id: "INV-2026-117", customer: "Hindustan Unilever", customerEmail: "payables@hul.co.in", tripId: "TR-4990", issueDate: "2026-12-10", dueDate: "2026-12-25", items: [{ description: "Freight – Bengaluru → Chennai (TR-4990)", qty: 1, rate: 66000 }], taxPct: 12, status: "Paid", paid: 73920 },
  { id: "INV-2026-116", customer: "Asian Paints", customerEmail: "finance@asianpaints.com", tripId: "TR-4995", issueDate: "2026-12-12", dueDate: "2026-12-27", items: [{ description: "Freight – Mumbai → Ahmedabad (TR-4995)", qty: 1, rate: 51000 }, { description: "Detention charges", qty: 2, rate: 1500 }], taxPct: 12, status: "Partially Paid", paid: 30000 },
  { id: "INV-2026-115", customer: "BigBasket", customerEmail: "accounts@bigbasket.com", tripId: "TR-4998", issueDate: "2026-12-14", dueDate: "2026-12-29", items: [{ description: "Freight – Pune → Mumbai (TR-4998)", qty: 1, rate: 6500 }], taxPct: 12, status: "Draft", paid: 0 },
  { id: "INV-2026-109", customer: "Amul Dairy", customerEmail: "ap@amul.coop", issueDate: "2026-11-15", dueDate: "2026-11-30", items: [{ description: "Monthly contract – November", qty: 1, rate: 145000 }], taxPct: 12, status: "Overdue", paid: 0 },
];

export const payments: Payment[] = [
  { id: "PAY-4401", invoiceId: "INV-2026-117", customer: "Hindustan Unilever", amount: 73920, date: "2026-12-15", method: "NEFT", reference: "HDFC00098812", status: "Completed" },
  { id: "PAY-4400", invoiceId: "INV-2026-116", customer: "Asian Paints", amount: 30000, date: "2026-12-14", method: "RTGS", reference: "ICIC00456123", status: "Completed" },
  { id: "PAY-4399", invoiceId: "INV-2026-118", customer: "Reliance Retail", amount: 23520, date: "2026-12-16", method: "UPI", reference: "UPI3344556677", status: "Pending" },
  { id: "PAY-4398", invoiceId: "INV-2026-109", customer: "Amul Dairy", amount: 162400, date: "2026-12-01", method: "Cheque", reference: "CHQ 004512", status: "Failed" },
  { id: "PAY-4397", invoiceId: "INV-2026-104", customer: "Flipkart", amount: 4200, date: "2026-11-28", method: "NEFT", reference: "AXIS00771234", status: "Refunded" },
];

export const notifications: Notification[] = [
  { id: "NT-1", title: "Trip TR-5002 delayed", message: "Vehicle MH 14 CD 7788 is running 2h behind schedule near Surat.", type: "alert", time: "10 min ago", read: false, link: "/trips/TR-5002" },
  { id: "NT-2", title: "Insurance expiring soon", message: "Insurance for KA 05 GH 9012 expires on 28 Dec 2026.", type: "warning", time: "1 hour ago", read: false, link: "/vehicles/VH-1004" },
  { id: "NT-3", title: "Payment received", message: "₹73,920 received from Hindustan Unilever for INV-2026-117.", type: "success", time: "Yesterday", read: false, link: "/payments/PAY-4401" },
  { id: "NT-4", title: "Maintenance overdue", message: "Tyre replacement for KA 05 GH 9012 is overdue by 6 days.", type: "alert", time: "Yesterday", read: true, link: "/maintenance/MN-603" },
  { id: "NT-5", title: "Driver license expiring", message: "Harpreet Singh's license expires on 31 Dec 2026.", type: "warning", time: "2 days ago", read: true, link: "/drivers/DR-205" },
  { id: "NT-6", title: "New user added", message: "Priya Nair was added as Dispatcher.", type: "info", time: "3 days ago", read: true, link: "/users" },
];

export const users: User[] = [
  { id: "US-1", name: "Anita Desai", email: "anita@fleetflow.in", phone: "+91 98200 00001", role: "Super Admin", status: "Active", lastLogin: "2026-12-16 09:12" },
  { id: "US-2", name: "Rohit Verma", email: "rohit@fleetflow.in", phone: "+91 98200 00002", role: "Fleet Manager", status: "Active", lastLogin: "2026-12-16 08:40" },
  { id: "US-3", name: "Priya Nair", email: "priya@fleetflow.in", phone: "+91 98200 00003", role: "Dispatcher", status: "Active", lastLogin: "2026-12-15 18:05" },
  { id: "US-4", name: "Sanjay Gupta", email: "sanjay@fleetflow.in", phone: "+91 98200 00004", role: "Accountant", status: "Active", lastLogin: "2026-12-15 16:22" },
  { id: "US-5", name: "Neha Kulkarni", email: "neha@fleetflow.in", phone: "+91 98200 00005", role: "Viewer", status: "Inactive", lastLogin: "2026-11-30 11:00" },
];

export const permissionModules = [
  "Dashboard", "Vehicles", "Drivers", "Trips", "Dispatch", "Routes", "Tracking", "Fuel",
  "Maintenance", "Expenses", "Invoices", "Payments", "Reports", "Users", "Settings", "Shipments",
] as const;

const all = ["view", "create", "edit", "delete"] as Array<"view" | "create" | "edit" | "delete">;
const full = Object.fromEntries(permissionModules.map((m) => [m, all]));

export const roles: Role[] = [
  { id: "RL-1", name: "Super Admin", description: "Full access to every module", users: 1, permissions: full },
  { id: "RL-2", name: "Fleet Manager", description: "Manages vehicles, drivers, trips and maintenance", users: 1, permissions: Object.fromEntries(permissionModules.map((m) => [m, ["Users", "Settings"].includes(m) ? ["view"] : ["Invoices", "Payments"].includes(m) ? ["view"] : all])) },
  { id: "RL-3", name: "Dispatcher", description: "Creates trips and dispatch assignments", users: 1, permissions: Object.fromEntries(permissionModules.map((m) => [m, ["Trips", "Dispatch", "Routes", "Tracking"].includes(m) ? ["view", "create", "edit"] : ["Dashboard", "Vehicles", "Drivers"].includes(m) ? ["view"] : []])) },
  { id: "RL-4", name: "Accountant", description: "Handles expenses, invoices and payments", users: 1, permissions: Object.fromEntries(permissionModules.map((m) => [m, ["Expenses", "Invoices", "Payments"].includes(m) ? all : ["Dashboard", "Reports", "Fuel"].includes(m) ? ["view"] : []])) },
  { id: "RL-5", name: "Viewer", description: "Read-only access", users: 1, permissions: Object.fromEntries(permissionModules.map((m) => [m, ["Users", "Settings"].includes(m) ? [] : ["view"]])) },
];

// Lookups
export const getVehicle = (id?: string) => vehicles.find((v) => v.id === id);
export const getDriver = (id?: string) => drivers.find((d) => d.id === id);
export const getRoute = (id?: string) => routes.find((r) => r.id === id);
export const getTrip = (id?: string) => trips.find((t) => t.id === id);
export const getInvoice = (id?: string) => invoices.find((i) => i.id === id);

export const invoiceTotals = (inv: Invoice) => {
  const subtotal = inv.items.reduce((s, it) => s + it.qty * it.rate, 0);
  const tax = Math.round((subtotal * inv.taxPct) / 100);
  return { subtotal, tax, total: subtotal + tax, balance: subtotal + tax - inv.paid };
};

// Monthly series for charts (last 6 months)
export const monthlyStats = [
  { month: "Jul", revenue: 1240000, expenses: 820000, trips: 142, fuel: 31000 },
  { month: "Aug", revenue: 1385000, expenses: 870000, trips: 156, fuel: 33500 },
  { month: "Sep", revenue: 1310000, expenses: 905000, trips: 149, fuel: 32800 },
  { month: "Oct", revenue: 1520000, expenses: 940000, trips: 171, fuel: 36100 },
  { month: "Nov", revenue: 1610000, expenses: 985000, trips: 178, fuel: 37400 },
  { month: "Dec", revenue: 1180000, expenses: 690000, trips: 121, fuel: 26900 },
];
