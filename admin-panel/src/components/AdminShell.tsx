"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Award,
  ShoppingCart,
  Users,
  Warehouse,
  CreditCard,
  TicketPercent,
  Truck,
  RotateCcw,
  MessageSquareQuote,
  FileImage,
  Megaphone,
  BarChart3,
  ShieldCheck,
  Bell,
  Settings,
  Search,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
} from "lucide-react";
import { useAdmin } from "./AdminProviders";

const NAV_GROUPS = [
  {
    label: "Core",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, module: "dashboard" },
      { label: "Orders", href: "/orders", icon: ShoppingCart, module: "orders" },
      { label: "Products", href: "/products", icon: Package, module: "products" },
      { label: "Categories", href: "/categories", icon: FolderTree, module: "categories" },
      { label: "Brands", href: "/brands", icon: Award, module: "brands" },
      { label: "Inventory", href: "/inventory", icon: Warehouse, module: "inventory" },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Customers", href: "/customers", icon: Users, module: "customers" },
      { label: "Payments", href: "/payments", icon: CreditCard, module: "payments" },
      { label: "Shipping", href: "/shipping", icon: Truck, module: "shipping" },
      { label: "Returns & Refunds", href: "/returns", icon: RotateCcw, module: "returns" },
      { label: "Reviews", href: "/reviews", icon: MessageSquareQuote, module: "reviews" },
    ],
  },
  {
    label: "Growth & CMS",
    items: [
      { label: "Coupons", href: "/coupons", icon: TicketPercent, module: "coupons" },
      { label: "Marketing", href: "/marketing", icon: Megaphone, module: "marketing" },
      { label: "Website Content", href: "/content", icon: FileImage, module: "content" },
      { label: "Reports", href: "/reports", icon: BarChart3, module: "reports" },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Admin & Staff", href: "/staff", icon: ShieldCheck, module: "staff" },
      { label: "Notifications", href: "/notifications", icon: Bell, module: "notifications" },
      { label: "Settings", href: "/settings", icon: Settings, module: "settings" },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, loadingAuth, logout, can, theme, toggleTheme, unreadNotifications } = useAdmin();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loadingAuth && !admin) {
      router.replace("/login");
    }
  }, [loadingAuth, admin, router]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  if (loadingAuth || !admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
          <p className="text-xs font-medium text-slate-500">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearch.trim();
    if (!q) return;
    if (q.toUpperCase().startsWith("ORD-")) {
      router.push(`/orders?q=${encodeURIComponent(q)}`);
    } else {
      router.push(`/products?q=${encodeURIComponent(q)}`);
    }
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800 shrink-0">
        <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white font-extrabold text-sm shadow-sm">
            SS
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0 leading-tight">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                SkySource<span className="text-accent-500">.</span>
              </p>
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Admin Suite
              </p>
            </div>
          )}
        </Link>
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:flex rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto admin-scroll py-3 px-2.5 space-y-4">
        {NAV_GROUPS.map((group) => {
          const allowed = group.items.filter((item) => can(item.module, "read"));
          if (allowed.length === 0) return null;
          return (
            <div key={group.label}>
              {(!collapsed || isMobile) && (
                <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.label}
                </p>
              )}
              <ul className="space-y-0.5">
                {allowed.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => isMobile && setMobileOpen(false)}
                        title={collapsed && !isMobile ? item.label : undefined}
                        className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                          active
                            ? "bg-brand-600 text-white shadow-sm"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white"
                        } ${collapsed && !isMobile ? "justify-center" : ""}`}
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        {(!collapsed || isMobile) && (
                          <span className="truncate flex-1">{item.label}</span>
                        )}
                        {(!collapsed || isMobile) && item.href === "/notifications" && unreadNotifications > 0 && (
                          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-white/20 text-white" : "bg-accent-500 text-white"}`}>
                            {unreadNotifications}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer role indicator */}
      {(!collapsed || isMobile) && (
        <div className="border-t border-slate-200 p-3 dark:border-slate-800 shrink-0">
          <div className="rounded-xl bg-slate-100 p-2.5 dark:bg-slate-800/70">
            <p className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">
              {admin.role.name}
            </p>
            <p className="text-[10px] text-slate-500 truncate">{admin.email}</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-all duration-200 sticky top-0 h-screen no-print ${
          collapsed ? "w-[72px]" : "w-[248px]"
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden no-print">
          <div className="fixed inset-0 bg-slate-950/55" onClick={() => setMobileOpen(false)} />
          <aside className="fixed left-0 top-0 bottom-0 w-[264px] max-w-[85vw] bg-white dark:bg-slate-900 shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 backdrop-blur px-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900/95 no-print">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form onSubmit={handleGlobalSearch} className="relative max-w-md w-full hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search SKU, product, or ORD-..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </form>
          </div>

          <div className="flex items-center gap-2">
            {/* Dark/Light toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title="Toggle light/dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <Link
              href="/notifications"
              title="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent-500 px-1 text-[9px] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white">
                  {admin.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="hidden md:block text-left leading-tight">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white max-w-[120px] truncate">
                    {admin.name}
                  </p>
                  <p className="text-[10px] text-slate-500">{admin.role.name}</p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div className="border-b border-slate-100 px-3.5 py-2.5 dark:border-slate-800">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{admin.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{admin.email}</p>
                  </div>
                  <div className="p-1.5">
                    <Link
                      href="/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Settings className="h-3.5 w-3.5" /> Settings & Security
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
