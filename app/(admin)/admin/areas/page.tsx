import * as React from "react";
import Link from "next/link";
import { operatingDisciplines } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

export default function AdminAreasPage() {
  const adminEntries = [
    ...operatingDisciplines.map((d) => ({
      slug: d.slug,
      name: d.name,
      tagline: d.tagline,
      detail: `${d.capabilities.length} Capabilities`,
      routeLabel: d.href,
      href: d.href,
      category: "Operating Division",
    })),
    {
      slug: "construction-program-management",
      name: "Construction Program Management",
      tagline: "Owner's Representation & Delivery Controls",
      detail: "4 Core Scope Pillars",
      routeLabel: "/services#construction-program-management",
      href: "/services#construction-program-management",
      category: "Client Service Destination",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
            Services &amp; Directory Architecture
          </p>
          <h1 className="font-serif text-3xl text-white font-normal mt-1">
            Operating Disciplines &amp; Services
          </h1>
          <p className="text-xs text-white/55 mt-1">
            Distinct public destinations across Services (/services) and the Approved Companies Directory (/companies).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/services"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-kicker font-semibold border border-white/15 bg-white/5 hover:border-brand-brass hover:text-brand-brass text-white rounded-[2px] transition-colors"
          >
            <span>Services</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
          <Link
            href="/companies"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-kicker font-semibold border border-white/15 bg-white/5 hover:border-brand-brass hover:text-brand-brass text-white rounded-[2px] transition-colors"
          >
            <span>Companies</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {adminEntries.map((entry) => (
          <div
            key={entry.slug}
            className="p-5 bg-brand-navy/70 border border-white/10 rounded-[2px] space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                  {entry.category}
                </p>
                <h2 className="font-serif text-xl text-white mt-0.5">{entry.name}</h2>
              </div>
              <Badge variant="navy" className="border-emerald-500/40 text-emerald-300 text-[10px]">
                PUBLISHED
              </Badge>
            </div>
            <p className="text-xs text-white/65">{entry.tagline}</p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-white/50">{entry.detail}</span>
              <Link
                href={entry.href}
                target="_blank"
                className="text-brand-brass hover:text-white inline-flex items-center gap-1 font-medium"
              >
                <span>View Route</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-brand-navy/70 border border-white/10 rounded-[2px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 border-b border-white/10 text-white/60 uppercase tracking-kicker text-[10px]">
              <tr>
                <th className="py-4 px-6">Discipline / Service</th>
                <th className="py-4 px-6">Classification</th>
                <th className="py-4 px-6">Scope</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {adminEntries.map((entry) => (
                <tr key={entry.slug} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-medium text-white">{entry.name}</p>
                    <p className="text-[11px] text-white/50 mt-0.5">{entry.tagline}</p>
                  </td>
                  <td className="py-4 px-6 text-white/70">{entry.category}</td>
                  <td className="py-4 px-6 text-white/70">{entry.detail}</td>
                  <td className="py-4 px-6">
                    <Badge variant="navy" className="border-emerald-500/40 text-emerald-300">
                      PUBLISHED
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={entry.href}
                      target="_blank"
                      className="text-brand-brass hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
