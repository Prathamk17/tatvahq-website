"use client";

import { useEffect, useRef, useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { BrandWord } from "@/components/ui/BrandWord";

// ─── TatvaStory ───────────────────────────────────────────────────────────────
// Editorial brand story section. No props — copy is fixed.
// Manages its own SectionWrapper (subtle).

export function TatvaStory() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect user's motion preference — check once on mount
    const prefersReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    // py-0 overrides default section padding so dividers sit flush
    <SectionWrapper
      variant="subtle"
      innerClassName="px-5 md:px-8 lg:px-10 py-0"
    >

      {/* Top divider */}
      <div aria-hidden="true" className="h-px bg-border-default opacity-50" />

      {/* Main content — observed for scroll animation */}
      <div ref={sectionRef} className="py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 lg:gap-20">

          {/* ── Left column — dictionary entry ── */}
          <div
            className={[
              "flex flex-col items-center md:items-start",
              "transition-[opacity,transform] duration-[600ms] ease-out",
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-4",
            ].join(" ")}
          >
            {/* Large Devanagari display word */}
            <span
              className="font-devanagari font-medium text-cta-primary-bg select-none"
              style={{ fontSize: "clamp(72px, 8vw, 96px)", lineHeight: "1.0" }}
              lang="hi"
              aria-label="tatva"
            >
              तत्व
            </span>

            {/* Romanisation + meaning — dictionary-entry style */}
            <div className="mt-3 text-center md:text-left">
              <p className="text-[13px] font-normal text-text-tertiary tracking-[0.08em]">
                tatva
              </p>
              <p className="text-[13px] font-normal text-text-tertiary italic">
                element, essence, principle
              </p>
            </div>
          </div>

          {/* ── Right column — brand story ── */}
          <article>

            {/* Block 1 — lead paragraph, slightly larger */}
            <p
              className={[
                "text-[18px] font-normal leading-[1.75] text-text-primary mb-6",
                "transition-[opacity,transform] duration-500 ease-out",
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2",
              ].join(" ")}
              style={{ transitionDelay: visible ? "0ms" : "0ms" }}
            >
              Every business runs on small repeated actions. A lead followed up.
              A payment confirmed. An order tracked. A question answered at 11pm
              on a Sunday.
            </p>

            {/* Block 2 */}
            <p
              className={[
                "text-base font-normal leading-[1.75] text-text-secondary mb-5",
                "transition-[opacity,transform] duration-500 ease-out",
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2",
              ].join(" ")}
              style={{ transitionDelay: visible ? "100ms" : "0ms" }}
            >
              When these happen, the business moves. When they don&apos;t, leads
              go cold, customers get frustrated, and your team spends their best
              hours on work that should be automatic.
            </p>

            {/* Block 3 — inline Devanagari brand word */}
            <p
              className={[
                "text-base font-normal leading-[1.75] text-text-secondary mb-5",
                "transition-[opacity,transform] duration-500 ease-out",
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2",
              ].join(" ")}
              style={{ transitionDelay: visible ? "200ms" : "0ms" }}
            >
              <BrandWord word="tatva" script="devanagari" /> means element —
              the basic unit that makes a larger thing possible. We build the
              elements that keep your business running, so your team can focus
              on the work that actually needs a human.
            </p>

            {/* Block 4 — conclusion, slightly heavier weight */}
            <p
              className={[
                "text-base font-medium leading-[1.65] text-text-primary",
                "transition-[opacity,transform] duration-500 ease-out",
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2",
              ].join(" ")}
              style={{ transitionDelay: visible ? "300ms" : "0ms" }}
            >
              Radhika is the element that qualifies your real estate leads.
              Aadhya is the element that runs your D2C ops. Small, specific,
              always on.
            </p>

          </article>
        </div>
      </div>

      {/* Bottom divider */}
      <div aria-hidden="true" className="h-px bg-border-default opacity-50" />

    </SectionWrapper>
  );
}
