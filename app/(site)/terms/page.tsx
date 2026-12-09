import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIntro } from "@/components/sections/service-intro";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing use of the JUBOH Companies International public website (juboh.com) and preliminary inquiries.",
};

const EFFECTIVE_DATE = "December 10, 2026";
const PRODUCTION_DOMAIN = "juboh.com";
const LEGAL_OPERATOR = "J.S. Uboh Enterprises, Inc., operating as JUBOH Companies";

export default function TermsPage() {
  return (
    <div>
      <ServiceIntro
        kicker="Legal & Governance"
        title="Terms of Service"
        description={`Terms governing access to ${PRODUCTION_DOMAIN} and communications submitted to ${LEGAL_OPERATOR}.`}
      />

      <article
        aria-label="Terms of Service"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <div className="max-w-3xl mx-auto space-y-10 text-brand-charcoal/85 text-sm sm:text-base leading-relaxed font-light">
          <div className="p-5 bg-white border border-brand-hairline rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-brand-charcoal/75">
            <p>
              <strong className="font-semibold text-brand-charcoal">
                Effective date and last updated:
              </strong>{" "}
              <time dateTime="2026-12-10">{EFFECTIVE_DATE}</time>
            </p>
            <p>
              <strong className="font-semibold text-brand-charcoal">Website:</strong>{" "}
              {PRODUCTION_DOMAIN}
            </p>
          </div>

          <section aria-labelledby="terms-section-1" className="space-y-3">
            <h2
              id="terms-section-1"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              1. Operator and scope of terms
            </h2>
            <p>
              {LEGAL_OPERATOR} (JUBOH, we, our, or us), operating publicly as{" "}
              {siteConfig.name}, provides this website ({PRODUCTION_DOMAIN}). By
              accessing or browsing this website or submitting an inquiry, you agree to
              comply with these Terms of Service and applicable law.
            </p>
          </section>

          <section aria-labelledby="terms-section-2" className="space-y-3">
            <h2
              id="terms-section-2"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              2. Informational purpose and no binding offer
            </h2>
            <p>
              Materials published on {PRODUCTION_DOMAIN}—including service descriptions,
              case studies, and insights—are provided for general corporate informational
              purposes only. Nothing on this website constitutes a binding legal offer,
              fiduciary commitment, financial or investment underwriting commitment, or
              contractual representation unless expressly executed in a separate written
              agreement signed by authorized representatives.
            </p>
          </section>

          <section aria-labelledby="terms-section-3" className="space-y-3">
            <h2
              id="terms-section-3"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              3. Acceptable use and inquiry submissions
            </h2>
            <p>
              When using {PRODUCTION_DOMAIN} or submitting an inquiry, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Interfere with site availability, probe security controls, or attempt
                unauthorized access to administrative areas
              </li>
              <li>
                Submit automated spam, misleading identity details, or unlawful material
              </li>
              <li>
                Include passwords, payment details, government identification numbers, or
                confidential project documents in public inquiry forms
              </li>
            </ul>
            <p>
              Information submitted through inquiry forms is handled in accordance with
              our{" "}
              <Link
                href="/privacy"
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="terms-section-4" className="space-y-3">
            <h2
              id="terms-section-4"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              4. Intellectual property and brand assets
            </h2>
            <p>
              All trademarks, trade names (including {siteConfig.name} and JUBOH
              Companies), brand statements (including &ldquo;{siteConfig.brandStatement}&rdquo;),
              editorial copy, architectural descriptions, layouts, and visual media on
              this website are owned by or licensed to {LEGAL_OPERATOR} and are protected
              by applicable intellectual property laws. You may view and print pages for
              lawful internal business evaluation, provided proprietary notices remain
              intact.
            </p>
          </section>

          <section aria-labelledby="terms-section-5" className="space-y-3">
            <h2
              id="terms-section-5"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              5. Third-party links and separate program terms
            </h2>
            <p>
              This website may reference external resources or separate initiatives.
              Third-party websites are governed by their own terms and privacy policies.
              Any executive education program, vendor engagement, or transaction agreement
              may be subject to separate written terms.
            </p>
          </section>

          <section aria-labelledby="terms-section-6" className="space-y-3">
            <h2
              id="terms-section-6"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              6. Disclaimers and limitation of liability
            </h2>
            <p>
              This website is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis. To the fullest extent permitted by law, JUBOH
              disclaims implied warranties regarding site availability, accuracy, or fitness
              for a particular purpose and is not liable for indirect, incidental, or
              consequential damages arising from your access to or inability to access
              this public website.
            </p>
          </section>

          <section aria-labelledby="terms-section-7" className="space-y-3">
            <h2
              id="terms-section-7"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              7. Updates and contact
            </h2>
            <p>
              We may revise these Terms of Service from time to time by updating this page
              and its effective date. Questions regarding these terms or legal notices may
              be directed to{" "}
              <a
                href={`mailto:${siteConfig.inquiryEmail}`}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.inquiryEmail}
              </a>
              , by phone at{" "}
              <a
                href={siteConfig.phoneHref}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.phoneDisplay}
              </a>
              , or through our{" "}
              <Link
                href="/contact#inquiry-form"
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
