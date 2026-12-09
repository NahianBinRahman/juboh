"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdminAction } from "@/lib/auth/actions";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building,
  Briefcase,
  Users,
  FileText,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

interface AdminShellProps {
  userEmail: string | null;
  newInquiriesCount: number;
  children: React.ReactNode;
}

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Enterprise Inquiries", href: "/admin/inquiries", icon: Mail, showBadge: true },
  { label: "Projects & Portfolio", href: "/admin/projects", icon: Building },
  { label: "Operating Disciplines", href: "/admin/areas", icon: Briefcase },
  { label: "Leadership & Governance", href: "/admin/leaders", icon: Users },
  { label: "News & Insights", href: "/admin/articles", icon: FileText },
  { label: "Brand & Policy Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  userEmail,
  newInquiriesCount,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Close mobile drawer on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Escape key & scroll lock for mobile drawer
  React.useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  // Render clean standalone layout on /admin/login
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Admin Navigation" className="p-4 space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[2px] text-xs font-medium uppercase tracking-[0.08em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass",
              isActive
                ? "bg-white/10 text-white border-l-2 border-brand-brass shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "text-white/65 hover:text-white hover:bg-white/5 border-l-2 border-transparent"
            )}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  isActive ? "text-brand-brass" : "text-brand-brass/80"
                )}
              />
              <span className="truncate">{item.label}</span>
            </span>

            {item.showBadge && newInquiriesCount > 0 && (
              <span className="px-1.5 py-0.5 text-[9px] font-semibold bg-brand-brass text-[#101D2C] rounded-[2px] shrink-0">
                {newInquiriesCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  const renderAccountFooter = () => (
    <div className="p-4 border-t border-white/10 space-y-3 bg-[#09121C]/60">
      <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-[2px] bg-white/5 border border-white/10 text-xs text-white/75">
        <ShieldCheck className="h-4 w-4 text-brand-brass shrink-0" />
        <span className="truncate">{userEmail || "Authorized Officer"}</span>
      </div>

      <div className="flex items-center justify-between px-1 pt-1">
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
        >
          <span>Public Site</span>
          <ExternalLink className="h-3 w-3" />
        </Link>

        <form action={logoutAdminAction}>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 text-xs text-red-300 hover:text-red-200 transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign Out</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0B141E] text-white font-sans antialiased">
      {/* Mobile Compact Sticky Header */}
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-[#09121C]/95 backdrop-blur-md border-b border-white/10">
        <Link
          href="/admin"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
        >
          <div className="flex flex-col">
            <span className="font-serif tracking-[0.18em] text-lg leading-none text-white">
              JUBOH
            </span>
            <span className="text-[7px] tracking-[0.34em] uppercase font-sans text-brand-brass font-semibold mt-0.5">
              COMPANIES
            </span>
          </div>
          <span className="text-[9px] uppercase tracking-kicker px-2 py-0.5 border border-brand-brass/40 bg-brand-brass/10 text-brand-brass rounded-[2px] font-semibold">
            Admin
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/inquiries"
            aria-label="Enterprise Inquiries"
            className="relative p-2 text-white/80 hover:text-brand-brass transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
          >
            <Mail className="h-5 w-5" />
            {newInquiriesCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center text-[9px] font-bold bg-brand-brass text-[#101D2C] rounded-full">
                {newInquiriesCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-label="Open admin navigation"
            className="p-2 -mr-1 text-white/85 hover:text-brand-brass transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
          >
            <Menu className="h-6 w-6 stroke-[1.6]" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Drawer"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[85vw] max-w-xs bg-[#09121C] border-r border-white/10 flex flex-col justify-between h-full shadow-2xl">
            <div className="overflow-y-auto">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-serif tracking-[0.2em] text-xl font-medium text-white">
                    JUBOH
                  </span>
                  <span className="text-[8px] tracking-[0.26em] uppercase font-sans text-brand-brass font-semibold">
                    CMS CONTROL PORTAL
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close admin navigation"
                  className="p-2 -mr-1 text-white/75 hover:text-white rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setMobileOpen(false))}
            </div>
            {renderAccountFooter()}
          </aside>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 bg-[#09121C] border-r border-white/10 flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div className="overflow-y-auto">
          <div className="p-6 border-b border-white/10">
            <Link
              href="/admin"
              className="flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
            >
              <span className="font-serif tracking-[0.2em] text-2xl font-medium text-white leading-none">
                JUBOH
              </span>
              <span className="text-[8px] tracking-[0.36em] uppercase font-sans text-brand-brass font-semibold mt-1">
                COMPANIES
              </span>
              <span className="text-[9px] tracking-[0.2em] uppercase font-sans text-white/45 mt-2 pt-2 border-t border-white/10">
                CMS Control Portal
              </span>
            </Link>
          </div>
          {renderNavLinks()}
        </div>

        {renderAccountFooter()}
      </aside>

      {/* Main Admin Content Canvas */}
      <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
}

