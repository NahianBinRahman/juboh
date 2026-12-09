"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { operatingDisciplines, projectCaseStudies, newsArticles } from "@/lib/content";

interface SearchResultItem {
  title: string;
  category: string;
  description: string;
  href: string;
  keywords: string;
}

const staticSearchEntries: SearchResultItem[] = [
  {
    title: "Client Services Overview",
    category: "Services",
    description:
      "Real estate development, construction program management, capital advisory, and government contracting.",
    href: "/services",
    keywords: "services hire capabilities client delivery",
  },
  {
    title: "Construction Program Management",
    category: "Services",
    description:
      "Owner's representation, pre-construction oversight, cost and schedule controls, and commissioning.",
    href: "/services#construction-program-management",
    keywords: "construction program management owners rep cost schedule",
  },
  {
    title: "Operating Companies & Affiliate Directory",
    category: "Directory",
    description:
      "Approved operating divisions and institutional partner alignment across JUBOH Companies International.",
    href: "/companies",
    keywords: "companies directory affiliates divisions",
  },
  {
    title: "About JUBOH Companies International",
    category: "Enterprise",
    description:
      "Who we serve, what we deliver, and our operating principles across real estate, capital, and public delivery.",
    href: "/about",
    keywords: "about enterprise mission institutional principles",
  },
  {
    title: "Meet Our Leadership",
    category: "Leadership",
    description:
      "Executive leadership, governance structure, and strategic stewardship.",
    href: "/leadership",
    keywords: "leadership team executive governance",
  },
  {
    title: "Foundation & Community Impact",
    category: "Community",
    description:
      "Philanthropic initiatives, civic partnerships, and community empowerment.",
    href: "/foundation",
    keywords: "foundation philanthropy community impact",
  },
  {
    title: "Executive Education & Academy",
    category: "Education",
    description:
      "Leadership cohorts, development seminars, and private executive advisory programs.",
    href: "/executive-education",
    keywords: "executive education academy cohorts leadership training",
  },
  {
    title: "Contact & Institutional Inquiries",
    category: "Contact",
    description:
      "Submit an inquiry online or reach our office at inquiries@juboh.com and (888) 726-8264.",
    href: "/contact#inquiry-form",
    keywords: "contact work with us inquiry form phone email",
  },
  {
    title: "Privacy Policy",
    category: "Legal",
    description:
      "How J.S. Uboh Enterprises, Inc., operating as JUBOH Companies handles website and inquiry information.",
    href: "/privacy",
    keywords: "privacy policy data rights cookies",
  },
  {
    title: "Terms of Service",
    category: "Legal",
    description:
      "Terms governing public website access and preliminary inquiries on juboh.com.",
    href: "/terms",
    keywords: "terms of service legal conditions",
  },
];

const allSearchItems: SearchResultItem[] = [
  ...staticSearchEntries,
  ...operatingDisciplines.map((d) => ({
    title: d.name,
    category: "Practice Area",
    description: d.summary,
    href: d.href,
    keywords: `${d.tagline} ${d.capabilities.join(" ")}`,
  })),
  ...projectCaseStudies.map((p) => ({
    title: p.title,
    category: `Project · ${p.status}`,
    description: `${p.location} — ${p.summary}`,
    href: `/projects/${p.slug}`,
    keywords: `${p.discipline} ${p.role} ${p.location} ${p.outcome}`,
  })),
  ...newsArticles.map((a) => ({
    title: a.title,
    category: `Insight · ${a.category}`,
    description: a.excerpt,
    href: `/news/${a.slug}`,
    keywords: `${a.date} ${a.tags.join(" ")}`,
  })),
];

interface SiteSearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SiteSearchDialog({ open, onClose }: SiteSearchDialogProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = setTimeout(() => inputRef.current?.focus(), 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? allSearchItems.filter((item) =>
        `${item.title} ${item.category} ${item.description} ${item.keywords}`
          .toLowerCase()
          .includes(trimmed)
      )
    : allSearchItems.slice(0, 8);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search JUBOH Companies International"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/65 backdrop-blur-sm px-4 pt-20 sm:pt-24 pb-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-brand-ivory border border-brand-hairline rounded-[2px] shadow-2xl overflow-hidden text-brand-charcoal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-white border-b border-brand-hairline">
          <Search className="w-4 h-4 text-brand-brass shrink-0" />
          <label htmlFor="site-search-input" className="sr-only">
            Search pages, services, projects, and insights
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, projects, insights, or pages..."
            className="w-full bg-transparent text-sm text-brand-charcoal placeholder:text-brand-charcoal/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-brand-charcoal/60 hover:text-brand-charcoal rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-brand-hairline/70">
          {results.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="font-serif text-xl text-brand-charcoal">
                No matching pages or records found
              </p>
              <p className="text-xs text-brand-charcoal/65 max-w-md mx-auto">
                No results matched &ldquo;{query.trim()}&rdquo;. Try searching for
                services, construction, real estate, projects, leadership, or contact.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex items-center px-3 py-1.5 text-[11px] uppercase tracking-kicker font-semibold border border-brand-hairline bg-white hover:border-brand-brass rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
              >
                Clear Search
              </button>
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={`${item.href}-${item.title}`}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-white transition-colors group focus-visible:outline-none focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-brass"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-kicker font-semibold text-brand-brass">
                      {item.category}
                    </span>
                  </div>
                  <p className="font-serif text-base text-brand-charcoal group-hover:text-brand-brass transition-colors truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-brand-charcoal/65 font-light line-clamp-1">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-charcoal/40 group-hover:text-brand-brass shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 bg-white border-t border-brand-hairline flex items-center justify-between text-[11px] text-brand-charcoal/55">
          <span>
            {trimmed
              ? `${results.length} matching result${results.length === 1 ? "" : "s"}`
              : "Suggested destinations"}
          </span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}

