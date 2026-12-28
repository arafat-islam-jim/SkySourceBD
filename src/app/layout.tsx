import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { CatalogProvider } from "@/context/CatalogContext";
import { AppShell } from "@/components/AppShell";
import { BRAND } from "@/lib/brand";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased bg-surface text-navy">
        <CatalogProvider>
          <StoreProvider>
            <AppShell>{children}</AppShell>
          </StoreProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
