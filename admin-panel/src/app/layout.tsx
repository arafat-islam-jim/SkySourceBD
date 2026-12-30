import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AdminProviders } from "@/components/AdminProviders";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SkySource Admin — Enterprise E-Commerce Control Panel",
  description:
    "Full-stack RBAC E-commerce Administration Dashboard with real database analytics, inventory, orders, and security controls.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <AdminProviders>{children}</AdminProviders>
      </body>
    </html>
  );
}
