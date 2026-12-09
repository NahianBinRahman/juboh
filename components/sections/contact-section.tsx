"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { submitInquiryAction, InquiryActionResult } from "@/lib/inquiries/actions";
import { INQUIRY_TYPES } from "@/lib/inquiries/schema";
import { siteConfig } from "@/lib/site-config";
import {
  MessageSquare,
  FolderKanban,
  Layers,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export function ContactSection() {
  const [state, formAction, isPending] = useActionState<InquiryActionResult | null, FormData>(
    submitInquiryAction,
    null
  );
  const [mountTime, setMountTime] = React.useState<number | null>(null);

  React.useEffect(() => {
    setMountTime(Date.now());
  }, []);

  const contactOptions = [
    {
      title: "Start a Conversation",
      desc: "General inquiries and partnerships.",
      icon: MessageSquare,
    },
    {
      title: "Discuss a Project",
      desc: "Share details about your development or program.",
      icon: FolderKanban,
    },
    {
      title: "Explore Our Services",
      desc: "Learn how we can support your goals.",
      icon: Layers,
    },
    {
      title: "Join Our Team",
      desc: "Explore career opportunities.",
      icon: UserPlus,
    },
  ];

  return (
    <section className="scroll-section relative min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-center py-12 sm:py-14 lg:py-6 border-b border-brand-hairline overflow-hidden bg-[#FAF8F5]">
      {/* Background visual subtly placed on left */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 z-0 opacity-20 pointer-events-none">
        <Image
          src="/media/preview-contact-lounge.jpg"
          alt="JUBOH Companies International office lounge"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FAF8F5]/80 to-[#FAF8F5]" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Narrative & Options */}
          <div className="lg:col-span-6 space-y-4 max-w-xl slide-from-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase font-sans text-brand-brass">
                  WORK WITH US
                </span>
                <span className="w-8 h-[1px] bg-brand-brass opacity-60" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] text-brand-charcoal tracking-tight">
                Let&apos;s Build What&apos;s Next.
              </h2>
              <p className="text-xs sm:text-sm font-light text-brand-charcoal/75 leading-relaxed">
                We partner with public, private, and institutional clients to bring ambitious projects to life.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {contactOptions.map((opt) => {
                const IconComp = opt.icon;
                return (
                  <div key={opt.title} className="flex items-start gap-3">
                    <div className="p-2 rounded-full border border-brand-hairline bg-white text-brand-brass shadow-2xs shrink-0">
                      <IconComp className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-medium text-brand-charcoal">
                        {opt.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-brand-charcoal/65 font-light">
                        {opt.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end slide-from-right">
            <div className="w-full max-w-lg bg-white p-6 sm:p-7 rounded-[2px] border border-brand-hairline shadow-md space-y-4 card-hover-lift">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl sm:text-2xl text-brand-charcoal font-medium">
                  Send Us an Inquiry
                </h3>
                <Link
                  href="/contact#inquiry-form"
                  className="text-[11px] font-medium text-brand-brass hover:text-brand-charcoal underline underline-offset-4 transition-colors"
                >
                  Full Inquiry Form
                </Link>
              </div>

              {state?.success ? (
                <div className="p-6 bg-brand-ivory border border-brand-brass/40 text-brand-charcoal rounded-[2px] space-y-2 text-center">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-brand-brass" />
                  <p className="font-serif text-xl font-medium">Your inquiry was submitted.</p>
                  <p className="text-xs text-brand-charcoal/75 leading-relaxed">
                    {state.message}
                  </p>
                </div>
              ) : (
                <form action={formAction} className="space-y-3">
                  {/* Anti-spam hidden honeypot & speed timestamp */}
                  <div className="hidden opacity-0 pointer-events-none absolute -left-[9999px]" aria-hidden="true">
                    <input type="text" name="website_url_hp" tabIndex={-1} autoComplete="off" />
                  </div>
                  <input
                    type="hidden"
                    name="timestamp_start"
                    value={mountTime ? mountTime.toString() : ""}
                  />
                  <input type="hidden" name="inquiryType" value={INQUIRY_TYPES[7]} />

                  {state?.message && !state.success && (
                    <div
                      role="alert"
                      className="p-3 bg-red-50 border border-red-200 text-red-900 rounded-[2px] flex items-start gap-2.5 text-[11px]"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="font-medium">{state.message}</p>
                        <p className="text-red-800/80">
                          Need direct help? Email{" "}
                          <a href={`mailto:${siteConfig.inquiryEmail}`} className="underline">
                            {siteConfig.inquiryEmail}
                          </a>{" "}
                          or call{" "}
                          <a href={siteConfig.phoneHref} className="underline">
                            {siteConfig.phoneDisplay}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="home-fullName" className="text-[11px] font-sans font-medium text-brand-charcoal/80">
                        Full Name *
                      </label>
                      <input
                        id="home-fullName"
                        name="fullName"
                        type="text"
                        required
                        className="w-full h-9 px-3 text-xs border border-brand-hairline rounded-[2px] focus:outline-none focus:border-brand-brass bg-[#FAF8F5]"
                      />
                      {state?.errors?.fullName && (
                        <p className="text-[10px] text-red-600">{state.errors.fullName[0]}</p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="home-email" className="text-[11px] font-sans font-medium text-brand-charcoal/80">
                        Email *
                      </label>
                      <input
                        id="home-email"
                        name="email"
                        type="email"
                        required
                        className="w-full h-9 px-3 text-xs border border-brand-hairline rounded-[2px] focus:outline-none focus:border-brand-brass bg-[#FAF8F5]"
                      />
                      {state?.errors?.email && (
                        <p className="text-[10px] text-red-600">{state.errors.email[0]}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="home-organization" className="text-[11px] font-sans font-medium text-brand-charcoal/80">
                      Organization
                    </label>
                    <input
                      id="home-organization"
                      name="organization"
                      type="text"
                      className="w-full h-9 px-3 text-xs border border-brand-hairline rounded-[2px] focus:outline-none focus:border-brand-brass bg-[#FAF8F5]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="home-message" className="text-[11px] font-sans font-medium text-brand-charcoal/80">
                      How can we help? *
                    </label>
                    <textarea
                      id="home-message"
                      name="message"
                      rows={3}
                      required
                      minLength={15}
                      className="w-full p-2.5 text-xs border border-brand-hairline rounded-[2px] focus:outline-none focus:border-brand-brass bg-[#FAF8F5] resize-none"
                    />
                    {state?.errors?.message && (
                      <p className="text-[10px] text-red-600">{state.errors.message[0]}</p>
                    )}
                  </div>

                  <p className="text-[10px] text-brand-charcoal/65 leading-relaxed">
                    We use the details you provide to review, route, and respond to your inquiry. See our{" "}
                    <Link
                      href="/privacy"
                      className="text-brand-navy font-medium underline underline-offset-2 hover:text-brand-brass"
                    >
                      Privacy Policy
                    </Link>
                    . Please leave out passwords, payment details, government ID numbers, and confidential project documents.
                  </p>

                  <Button
                    type="submit"
                    disabled={isPending}
                    variant="default"
                    className="w-full h-10 text-xs tracking-kicker mt-1"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND INQUIRY</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
