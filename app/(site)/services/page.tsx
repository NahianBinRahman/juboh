import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ServiceIntro } from "@/components/sections/service-intro";
import { EditorialKicker } from "@/components/sections/editorial-kicker";
import { QuietCta } from "@/components/sections/quiet-cta";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  HardHat,
  Briefcase,
  Landmark,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Client Capabilities",
  description:
    "Explore the client-facing services offered by JUBOH Companies International across real estate development, construction program management, capital advisory, and government contracting.",
};

const clientServices = [
  {
    slug: "real-estate",
    tagline: "Master-Development & Built Environments",
    title: "Real Estate Development",
    description:
      "End-to-end site assembly, municipal entitlements, development financing, and delivery for mixed-use, residential, commercial, and institutional projects.",
    deliverables: [
      "Site identification, feasibility & land assembly",
      "Zoning entitlements & municipal stakeholder alignment",
      "Capital stack structuring & development stewardship",
    ],
    href: "/real-estate",
    ctaLabel: "Explore Real Estate Services",
    icon: Building2,
  },
  {
    slug: "construction-program-management",
    tagline: "Owner's Representation & Controls",
    title: "Construction Program Management",
    description:
      "Dedicated owner's representation, pre-construction oversight, contractor coordination, cost and schedule controls, and risk mitigation from pre-design through commissioning.",
    deliverables: [
      "Owner's representation & A/E team coordination",
      "GMP/bid evaluation, cost control & change-order review",
      "Milestone scheduling, QA/QC & safety compliance",
    ],
    href: "#construction-program-management",
    ctaLabel: "View Program Management Scope",
    icon: HardHat,
  },
  {
    slug: "advisory",
    tagline: "Institutional Strategy & Capital Architecture",
    title: "Business Strategy & Capital Advisory",
    description:
      "Quantitative underwriting, capital formation strategy, public-private partnership (P3) structuring, and portfolio advisory for corporate, institutional, and private clients.",
    deliverables: [
      "Debt & equity capital structuring",
      "Development feasibility & underwriting analysis",
      "Public-private partnership (P3) frameworks",
    ],
    href: "/advisory",
    ctaLabel: "Explore Advisory Services",
    icon: Briefcase,
  },
  {
    slug: "government-contracting",
    tagline: "Public-Sector Delivery & Compliance",
    title: "Government Contracting",
    description:
      "Federal, state, and municipal contracting execution, capture strategy, regulatory compliance, and turnkey infrastructure and facility program support.",
    deliverables: [
      "Public-sector capture & procurement strategy",
      "Federal & municipal compliance governance",
      "Prime & joint-venture program delivery",
    ],
    href: "/government-contracting",
    ctaLabel: "Explore Government Contracting",
    icon: Landmark,
  },
];

const constructionScopePillars = [
  {
    title: "Pre-Construction & Procurement Oversight",
    description:
      "Constructability reviews, value engineering, RFP/bid leveling, and general contractor selection structured to protect project budgets before groundbreak.",
  },
  {
    title: "Cost, Schedule & Draw Controls",
    description:
      "Independent monthly draw verification, critical-path schedule tracking, contingency management, and rigorous change-order auditing.",
  },
  {
    title: "Field Quality & Stakeholder Reporting",
    description:
      "Consistent site observation, municipal inspection coordination, and executive dashboard reporting for institutional owners, lenders, and public agencies.",
  },
  {
    title: "Commissioning & Asset Closeout",
    description:
      "Punch-list verification, warranty documentation, certificate-of-occupancy coordination, and seamless operational turnover.",
  },
];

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
        kicker="Client Services"
        title="Services Built Around Institutional Delivery"
        description="Clients engage JUBOH Companies International for real estate development, construction program management, business strategy and capital advisory, and government contracting."
      />

      {/* Core Client-Facing Services */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8 space-y-4">
              <EditorialKicker
                label="What Clients Hire Us For"
                tagline="Four Core Client Engagements"
              />
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-normal leading-[1.18]">
                Integrated services coordinated under single-point accountability.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-brand-charcoal/80 font-light leading-relaxed">
                Each service can be retained independently or combined across the full lifecycle of a real estate, capital, or public-sector initiative.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {clientServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className="bg-brand-ivory/60 border border-brand-hairline p-7 sm:p-8 rounded-[2px] flex flex-col justify-between hover:border-brand-brass/50 transition-all group"
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-[2px] bg-white border border-brand-hairline flex items-center justify-center text-brand-brass group-hover:bg-brand-navy group-hover:text-brand-brass transition-colors">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                        {service.tagline}
                      </p>
                      <h3 className="font-serif text-2xl text-brand-charcoal font-normal">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-brand-charcoal/75 font-light leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-3 border-t border-brand-hairline/60">
                      <p className="text-[10px] uppercase tracking-kicker text-brand-charcoal/60 font-medium mb-2.5">
                        Key Engagement Deliverables
                      </p>
                      <ul className="space-y-1.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-brand-charcoal/80 font-light"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-brass shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-brand-hairline">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal hover:text-brand-brass transition-colors"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Destination: Construction Program Management */}
      <section
        id="construction-program-management"
        className="scroll-mt-28 py-20 sm:py-24 bg-brand-ivory border-b border-brand-hairline"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <EditorialKicker
                label="Construction Program Management"
                tagline="Owner's Representation & Delivery Controls"
              />
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-normal leading-[1.16]">
                Protecting budget, schedule, and quality from pre-construction to closeout.
              </h2>
              <p className="text-sm sm:text-base text-brand-charcoal/80 font-light leading-relaxed">
                As owner&apos;s representative and program manager, JUBOH Companies International acts exclusively in the owner&apos;s interest—coordinating architects, engineers, general contractors, and municipal inspectors to keep complex commercial and civic builds on schedule and on budget.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {constructionScopePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 bg-white border border-brand-hairline rounded-[2px] space-y-1.5"
                  >
                    <h3 className="font-serif text-base text-brand-charcoal font-normal">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-brand-charcoal/70 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button asChild variant="default" size="lg">
                  <Link href="/contact">
                    <span>Engage Construction Program Management</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-brand-hairline bg-brand-charcoal/5 shadow-sm">
                  <Image
                    src="/media/preview-construction-site.jpg"
                    alt="Active multi-story commercial construction site illustrating structural oversight and program management"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="text-xs text-brand-charcoal/60 font-light">
                  Representative construction oversight workflow: independent schedule controls, contractor coordination, and site quality assurance.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Delivery Methodology */}
      <section className="py-16 sm:py-24 bg-white border-b border-brand-hairline">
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
                className="bg-brand-ivory/50 border border-brand-hairline p-6 sm:p-7 rounded-[2px] space-y-4"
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
        description="Discuss your project parameters, capital structure, or municipal program requirements with JUBOH's leadership."
        primaryCtaText="Contact Our Office"
        primaryCtaHref="/contact"
        secondaryCtaText="View Operating Companies Directory"
        secondaryCtaHref="/companies"
      />
    </div>
  );
}
