import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIntro } from "@/components/sections/service-intro";
import { EditorialKicker } from "@/components/sections/editorial-kicker";
import { QuietCta } from "@/components/sections/quiet-cta";
import { operatingDisciplines } from "@/lib/content";
import { ArrowRight, CheckCircle2, Shield, Building2, Briefcase, Landmark, GraduationCap, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Explore the comprehensive professional services, real estate development capabilities, capital advisory, and government contracting delivered by JUBOH Companies International.",
};

const serviceIcons: Record<string, React.ElementType> = {
  "real-estate": Building2,
  advisory: Briefcase,
  "government-contracting": Landmark,
  "executive-education": GraduationCap,
  foundation: HeartHandshake,
};

const deliveryMethodology = [
  {
    step: "01",
    title: "Institutional Assessment & Underwriting",
    description:
      "Every engagement commences with comprehensive feasibility analysis, municipal alignment reviews, and risk underwriting tailored to institutional requirements.",
  },
  {
    step: "02",
    title: "Capital Architecture & Structuring",
    description:
      "Deploying balanced capital stacks, public-private partnership structures, and conservative development financing designed for asset longevity.",
  },
  {
    step: "03",
    title: "Disciplined Execution & Controls",
    description:
      "Turnkey program management, municipal compliance monitoring, procurement integrity, and rigorous milestone tracking from start to delivery.",
  },
  {
    step: "04",
    title: "Long-Term Stewardship & Impact",
    description:
      "Ensuring completed projects and advisory implementations generate enduring economic returns, civic vitality, and institutional value.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <ServiceIntro
        kicker="Enterprise Capabilities"
        title="Comprehensive Services & Strategic Solutions"
        description="JUBOH Companies International integrates real estate development, capital advisory, government contracting, and leadership education into a unified operating standard."
      />

      {/* Core Services Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
            <div className="lg:col-span-8 space-y-4">
              <EditorialKicker
                label="Integrated Approach"
                tagline="End-to-End Delivery for Complex Initiatives"
              />
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-normal leading-[1.18]">
                Multidisciplinary capabilities designed for scale, resilience, and civic impact.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-brand-charcoal/80 font-light leading-relaxed">
                Rather than treating development, capital, and public engagement as separate silos, JUBOH coordinates these vital disciplines under a single enterprise standard.
              </p>
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {operatingDisciplines.map((item) => {
              const Icon = serviceIcons[item.slug] || Shield;
              return (
                <div
                  key={item.slug}
                  className="bg-brand-ivory/60 border border-brand-hairline p-7 sm:p-8 rounded-[2px] flex flex-col justify-between hover:border-brand-brass/50 transition-all group"
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-[2px] bg-white border border-brand-hairline flex items-center justify-center text-brand-brass group-hover:bg-brand-navy group-hover:text-brand-brass transition-colors">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                        {item.tagline}
                      </p>
                      <h3 className="font-serif text-2xl text-brand-charcoal font-normal">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-brand-charcoal/75 font-light leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-2 border-t border-brand-hairline/60">
                      <p className="text-[10px] uppercase tracking-kicker text-brand-charcoal/60 font-medium mb-2.5">
                        Core Capabilities
                      </p>
                      <ul className="space-y-1.5">
                        {item.capabilities.slice(0, 3).map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs text-brand-charcoal/80 font-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-brass shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-brand-hairline">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal hover:text-brand-brass transition-colors"
                    >
                      <span>Explore Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Delivery Methodology */}
      <section className="py-16 sm:py-24 bg-brand-ivory border-b border-brand-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 sm:mb-16 space-y-3">
            <EditorialKicker label="Delivery Standards" />
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-normal">
              Our Institutional Methodology
            </h2>
            <p className="text-sm sm:text-base text-brand-charcoal/80 font-light leading-relaxed">
              Every initiative adheres to structured quality frameworks ensuring fiduciary discipline, environmental compliance, and timely delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {deliveryMethodology.map((m) => (
              <div
                key={m.step}
                className="bg-white border border-brand-hairline p-6 sm:p-7 rounded-[2px] space-y-4"
              >
                <span className="font-serif text-3xl font-light text-brand-brass block">
                  {m.step}
                </span>
                <h3 className="font-serif text-lg text-brand-charcoal font-normal">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-charcoal/70 font-light leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet CTA */}
      <QuietCta
        kicker="Initiate an Engagement"
        title="Consult with our Advisory & Development Teams"
        description="Discuss your project parameters, capital structure, or municipal program requirements with JUBOH's senior leadership."
        primaryCtaText="Contact Our Office"
        primaryCtaHref="/contact"
        secondaryCtaText="Review Operating Companies"
        secondaryCtaHref="/companies"
      />
    </div>
  );
}
