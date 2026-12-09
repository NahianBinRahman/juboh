import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIntro } from "@/components/sections/service-intro";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for J.S. Uboh Enterprises, Inc., operating as JUBOH Companies (JUBOH Companies International), covering juboh.com and website inquiry handling.",
};

const EFFECTIVE_DATE = "December 10, 2026";
const PRODUCTION_DOMAIN = "juboh.com";
const LEGAL_OPERATOR = "J.S. Uboh Enterprises, Inc., operating as JUBOH Companies";

export default function PrivacyPage() {
  return (
    <div>
      <ServiceIntro
        kicker="Legal & Privacy"
        title="Privacy Policy"
        description={`How ${LEGAL_OPERATOR} handles personal information on ${PRODUCTION_DOMAIN} and through website inquiry submissions.`}
      />

      <article
        aria-label="Privacy Policy"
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

          <section aria-labelledby="privacy-section-1" className="space-y-3">
            <h2
              id="privacy-section-1"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              1. Who we are and what this policy covers
            </h2>
            <p>
              {LEGAL_OPERATOR} (JUBOH, we, our, or us), also presented publicly as{" "}
              {siteConfig.name}, operates this public website ({PRODUCTION_DOMAIN}). This
              policy explains how we handle personal information when you browse the site,
              use an inquiry form, or communicate with us about a website inquiry.
            </p>
            <p>
              This policy covers the public website and related inquiry handling. A
              specific engagement, application, payment, affiliate program, or third-party
              site may have a separate privacy notice that governs its own processing.
            </p>
          </section>

          <section aria-labelledby="privacy-section-2" className="space-y-3">
            <h2
              id="privacy-section-2"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              2. Information you provide
            </h2>
            <p>
              Depending on the form or communication, you may provide:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Your name and work or institutional email address</li>
              <li>Optional telephone number and organization or institution name</li>
              <li>Selected operating discipline or area of interest</li>
              <li>A description of your request and any follow-up correspondence</li>
            </ul>
            <p>
              Fields marked as required help us process the inquiry. Other fields are
              optional. Please leave out passwords, full payment information, government
              identifiers, medical information, and confidential documents. If those
              details are necessary for a later engagement, ask us for the appropriate
              submission channel.
            </p>
          </section>

          <section aria-labelledby="privacy-section-3" className="space-y-3">
            <h2
              id="privacy-section-3"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              3. Information from your visit
            </h2>
            <p>
              When you visit a website, your browser sends information needed to deliver
              pages, such as an IP address and browser information. The site and its
              hosting and security providers may also receive request timestamps, device
              or operating system information, pages requested, referral information, and
              error or security logs. We use relevant technical information to deliver the
              site, troubleshoot problems, and protect against misuse.
            </p>
          </section>

          <section aria-labelledby="privacy-section-4" className="space-y-3">
            <h2
              id="privacy-section-4"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              4. How we use information
            </h2>
            <p>
              We use inquiry information to understand your request, route it to the
              relevant team, respond or arrange a discussion, and keep related business
              records. We may use information to operate and improve the site, monitor
              delivery and reliability, prevent misuse, respond to lawful requests, and
              establish, exercise, or defend legal claims.
            </p>
            <p>
              If we send marketing emails, you can unsubscribe through the message or ask
              us to remove you from the relevant list. Unsubscribing does not prevent us
              from replying to an inquiry or sending communications needed for an existing
              relationship.
            </p>
          </section>

          <section aria-labelledby="privacy-section-5" className="space-y-3">
            <h2
              id="privacy-section-5"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              5. Who may receive information
            </h2>
            <p>
              Relevant JUBOH personnel may receive inquiries to respond to the subject you
              select. Service providers that help us operate the site and handle
              communications may receive information needed for their work, including:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Hosting and network security infrastructure providers (Vercel)</li>
              <li>Database and inquiry record storage providers (Supabase)</li>
              <li>Transactional email delivery providers (Resend, when enabled)</li>
            </ul>
            <p>
              We may disclose information to professional advisers when necessary, to
              authorities where required or permitted by law, or to protect legal rights,
              safety, and site security. If the business is involved in a merger,
              acquisition, financing, reorganization, or sale of assets, information may
              be shared with appropriate parties subject to applicable requirements. We
              may also share information at your direction or with your permission.
            </p>
          </section>

          <section aria-labelledby="privacy-section-6" className="space-y-3">
            <h2
              id="privacy-section-6"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              6. Cookies, analytics, and privacy signals
            </h2>
            <p>
              Public pages on {PRODUCTION_DOMAIN} do not set advertising, behavioral
              analytics, or session-replay cookies, and we do not embed third-party
              advertising pixels or cross-site tracking scripts. The application uses a
              strictly necessary HTTP-only session cookie (<code>juboh_admin_session</code>)
              solely for authorized administrators signing in to the private management
              portal.
            </p>
            <p>
              Your browser allows you to manage or clear cookies. Blocking strictly
              necessary cookies affects only administrative login functionality and does
              not restrict public browsing or inquiry submissions.
            </p>
            <p>
              <strong>Sale, sharing, and privacy signals:</strong> We do not sell personal
              information and do not share personal information for cross-context
              behavioral or targeted advertising. Because no third-party cross-site
              tracking or targeted advertising flows operate on this website, Do Not
              Track (DNT) and Global Privacy Control (GPC) browser signals remain honored
              by default without requiring a separate opt-out toggle.
            </p>
          </section>

          <section aria-labelledby="privacy-section-7" className="space-y-3">
            <h2
              id="privacy-section-7"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              7. Retention and security
            </h2>
            <p>
              We retain inquiry information for as long as needed to respond, manage
              follow-up or a resulting business relationship, and meet applicable
              recordkeeping, legal, or dispute-resolution needs. Factors include the type
              of record, its purpose, any applicable agreement or legal requirement, and
              whether an issue remains open. Technical logs are kept according to
              operational, security, and legal needs.
            </p>
            <p>
              We use reasonable safeguards designed to protect information from
              unauthorized access, use, or disclosure. Internet transmissions and storage
              cannot be guaranteed to be completely secure.
            </p>
          </section>

          <section aria-labelledby="privacy-section-8" className="space-y-3">
            <h2
              id="privacy-section-8"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              8. Links and service providers outside this website
            </h2>
            <p>
              Other organizations may operate social media, payment, recruiting, or other
              pages linked from our website. Review their privacy policies before
              submitting information. If an embedded feature loads a third-party service
              on our site, its data handling will be described here when applicable.
            </p>
          </section>

          <section aria-labelledby="privacy-section-9" className="space-y-3">
            <h2
              id="privacy-section-9"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              9. Choices and privacy rights
            </h2>
            <p>
              Depending on your location and applicable law, you may have rights to
              confirm whether we process your information, access it, correct it, delete
              it, or receive a portable copy. You may also have rights to opt out of
              certain uses or disclosures, appeal a denied request, use an authorized
              agent, or be free from unlawful discrimination for exercising a privacy right.
              Applicable exceptions may limit a request.
            </p>
            <p>
              To submit a request, email{" "}
              <a
                href={`mailto:${siteConfig.inquiryEmail}?subject=Privacy%20Request`}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.inquiryEmail}
              </a>{" "}
              with &ldquo;Privacy Request&rdquo; in the subject line, or call{" "}
              <a
                href={siteConfig.phoneHref}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.phoneDisplay}
              </a>
              . Tell us which right you want to exercise and provide enough detail to
              locate your information. We may need to verify your identity or an
              agent&apos;s authority. Please do not send government ID or sensitive
              documents by ordinary email. Where an appeal right applies, reply with
              &ldquo;Privacy Appeal&rdquo; in the subject line. We handle verified requests
              within applicable legal timeframes.
            </p>
            <p>
              The categories of personal information collected through this site, the
              business purposes for collection, and the categories of service providers
              with whom information is shared are set out in Sections 2 through 5 above.
            </p>
          </section>

          <section aria-labelledby="privacy-section-10" className="space-y-3">
            <h2
              id="privacy-section-10"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              10. Children&apos;s privacy
            </h2>
            <p>
              The public corporate site is intended for a general business audience. We
              do not knowingly collect personal information through it from children under
              13. If you believe a child under 13 has provided personal information, please
              contact us so we can review the report and handle the information as
              required by applicable law.
            </p>
          </section>

          <section aria-labelledby="privacy-section-11" className="space-y-3">
            <h2
              id="privacy-section-11"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              11. Visitors outside the United States
            </h2>
            <p>
              JUBOH is based in the United States. Information you provide may be handled
              in the United States. If a specific service involves additional local
              privacy requirements or transfers that require a separate notice, we will
              provide the applicable information for that service.
            </p>
          </section>

          <section aria-labelledby="privacy-section-12" className="space-y-3">
            <h2
              id="privacy-section-12"
              className="font-serif text-2xl sm:text-[1.65rem] text-brand-charcoal font-normal"
            >
              12. Changes and contact
            </h2>
            <p>
              We will post an updated policy here and change the effective date at the top
              when updates occur. We will provide additional notice or obtain consent when
              required by law. For a privacy question or an accessible copy of this
              policy, email{" "}
              <a
                href={`mailto:${siteConfig.inquiryEmail}`}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.inquiryEmail}
              </a>
              , call{" "}
              <a
                href={siteConfig.phoneHref}
                className="text-brand-navy font-medium underline underline-offset-4 decoration-brand-brass/60 hover:text-brand-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
              >
                {siteConfig.phoneDisplay}
              </a>
              , or use the website&apos;s{" "}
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
