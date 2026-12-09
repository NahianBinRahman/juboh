"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Search, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SiteSearchDialog } from "@/components/layout/site-search-dialog";

interface MobileNavProps {
  isDark?: boolean;
}

export function MobileNav({ isDark = false }: MobileNavProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const pathname = usePathname();

  // Close on route change
  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on Escape and lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden flex items-center gap-1">
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label="Search site directory"
        className={cn(
          "p-2 rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass",
          isDark
            ? "text-white hover:text-brand-brass"
            : "text-brand-charcoal hover:text-brand-brass"
        )}
      >
        <Search className="h-5 w-5 stroke-[1.6]" />
      </button>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-label="Open primary navigation menu"
        className={cn(
          "p-2 -mr-2 rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass",
          isDark
            ? "text-white hover:text-brand-brass"
            : "text-brand-charcoal hover:text-brand-brass"
        )}
      >
        <Menu className="h-6 w-6 stroke-[1.5]" />
      </button>

      {/* Fullscreen Editorial Mobile Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#0A131E] text-brand-ivory transition-opacity duration-300"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#070E16]/80">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex flex-col tracking-wider font-serif text-xl font-normal text-white rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
            >
              <span className="font-serif tracking-[0.18em] text-lg leading-none">
                {siteConfig.shortName}
              </span>
              <span className="text-[8px] tracking-[0.34em] uppercase font-sans text-brand-brass mt-1 font-semibold">
                COMPANIES
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Open site search"
                className="p-2 text-white/75 hover:text-brand-brass transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
              >
                <Search className="h-5 w-5 stroke-[1.6]" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -mr-1 text-white/80 hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
              >
                <X className="h-6 w-6 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col justify-between">
            <nav aria-label="Mobile Primary Navigation">
              <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold mb-3">
                Navigation
              </p>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {siteConfig.primaryNavigation.map((item, idx) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-3 transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass",
                        isActive
                          ? "text-brand-brass"
                          : "text-white/90 hover:text-white"
                      )}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-brand-brass/75">
                          0{idx + 1}
                        </span>
                        <span className={cn("text-xl font-serif", isActive && "italic")}>
                          {item.title}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-50" />
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Utility, Direct Contact & Primary CTA */}
            <div className="mt-6 pt-5 border-t border-white/10 space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-kicker text-white/50 mb-2 font-medium">
                  Distinct Programs &amp; Portals
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {siteConfig.utilityNavigation.map((item) => (
                    <Link
                      key={`${item.href}-${item.title}`}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-between px-3 py-2 bg-white/5 border border-white/10 text-[11px] font-sans uppercase tracking-[0.08em] text-white/80 hover:text-brand-brass hover:border-brand-brass/40 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
                    >
                      <span className="truncate">{item.title}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0 ml-1" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/75 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-brand-brass transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-brass" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.inquiryEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-brand-brass transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-brass" />
                  <span>{siteConfig.inquiryEmail}</span>
                </a>
              </div>

              <Button asChild variant="default" className="w-full h-12 text-xs">
                <Link href={siteConfig.primaryCta.href} onClick={() => setIsOpen(false)}>
                  {siteConfig.primaryCta.title}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      <SiteSearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
