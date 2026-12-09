import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ServiceIntro } from "@/components/sections/service-intro";
import { EditorialKicker } from "@/components/sections/editorial-kicker";
import { QuietCta } from "@/components/sections/quiet-cta";
import { Badge } from "@/components/ui/badge";
import { operatingDisciplines } from "@/lib/content";
import { ArrowRight, Check, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Operating Companies & Affiliate Directory",
  description:
    "The approved directory of operating divisions, practice areas, and strategic affiliates within JUBOH Companies International.",
};

const directoryClassification: Record<
  string,
  { divisionLabel: string; status: string; mandate: string }
> = {
  "real-estate": {
    divisionLabel: "Core Operating Division",
    status: "Active Enterprise Practice",
    mandate: "Master-development, commercial & residential real estate",
  },
  advisory: {
    divisionLabel: "Core Operating Division",
    status: "Active Enterprise Practice",
    mandate: "Capital architecture, underwriting & institutional strategy",
  },
  "government-contracting": {
    divisionLabel: "Core Operating Division",
    status: "Active Enterprise Practice",
    mandate: "Federal, state & municipal program execution",
  },
  "executive-education": {
    divisionLabel: "Dedicated Program Pathway",
    status: "Isolated Educational Division",
    mandate: "Executive cohorts, leadership academies & private advisory",
  },
  foundation: {
    divisionLabel: "Philanthropic & Civic Arm",
    status: "Community Impact Initiative",
    mandate: "Civic partnerships, mentorship & community uplift",
  },
};

export default function CompaniesPage() {
  return (
    <div>
      <ServiceIntro
        kicker="Enterprise Directory"
        title="Approved Operating Companies & Affiliate Directory"
        description="JUBOH Companies International coordinates complementary operating divisions and approved strategic affiliates under a unified institutional governance standard."
      />

      {/* Directory Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <EditorialKicker
                label="Enterprise Structure"
                tagline="Verified Divisions & Partner Alignment"
              />
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-normal leading-[1.15]">
                One coordinated platform across development, capital, public-sector delivery, and civic impact.
              </h2>
              <p className="text-base text-brand-charcoal/80 leading-relaxed font-light max-w-[68ch]">
                This directory outlines the approved operating areas within JUBOH Companies International. Looking to retain our teams for a specific engagement? Visit{" "}
                <Link
                  href="/services"
                  className="text-brand-brass font-medium underline underline-offset-4 hover:text-brand-charcoal transition-colors"
                >
                  Services
                </Link>{" "}
                for client service scopes and{" "}
                <Link
                  href="/services#construction-program-management"
                  className="text-brand-brass font-medium underline underline-offset-4 hover:text-brand-charcoal transition-colors"
                >
                  Construction Program Management
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-4 p-6 bg-brand-ivory border border-brand-hairline rounded-[2px] space-y-2">
              <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                Directory Governance
              </p>
              <p className="font-serif text-xl text-brand-charcoal font-normal">
                Approved Operating Divisions &amp; Institutional Partners
              </p>
              <p className="text-xs text-brand-charcoal/70 font-light leading-relaxed">
                All listed operating divisions operate under JUBOH Companies International oversight. Additional affiliate listings are published solely upon formal verification.
              </p>
            </div>
          </div>

          {/* Quick Directory Index */}
          <div className="border border-brand-hairline rounded-[2px] overflow-hidden bg-brand-ivory/40">
            <div className="px-6 py-4 bg-brand-navy text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-brand-brass" />
                <span className="text-xs uppercase tracking-kicker font-semibold">
                  Enterprise Directory Index
                </span>
              </div>
              <span className="text-[11px] text-white/70">
                {operatingDisciplines.length} Approved Divisions
              </span>
            </div>
            <div className="divide-y divide-brand-hairline bg-white">
              {operatingDisciplines.map((discipline) => {
                const meta = directoryClassification[discipline.slug];
                return (
                  <div
                    key={discipline.slug}
                    className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center hover:bg-brand-ivory/40 transition-colors"
                  >
                    <div className="md:col-span-4">
                      <a
                        href={`#${discipline.slug}`}
                        className="font-serif text-lg text-brand-charcoal hover:text-brand-brass transition-colors"
                      >
                        {discipline.name}
                      </a>
                    </div>
                    <div className="md:col-span-3">
                      <Badge variant="outline">{meta?.divisionLabel ?? "Operating Division"}</Badge>
                    </div>
                    <div className="md:col-span-3 text-xs text-brand-charcoal/70 font-light">
                      {meta?.mandate ?? discipline.tagline}
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <Link
                        href={discipline.href}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-kicker font-semibold text-brand-brass hover:text-brand-charcoal transition-colors"
                      >
                        <span>Visit Page</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Directory Entries */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 space-y-16">
        {operatingDisciplines.map((discipline, idx) => {
          const meta = directoryClassification[discipline.slug];
          return (
            <div
              key={discipline.slug}
              id={discipline.slug}
              className="bg-white border border-brand-hairline rounded-[2px] overflow-hidden scroll-mt-28"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Visual Side */}
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[300px] bg-brand-charcoal/5 border-b lg:border-b-0 lg:border-r border-brand-hairline">
                  <Image
                    src={discipline.image}
                    alt={`${discipline.name} — ${discipline.tagline}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute top-4 left-4 bg-brand-navy/90 backdrop-blur-md px-3 py-1.5 border border-white/10 text-white rounded-[2px]">
                    <span className="text-[9px] uppercase tracking-kicker text-brand-brass font-semibold">
                      Division 0{idx + 1} · {meta?.divisionLabel ?? "Operating Unit"}
                    </span>
                  </div>
                </div>

                {/* Information Side */}
                <div className="lg:col-span-7 p-8 sm:p-12 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                        {discipline.tagline}
                      </span>
                      <Badge variant="outline">{meta?.status ?? "Active"}</Badge>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-1">
                      {discipline.name}
                    </h3>

                    <p className="text-base text-brand-charcoal/85 leading-relaxed font-light">
                      {discipline.summary}
                    </p>

                    <div className="space-y-2 pt-2">
                      <p className="text-xs uppercase tracking-kicker text-brand-charcoal font-semibold">
                        Core Operating Capabilities:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-charcoal/75">
                        {discipline.capabilities.map((cap) => (
                          <div key={cap} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-brand-brass mt-0.5 shrink-0" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-brand-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-brand-charcoal/60">
                      <span>Primary Client Profile: </span>
                      <strong className="text-brand-charcoal font-medium">
                        {discipline.clientTypes[0]}
                      </strong>
                    </div>

                    <Link
                      href={discipline.href}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-kicker font-semibold text-brand-brass hover:text-brand-charcoal transition-colors pb-0.5 border-b border-brand-brass/40 hover:border-brand-charcoal group whitespace-nowrap"
                    >
                      <span>View Division Page</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <QuietCta
        title="Discuss Multi-Sector Collaboration"
        description="Whether engaging JUBOH for master development, construction program management, capital strategy, or municipal contracting, our leadership provides unified, single-point accountability."
        primaryCtaText="Contact Enterprise Office"
        primaryCtaHref="/contact"
        secondaryCtaText="Explore Client Services"
        secondaryCtaHref="/services"
      />
    </div>
  );
}
