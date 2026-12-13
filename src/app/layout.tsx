import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Franchise Partner CRM — White-Label Travel Portal",
  description: "Standalone Franchise CRM, Operations, Catalog & Payout Portal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
