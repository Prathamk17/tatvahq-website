"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

// ─── Props ────────────────────────────────────────────────────────────────────

interface RadhikaHeroProps {
  eyebrow: string;
  headline: string;
  subhead: string;
  trustLine: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

// ─── Animation types ──────────────────────────────────────────────────────────

type Step =
  | { type: "message"; id: string }
  | { type: "typing"; duration: number }
  | { type: "badge" }
  | { type: "pause"; duration: number };

// ─── Radhika conversation ─────────────────────────────────────────────────────

interface RadhikaMsg {
  id: string;
  role: "lead" | "agent" | "chips";
  text?: string;
  chips?: string[];
}

const RADHIKA_MSGS: RadhikaMsg[] = [
  {
    id: "r1",
    role: "lead",
    text: "Hi! Saw your 3BHK listing in Koramangala. Still available?",
  },
  {
    id: "r2",
    role: "agent",
    text: "Hi Arjun! Yes it\u2019s available \uD83D\uDE0A I\u2019m राधिका from Pinnacle Heights \u2014 mind if I ask a couple quick questions?",
  },
  {
    id: "r3",
    role: "chips",
    chips: ["This month", "1\u20133 months", "Just exploring"],
  },
  { id: "r4", role: "lead", text: "1\u20133 months" },
  { id: "r5", role: "agent", text: "Perfect. What\u2019s your budget range?" },
  {
    id: "r6",
    role: "chips",
    chips: ["\u20B980L\u20131Cr", "\u20B91\u20131.5Cr", "\u20B91.5Cr+"],
  },
];

const RADHIKA_STEPS: Step[] = [
  { type: "message", id: "r1" },
  { type: "typing", duration: 900 },
  { type: "message", id: "r2" },
  { type: "pause", duration: 300 },
  { type: "message", id: "r3" },
  { type: "pause", duration: 1200 },
  { type: "message", id: "r4" },
  { type: "typing", duration: 700 },
  { type: "message", id: "r5" },
  { type: "pause", duration: 200 },
  { type: "message", id: "r6" },
  { type: "pause", duration: 500 },
  { type: "badge" },
];

// ─── useConversationAnimation ─────────────────────────────────────────────────

function useConversationAnimation(steps: Step[], startDelay = 0) {
  const [visibleIds, setVisibleIds] = useState<string[]>([]);
  const [showTyping, setShowTyping] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const schedule = (fn: () => void, delay: number) => {
      const t = setTimeout(fn, delay);
      timeoutsRef.current.push(t);
    };

    const clearAll = () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };

    if (prefersReducedMotion) {
      const allIds = steps
        .filter(
          (s): s is Extract<Step, { type: "message" }> =>
            s.type === "message"
        )
        .map((s) => s.id);
      setVisibleIds(allIds);
      setShowBadge(true);
      return;
    }

    function run(index: number): void {
      if (index >= steps.length) {
        schedule(() => {
          clearAll();
          setVisibleIds([]);
          setShowTyping(false);
          setShowBadge(false);
          schedule(() => run(0), 200);
        }, 3000);
        return;
      }

      const step = steps[index];

      if (step.type === "message") {
        setVisibleIds((prev) => [...prev, step.id]);
        run(index + 1);
      } else if (step.type === "typing") {
        setShowTyping(true);
        schedule(() => {
          setShowTyping(false);
          run(index + 1);
        }, step.duration);
      } else if (step.type === "pause") {
        schedule(() => run(index + 1), step.duration);
      } else {
        setShowBadge(true);
        run(index + 1);
      }
    }

    schedule(() => run(0), startDelay);

    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { visibleIds, showTyping, showBadge };
}

