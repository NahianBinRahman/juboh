"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    let observer: IntersectionObserver | null = null;
    let timer1: NodeJS.Timeout | null = null;
    let timer2: NodeJS.Timeout | null = null;
    let rafId: number | null = null;

    const initSections = () => {
      const sections = document.querySelectorAll(".scroll-section");
      if (!sections.length) return;

      if (!observer) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in-view");
              } else {
                // If scrolled far below back into future view
                const rect = entry.boundingClientRect;
                if (rect.top > window.innerHeight * 0.95) {
                  entry.target.classList.remove("is-in-view");
                }
              }
            });
          },
          {
            threshold: [0, 0.05, 0.15],
            rootMargin: "60px 0px 60px 0px",
          }
        );
      }

      sections.forEach((sec, idx) => {
        const rect = sec.getBoundingClientRect();
        // The first section or any section currently in the viewport gets is-in-view immediately
        if (idx === 0 || (rect.top < window.innerHeight && rect.bottom > 0)) {
          sec.classList.add("is-in-view");
        }
        observer?.observe(sec);
      });
    };

    // When navigating to home page, reset scroll position if needed and re-initialize
    rafId = requestAnimationFrame(() => {
      initSections();
    });

    timer1 = setTimeout(initSections, 120);
    timer2 = setTimeout(initSections, 400);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (timer1) clearTimeout(timer1);
      if (timer2) clearTimeout(timer2);
      observer?.disconnect();
      observer = null;
    };
  }, [pathname]);

  return <>{children}</>;
}
