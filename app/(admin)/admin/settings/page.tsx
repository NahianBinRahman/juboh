import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ExternalLink, Lock } from "lucide-react";

export default function AdminSettingsPage() {
  const complianceRows = [
    { label: "Approved Public Brand Name", value: siteConfig.name },
    { label: "Legal Corporate Operator", value: "J.S. Uboh Enterprises, Inc., operating as JUBOH Companies" },
    { label: "Production Domain", value: "juboh.com" },
    { label: "Unified Public & Privacy Inbox", value: siteConfig.inquiryEmail },
    { label: "Tap-to-Call Telephone", value: `${siteConfig.phoneDisplay} (${siteConfig.phoneHref})` },
    {
      label: "Verified Social Links",
      value:
        siteConfig.socialLinks.length > 0
          ? `${siteConfig.socialLinks.length} verified profiles published`
          : "Hidden until verified JUBOH profile URLs are provided",
    },
    { label: "Privacy & Terms Effective Date", value: "December 10, 2026" },
    { label: "Approved Brand Statement", value: siteConfig.tagline },
  ];

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
            Governance &amp; Metadata
          </p>
          <h1 className="font-serif text-3xl text-white font-normal mt-1">
            Brand &amp; Policy Settings
          </h1>
          <p className="text-xs text-white/55 mt-1">
            Centralized contact, branding, and published legal policy configuration.
          </p>
        </div>

        <Badge variant="outline" className="inline-flex items-center gap-1.5 self-start sm:self-auto">
          <Lock className="h-3 w-3 text-brand-brass" />
          <span>Source: lib/site-config.ts</span>
        </Badge>
      </div>

      <div className="bg-brand-navy/70 border border-white/10 rounded-[2px] p-5 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 text-xs text-brand-brass font-medium">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>Synchronized with Designer Handoff, Privacy Policy &amp; Terms of Service</span>
        </div>

        <div className="divide-y divide-white/10">
          {complianceRows.map((row) => (
            <div
              key={row.label}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6 text-xs"
            >
              <span className="text-white/55 uppercase tracking-kicker text-[10px] font-medium">
                {row.label}
              </span>
              <span className="text-white font-medium sm:text-right break-all sm:break-normal">
                {row.value}
              </span>
            </div>
          ))}

          <div className="py-3.5 space-y-1.5 text-xs">
            <span className="text-white/55 uppercase tracking-kicker text-[10px] font-medium block">
              Approved Corporate Descriptor
            </span>
            <p className="p-3.5 bg-white/5 border border-white/10 rounded-[2px] text-white/85 leading-relaxed font-light">
              {siteConfig.description}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-white/50">
            Verify live published pages:
          </span>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/privacy"
              target="_blank"
              className="text-brand-brass hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Privacy Policy</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <Link
              href="/terms"
              target="_blank"
              className="text-brand-brass hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Terms of Service</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <Link
              href="/contact#inquiry-form"
              target="_blank"
              className="text-brand-brass hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <span>Inquiry Form</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
