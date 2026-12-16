import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "FleetFlow Admin", template: "%s · FleetFlow Admin" },
  description: "Fleet and logistics management admin panel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
