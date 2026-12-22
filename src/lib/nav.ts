import {
  BarChart3, Bell, Contact, CreditCard, FileText, Fuel, LayoutDashboard, MapPin, Navigation, Package,
  Receipt, Route as RouteIcon, Send, Settings, ShieldCheck, Truck, UserRound, Users, Wallet, Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  children?: { label: string; href: string }[];
}

export const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Live Tracking", href: "/tracking", icon: MapPin },
    ],
  },
  {
    title: "Fleet",
    items: [
      { label: "Vehicles", href: "/vehicles", icon: Truck },
      { label: "Drivers", href: "/drivers", icon: UserRound },
      { label: "Fuel", href: "/fuel", icon: Fuel },
      { label: "Maintenance", href: "/maintenance", icon: Wrench },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Trips", href: "/trips", icon: Navigation, children: [{ label: "All Trips", href: "/trips" }, { label: "Trip History", href: "/trips/history" }] },
      { label: "Dispatch", href: "/dispatch", icon: Send },
      { label: "Routes", href: "/routes", icon: RouteIcon },
    ],
  },
  {
    title: "Mobile App",
    items: [
      { label: "Shipments", href: "/shipments", icon: Package },
      { label: "Customers", href: "/customers", icon: Contact },
      { label: "Driver Payouts", href: "/payouts", icon: Wallet },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Expenses", href: "/expenses", icon: Receipt },
      { label: "Invoices", href: "/invoices", icon: FileText },
      { label: "Payments", href: "/payments", icon: CreditCard },
      {
        label: "Reports",
        href: "/reports",
        icon: BarChart3,
        children: [
          { label: "Overview", href: "/reports" },
          { label: "Vehicle Reports", href: "/reports/vehicles" },
          { label: "Driver Reports", href: "/reports/drivers" },
          { label: "Trip Reports", href: "/reports/trips" },
          { label: "Financial Reports", href: "/reports/financial" },
        ],
      },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Notifications", href: "/notifications", icon: Bell },
      { label: "Users", href: "/users", icon: Users },
      { label: "Roles & Permissions", href: "/users/roles", icon: ShieldCheck },
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        children: [
          { label: "Company Profile", href: "/settings/company" },
          { label: "General", href: "/settings/general" },
          { label: "Profile & Security", href: "/settings/profile" },
        ],
      },
    ],
  },
];

