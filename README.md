# FleetFlow – Admin Panel

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /dashboard)
npm run build && npm start
```

All data is mock data in `src/lib/data.ts`. Forms submit through `FormShell` (`src/components/form.tsx`),
which simulates the save. Replace those with API calls when the backend is ready.

## Structure

```
src/
  app/
    (auth)/            login, forgot-password, reset-password (split-screen layout)
    (admin)/           every admin page (sidebar + topbar layout)
  components/
    shell.tsx          sidebar, topbar, notifications dropdown, user menu
    data-table.tsx     search, filters, pagination, CSV export, clickable rows
    form.tsx           FormShell, FormSection, Input, Select, Textarea, Toggle
    charts.tsx         dependency-free SVG Bar / Line / Donut / BarList charts
    ui.tsx             PageHeader, Card, StatCard, Badge, DetailList, Progress, LinkTabs
  lib/
    types.ts  data.ts  nav.ts  utils.ts (currency/date formatting – INR, en-IN)
```

## Page → route map (45 pages)

| #  | Module         | Page                         | Route |
|----|----------------|------------------------------|-------|
| 1  | Authentication | Login                        | `/login` |
| 2  | Authentication | Forgot Password              | `/forgot-password` |
| 3  | Authentication | Reset Password               | `/reset-password?token=…` |
| 4  | Dashboard      | Dashboard Overview           | `/dashboard` |
| 5  | Vehicles       | Vehicle Listing              | `/vehicles` |
| 6  | Vehicles       | Add Vehicle                  | `/vehicles/new` |
| 7  | Vehicles       | Vehicle Details              | `/vehicles/[id]` |
| 8  | Vehicles       | Edit Vehicle                 | `/vehicles/[id]/edit` |
| 9  | Drivers        | Driver Listing               | `/drivers` |
| 10 | Drivers        | Add Driver                   | `/drivers/new` |
| 11 | Drivers        | Driver Details               | `/drivers/[id]` |
| 12 | Drivers        | Edit Driver                  | `/drivers/[id]/edit` |
| 13 | Trips          | Trip Listing                 | `/trips` |
| 14 | Trips          | Create Trip                  | `/trips/new` |
| 15 | Trips          | Trip Details                 | `/trips/[id]` |
| 16 | Trips          | Trip History                 | `/trips/history` |
| 17 | Dispatch       | Dispatch Listing             | `/dispatch` |
| 18 | Dispatch       | Create Dispatch / Assignment | `/dispatch/new` |
| 19 | Routes         | Route Listing                | `/routes` |
| 20 | Routes         | Route Details / Create Route | `/routes/[id]`, `/routes/new` |
| 21 | Tracking       | Live Tracking Dashboard      | `/tracking` |
| 22 | Fuel           | Fuel Records                 | `/fuel` |
| 23 | Fuel           | Add Fuel Record              | `/fuel/new` |
| 24 | Fuel           | Fuel Details / History       | `/fuel/[id]` |
| 25 | Maintenance    | Maintenance Listing          | `/maintenance` |
| 26 | Maintenance    | Schedule Maintenance         | `/maintenance/new?vehicle=…` |
| 27 | Maintenance    | Maintenance Details          | `/maintenance/[id]` |
| 28 | Expenses       | Expense Listing              | `/expenses` |
| 29 | Expenses       | Add / Edit Expense           | `/expenses/new?trip=…`, `/expenses/[id]/edit` |
| 30 | Invoices       | Invoice Listing              | `/invoices` |
| 31 | Invoices       | Create / View Invoice        | `/invoices/new?trip=…`, `/invoices/[id]` |
| 32 | Payments       | Payment Listing              | `/payments` |
| 33 | Payments       | Payment Details              | `/payments/[id]` |
| 34 | Reports        | Reports Overview             | `/reports` |
| 35 | Reports        | Vehicle Reports              | `/reports/vehicles` |
| 36 | Reports        | Driver Reports               | `/reports/drivers` |
| 37 | Reports        | Trip Reports                 | `/reports/trips` |
| 38 | Reports        | Financial Reports            | `/reports/financial` |
| 39 | Notifications  | Notifications                | `/notifications` |
| 40 | Users          | User Listing                 | `/users` |
| 41 | Users          | Add / Edit User              | `/users/new`, `/users/[id]/edit` |
| 42 | Users          | Roles & Permissions          | `/users/roles` |
| 43 | Settings       | Company Profile              | `/settings/company` |
| 44 | Settings       | General Settings             | `/settings/general` |
| 45 | Settings       | Profile & Security Settings  | `/settings/profile` |

## Backend integration TODOs

- **Auth:** the login, forgot and reset pages only simulate requests. Add a session or JWT and protect `(admin)` with `middleware.ts`.
- **Data:** replace imports from `src/lib/data.ts` with fetches (server components) or SWR/React Query (client listings).
- **Forms:** pass `onSubmit` to `FormShell` to POST/PUT. It already gathers `FormData` into an object.
- **Live Tracking:** the map is a schematic with simulated movement. Swap in Google Maps, Mapbox or Leaflet fed by GPS over WebSocket.
- **Status actions:** maintenance start/complete, payment refund and retry, and invoice send are UI-only.