// ─── TypingIndicator ──────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex justify-end">
      <div className="flex items-center gap-[3px] px-2.5 py-2 bg-surface-teal-mid rounded-[10px] rounded-tr-[3px] shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-[5px] h-[5px] rounded-full bg-text-tertiary"
            style={{
              animation: "typingBounce 1.2s ease-in-out infinite",
              animationDelay: `${i * 150}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── WhatsApp Icon ────────────────────────────────────────────────────────────

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.345.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

// ─── RadhikaPhone ─────────────────────────────────────────────────────────────

function RadhikaPhone() {
  const { visibleIds, showTyping, showBadge } = useConversationAnimation(
    RADHIKA_STEPS,
    0
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, [visibleIds, showTyping]);

  const msgs = RADHIKA_MSGS.filter((m) => visibleIds.includes(m.id));

  return (
    <div className="rounded-[28px] border-[4px] border-surface-inverse bg-surface-primary shadow-xl overflow-hidden w-full max-w-[320px] mx-auto">
      {/* Dynamic island */}
      <div className="flex justify-center pt-3 pb-1.5 bg-surface-primary">
        <div className="w-[64px] h-[16px] rounded-full bg-surface-inverse" />
      </div>

      {/* Contact header */}
      <div className="flex items-center gap-2 px-3 py-2 bg-surface-primary border-b border-border-subtle">
        <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
          <Image
            src="/radhika.jpg"
            alt="Radhika"
            width={28}
            height={28}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-text-primary leading-tight">
            राधिका
          </p>
          <p className="text-[9px] text-text-tertiary leading-tight">
            Pinnacle Heights
          </p>
        </div>
        <WhatsAppIcon className="h-3.5 w-3.5 text-cta-whatsapp-bg shrink-0" />
      </div>

      {/* Chat area */}
      <div
        ref={scrollRef}
        className="h-[280px] px-2.5 pt-2.5 pb-3 flex flex-col gap-2 bg-surface-secondary overflow-y-auto no-scrollbar"
      >
        {msgs.map((msg) => {
          if (msg.role === "lead") {
            return (
              <div key={msg.id} className="flex justify-start bubble-enter">
                <div className="max-w-[88%] px-2 py-1.5 text-[11px] leading-[1.5] text-text-primary bg-surface-primary rounded-[10px] rounded-tl-[3px] shadow-sm">
                  {msg.text}
                </div>
              </div>
            );
          }
          if (msg.role === "agent") {
            return (
              <div key={msg.id} className="flex justify-end bubble-enter">
                <div className="max-w-[88%] px-2 py-1.5 text-[11px] leading-[1.5] text-text-primary bg-surface-teal-mid rounded-[10px] rounded-tr-[3px] shadow-sm">
                  {msg.text}
                </div>
              </div>
            );
          }
          return (
            <div key={msg.id} className="flex flex-wrap gap-1.5 bubble-enter">
              {msg.chips?.map((chip) => (
                <span
                  key={chip}
                  className="px-2 py-1 text-[9px] border border-border-default rounded-full text-text-secondary leading-none"
                >
                  {chip}
                </span>
              ))}
            </div>
          );
        })}

        {showTyping && <TypingIndicator />}
      </div>

      {/* Status badge */}
      {showBadge && (
        <div className="px-3 py-2 bg-cta-primary-bg bubble-enter">
          <p className="text-[10px] font-medium text-cta-primary-label text-center">
            ⚡ Lead qualified — summary sent to your sales team
          </p>
        </div>
      )}
    </div>
  );
}

// ─── RadhikaHero ──────────────────────────────────────────────────────────────

export function RadhikaHero({
  eyebrow = "Meet राधिका",
  headline = "Your AI real estate sales executive. Responds in 60 seconds. Works every Sunday.",
  subhead = "राधिका qualifies your leads on WhatsApp in Hinglish — within 60 seconds of every enquiry, any time of day. Your team wakes up to a list of serious buyers, not a backlog of unanswered messages.",
  trustLine = "No setup fee · Pay per qualified lead · Live in 7 days",
  primaryCta = { label: "Deploy राधिका for my project →", href: "/demo" },
  secondaryCta = { label: "See what she says to leads", href: "#conversation" },
}: Partial<RadhikaHeroProps> = {}) {
  return (
    <SectionWrapper
      variant="default"
      innerClassName="pt-16 lg:pt-[120px] pb-16 lg:pb-[80px] px-5 md:px-8 lg:px-10"
    >
      <div className="grid lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 lg:items-center">

        {/* ── Left column — text content ── */}
        <div className="flex flex-col gap-5">
          {eyebrow && (
            <p className="text-[16px] font-medium text-cta-primary-bg tracking-[0]">
              {eyebrow}
            </p>
          )}

          <h1 className="text-[32px] lg:text-[46px] font-medium text-text-primary leading-[1.15] tracking-[-0.02em]">
            {headline}
          </h1>

          <p className="text-base lg:text-[17px] font-normal text-text-secondary leading-[1.65] max-w-[520px]">
            {subhead}
          </p>

          {/* CTA cluster */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-1">
            <Button
              variant="primary"
              href={primaryCta.href}
              className="justify-center"
            >
              {primaryCta.label}
            </Button>
            <Link
              href={secondaryCta.href}
              className="flex items-center justify-center sm:justify-start gap-1 text-sm font-medium text-cta-secondary-label hover:opacity-80 transition-opacity py-[14px] sm:py-0"
            >
              {secondaryCta.label}
            </Link>
          </div>

          {/* Trust line */}
          <p className="text-[13px] font-normal text-text-tertiary">
            {trustLine}
          </p>
        </div>

        {/* ── Right column — animated phone mockup ── */}
        <div id="conversation" className="lg:translate-y-6">
          <div className="h-[460px] lg:h-auto overflow-hidden lg:overflow-visible">
            <RadhikaPhone />
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
}
