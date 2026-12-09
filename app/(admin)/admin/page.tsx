import * as React from "react";
import Link from "next/link";
import { projectCaseStudies, operatingDisciplines, newsArticles } from "@/lib/content";
import { getAllInquiries } from "@/lib/inquiries/store";
import { siteConfig } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building,
  Briefcase,
  FileText,
  Mail,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
  Phone,
  Globe,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const inquiries = await getAllInquiries();
  const newInquiriesCount = inquiries.filter((i) => i.status === "NEW").length;

  const stats = [
    {
      label: "Inquiries Logged",
      count: inquiries.length,
      badge: newInquiriesCount > 0 ? `${newInquiriesCount} NEW` : undefined,
      icon: Mail,
      href: "/admin/inquiries",
    },
    {
      label: "Portfolio Case Studies",
      count: projectCaseStudies.length,
      icon: Building,
      href: "/admin/projects",
    },
    {
      label: "Operating Disciplines",
      count: operatingDisciplines.length,
      icon: Briefcase,
      href: "/admin/areas",
    },
    {
      label: "News & Insights",
      count: newsArticles.length,
      icon: FileText,
      href: "/admin/articles",
    },
  ];

  const launchCheckLinks = [
    { label: "Services & Construction", href: "/services", tag: "Live" },
    { label: "Companies Directory", href: "/companies", tag: "Live" },
    { label: "Privacy Policy", href: "/privacy", tag: "Published" },
    { label: "Terms of Service", href: "/terms", tag: "Published" },
  ];

  return (
    <div className="space-y-8 sm:space-y-10 max-w-6xl">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
            CMS Control Overview · {siteConfig.name}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
            Enterprise Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="navy" className="border-emerald-500/40 text-emerald-300 bg-emerald-950/40">
            System Online &amp; Verified
          </Badge>
          <Button asChild variant="outlineLight" size="sm">
            <Link href="/" target="_blank">Preview Public Site</Link>
          </Button>
        </div>
      </div>

      {/* Critical Verification Guardrail Notice */}
      <div className="p-5 sm:p-6 bg-brand-navy/80 border-l-4 border-brand-brass border-y border-r border-white/10 rounded-[2px] space-y-2">
        <div className="flex items-center gap-2 text-brand-brass font-semibold text-xs uppercase tracking-kicker">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>Brand Source-of-Truth Compliance Guardrail</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
          All quantitative figures, corporate entities, case study outcomes, and executive attributions are governed by{" "}
          <strong className="text-white">docs/BRAND_SOURCE_OF_TRUTH.md</strong>. Unverified executive identities remain flagged as{" "}
          <em>Attribution Pending Verification</em>.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="p-5 sm:p-6 bg-brand-navy/70 border border-white/10 hover:border-brand-brass/60 hover:bg-brand-navy transition-all rounded-[2px] space-y-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-kicker text-white/60 font-medium">
                  {s.label}
                </span>
                <Icon className="h-4 w-4 text-brand-brass" />
              </div>
              <div className="flex items-baseline justify-between">
                <p className="font-serif text-3xl text-white group-hover:text-brand-brass transition-colors">
                  {s.count}
                </p>
                {s.badge && (
                  <Badge variant="default" className="text-[9px] px-2 py-0.5">
                    {s.badge}
                  </Badge>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two Column Summary: Recent Projects & Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Projects Overview */}
        <div className="p-5 sm:p-6 bg-brand-navy/70 border border-white/10 rounded-[2px] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="font-serif text-xl text-white">Active Case Studies</h2>
            <Link
              href="/admin/projects"
              className="text-xs text-brand-brass hover:underline uppercase tracking-kicker rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
            >
              Manage →
            </Link>
          </div>

          <div className="divide-y divide-white/5 text-xs">
            {projectCaseStudies.map((p) => (
              <div key={p.slug} className="py-3 first:pt-1 last:pb-0 flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="font-medium text-white truncate">{p.title}</p>
                  <p className="text-white/50 truncate">
                    {p.location} · {p.role}
                  </p>
                </div>
                <Badge variant="outline" className="text-[10px] shrink-0">
                  {p.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Live Inquiries Overview */}
        <div className="p-5 sm:p-6 bg-brand-navy/70 border border-white/10 rounded-[2px] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="font-serif text-xl text-white">Live Enterprise Inquiries</h2>
            <Link
              href="/admin/inquiries"
              className="text-xs text-brand-brass hover:underline uppercase tracking-kicker rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
            >
              View All ({inquiries.length}) →
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            {inquiries.slice(0, 3).map((inq) => (
              <div key={inq.id} className="p-3.5 bg-white/5 border border-white/5 rounded-[2px] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-brand-brass shrink-0">
                      {inq.referenceCode}
                    </span>
                    <span className="font-medium text-white truncate">{inq.fullName}</span>
                  </div>
                  <Badge
                    variant={
                      inq.status === "NEW"
                        ? "default"
                        : inq.status === "IN_PROGRESS"
                        ? "outline"
                        : "navy"
                    }
                    className="text-[9px]"
                  >
                    {inq.status}
                  </Badge>
                </div>
                <p className="text-white/55 truncate">
                  {inq.inquiryType} • {inq.organization || inq.email}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Public Contact & Legal Launch Readiness Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 bg-brand-navy/70 border border-white/10 rounded-[2px] items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center gap-2 text-brand-brass text-[10px] uppercase tracking-kicker font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Active Public Routing</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-brand-brass" />
              {siteConfig.inquiryEmail}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-brand-brass" />
              {siteConfig.phoneDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-brand-brass" />
              juboh.com
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {launchCheckLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target="_blank"
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-brass/50 rounded-[2px] transition-colors flex flex-col justify-between gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
            >
              <span className="text-[9px] uppercase tracking-kicker text-emerald-300 font-semibold">
                {item.tag}
              </span>
              <span className="text-xs font-medium text-white group-hover:text-brand-brass inline-flex items-center justify-between gap-1">
                <span className="truncate">{item.label}</span>
                <ArrowRight className="h-3 w-3 shrink-0" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
