"use client";

import * as React from "react";
import Link from "next/link";
import { useActionState } from "react";
import { loginAdminAction } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { ShieldAlert, ArrowLeft, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAdminAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09121C] px-4 sm:px-6 py-10 relative overflow-hidden">
      {/* Subtle Architectural Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(197, 160, 89, 0.08), transparent 60%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md bg-brand-navy/95 border border-white/10 border-t-2 border-t-brand-brass p-6 sm:p-10 rounded-[2px] shadow-2xl space-y-7">
        {/* Header Wordmark */}
        <div className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex flex-col items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass rounded-[2px]"
          >
            <span className="font-serif tracking-[0.2em] text-3xl font-normal text-white leading-none">
              JUBOH
            </span>
            <span className="text-[8px] tracking-[0.38em] uppercase font-sans text-brand-brass font-semibold mt-1">
              COMPANIES
            </span>
          </Link>

          <div className="pt-3 border-t border-white/10">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-kicker text-brand-brass font-semibold mb-1.5">
              <Lock className="h-3 w-3" />
              <span>Authorized Portal</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-[1.75rem] text-white font-normal">
              Enterprise Administration
            </h1>
            <p className="text-xs text-white/60 font-light mt-1">
              Secure CMS access for authorized corporate officers.
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {state?.error && (
          <div
            role="alert"
            className="p-3.5 bg-red-950/60 border border-red-800/60 rounded-[2px] text-xs text-red-200 flex items-center gap-2.5"
          >
            <ShieldAlert className="h-4 w-4 text-red-400 shrink-0" />
            <span>{state.error}</span>
          </div>
        )}

        {/* Login Form */}
        <form action={formAction} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="admin-email"
              className="text-[11px] uppercase tracking-kicker font-semibold text-white/80 block"
            >
              Authorized Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@juboh.com"
              className="w-full h-11 px-3.5 bg-white/5 border border-white/15 rounded-[2px] text-sm text-white placeholder-white/35 focus:outline-none focus:border-brand-brass focus:ring-1 focus:ring-brand-brass transition-all"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="admin-password"
              className="text-[11px] uppercase tracking-kicker font-semibold text-white/80 block"
            >
              Security Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full h-11 px-3.5 bg-white/5 border border-white/15 rounded-[2px] text-sm text-white placeholder-white/35 focus:outline-none focus:border-brand-brass focus:ring-1 focus:ring-brand-brass transition-all"
            />
          </div>

          <div className="pt-1">
            <Button
              type="submit"
              variant="default"
              size="lg"
              disabled={isPending}
              className="w-full h-12 text-xs tracking-kicker font-semibold"
            >
              {isPending ? "Authenticating..." : "Authenticate Session →"}
            </Button>
          </div>
        </form>

        {/* Return to Public Portal */}
        <div className="pt-4 border-t border-white/10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white transition-colors rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brass"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
