import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AadhyaPhoneMockup } from "@/components/ui/AadhyaPhoneMockup";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTABlock } from "@/components/sections/FinalCTABlock";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Aadhya — AI D2C Operations Executive | TatvaHQ",
  description:
    "Aadhya handles your D2C WhatsApp ops — order confirmations, payment reminders, delivery updates, COD flows. Pay per message. Live in 7 days.",
  openGraph: {
    title: "Meet Aadhya — Your AI D2C Operations Executive",
    description:
      "Automates your D2C WhatsApp ops. Order updates, payment reminders, COD flows. Pay per message, not per month.",
  },
};

// ─── Ops problem cards ────────────────────────────────────────────────────────

const OPS_CARDS = [
  {
    emoji: "📦",
    title: "Order confirmation",
    subtext: "Manually copying order details into WhatsApp for each customer",
  },
  {
    emoji: "💳",
    title: "Payment reminder",
    subtext: "Chasing pending payments one customer at a time",
  },
  {
    emoji: "🚚",
    title: "Shipping update",
    subtext: "Copy-pasting tracking links from the courier portal to WhatsApp",
  },
  {
    emoji: "📞",
    title: "COD confirmation",
    subtext:
      "Calling or messaging to confirm cash-on-delivery orders before dispatch",
  },
  {
    emoji: "↩️",
    title: "Return initiation",
    subtext: "Collecting return details and sending pickup instructions manually",
  },
  {
    emoji: "💬",
    title: "Customer query",
    subtext: "'Where is my order?' answered twenty times a day",
  },
];

// ─── WhatsApp bubble helpers ──────────────────────────────────────────────────

function OutgoingBubble({
  text,
  timestamp,
  ticks = "✓✓",
}: {
  text: string;
  timestamp: string;
  ticks?: string;
}) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] bg-surface-teal-mid rounded-[14px] rounded-tr-[4px] px-3 py-2 shadow-sm">
        <p className="text-sm leading-[1.55] text-text-primary whitespace-pre-line">
          {text}
        </p>
        <div className="flex justify-end items-center gap-1 mt-1">
          <span className="text-[10px] text-text-tertiary">{timestamp}</span>
          <span className="text-[10px] text-text-teal">{ticks}</span>
        </div>
      </div>
    </div>
  );
}

function IncomingBubble({
  text,
  timestamp,
}: {
  text: string;
  timestamp: string;
}) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[75%] bg-surface-primary rounded-[14px] rounded-tl-[4px] px-3 py-2 shadow-sm border border-border-subtle">
        <p className="text-sm leading-[1.55] text-text-primary">{text}</p>
        <div className="flex justify-end items-center gap-1 mt-1">
          <span className="text-[10px] text-text-tertiary">{timestamp}</span>
          <span className="text-[10px] text-text-tertiary">✓</span>
        </div>
      </div>
    </div>
  );
}

function MessageColumn({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium text-text-tertiary uppercase tracking-[0.06em]">
        {label}
      </p>
      <div className="rounded-xl bg-surface-secondary border border-border-subtle p-3 flex flex-col gap-2">
        {children}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AadhyaPage() {
  const whatsappHref = process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "#";

  return (
    <>

      {/* ── Section 1: Hero ── */}
      <SectionWrapper
        variant="default"
        innerClassName="pt-16 lg:pt-[120px] pb-16 lg:pb-[80px] px-5 md:px-8 lg:px-10"
      >
        <div className="grid lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 lg:items-center">

          {/* Left column */}
          <div className="flex flex-col gap-5">
            <p
              className="text-base font-medium"
              style={{ color: "var(--color-agentCard-accent-aadhya)" }}
            >
              Meet आध्या
            </p>

            <h1 className="text-[32px] lg:text-[48px] font-medium text-text-primary leading-[1.15] tracking-[-0.02em]">
              Your AI D2C operations executive.{" "}
              <span className="text-text-secondary font-normal">
                1,000 orders. Zero manual WhatsApp work.
              </span>
            </h1>

            <p className="text-base lg:text-[18px] font-normal text-text-secondary leading-[1.65] max-w-[520px]">
              आध्या sends the WhatsApp messages your ops team sends manually
              every day — order confirmations, payment reminders, delivery
              updates, COD flows. Automatically, instantly, in Hinglish.
            </p>

            {/* CTA cluster */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-1">
              <Button
                variant="primary"
                href="/demo"
                className="justify-center"
              >
                Deploy आध्या for my brand →
              </Button>
              <Link
                href="#messages"
                className="flex items-center justify-center sm:justify-start text-sm font-medium text-cta-secondary-label hover:opacity-80 transition-opacity py-[14px] sm:py-0"
              >
                See what she sends
              </Link>
            </div>

            {/* Trust line */}
            <p className="text-[13px] font-normal text-text-tertiary">
              No setup fee · Pay per message · Live in 7 days
            </p>
          </div>

          {/* Right column — phone */}
          <div className="lg:translate-y-6">
            <div className="h-[400px] lg:h-auto overflow-hidden lg:overflow-visible">
              <AadhyaPhoneMockup />
            </div>
          </div>

        </div>
      </SectionWrapper>

      {/* ── Section 2: The ops problem ── */}
      <SectionWrapper variant="subtle">
        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
          What your ops team is doing manually right now
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {OPS_CARDS.map((card) => (
            <div
              key={card.title}
              className="p-4 rounded-lg bg-surface-secondary border border-border-default"
            >
              <p className="text-base font-medium text-text-primary mb-1">
                {card.emoji} {card.title}
              </p>
              <p className="text-sm font-normal leading-[1.65] text-text-secondary">
                {card.subtext}
              </p>
            </div>
          ))}
        </div>

        <p className="text-[20px] font-medium text-text-primary text-center mt-8">
          आध्या handles all of these. Automatically. At any scale.
        </p>
      </SectionWrapper>

      {/* ── Section 3: How Aadhya works ── */}
      <SectionWrapper variant="default">
        <HowItWorks
          headline="How आध्या works"
          subhead="Connect your order system. She handles the WhatsApp layer."
          steps={[
            {
              number: "01",
              title: "Order or payment event",
              description:
                "A new order, a pending payment, a dispatch from the warehouse, a delivery confirmation. Any event in your order system triggers आध्या.",
            },
            {
              number: "02",
              title: "आध्या sends the message",
              description:
                "The right WhatsApp message goes to the right customer at the right moment — in Hinglish, on-brand, with the exact order details pulled from your system.",
            },
            {
              number: "03",
              title: "Customer replies",
              description:
                "आध्या handles standard replies — 'where is my order', COD confirmations, return requests. Complex queries are flagged to your team.",
            },
            {
              number: "04",
              title: "Ops runs itself",
              description:
                "Your ops team gets a daily summary of escalations only — not a queue of routine messages to send. 500 orders feel like 50.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── Section 4: What Aadhya sends ── */}
      <SectionWrapper variant="subtle" id="messages">
        <div className="mb-10">
          <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25]">
            Real messages. Real Hinglish. Real D2C context.
          </h2>
          <p className="text-[15px] text-text-tertiary mt-2">
            These are examples of what आध्या sends — not templates, natural
            conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Column 1 — Order confirmation */}
          <MessageColumn label="When an order is placed">
            <OutgoingBubble
              text={`Hi Priya! 🎉 Aapka order confirm ho gaya. Order #BLM-4829 — Neroli Eau de Parfum x1, Rose Body Oil x2. Hum ise kal tak dispatch karenge. Koi sawaal ho toh yahan message karein.`}
              timestamp="2:14pm"
            />
          </MessageColumn>

          {/* Column 2 — Shipping update */}
          <MessageColumn label="When order is dispatched">
            <OutgoingBubble
              text={`Priya ji, aapka order dispatch ho gaya! 🚚 Tracking: DL-847291 (Delhivery). ETA kal by 6pm. Track karein: delhivery.com/track/DL-847291`}
              timestamp="10:30am"
            />
          </MessageColumn>

          {/* Column 3 — COD confirmation */}
          <MessageColumn label="Before COD delivery">
            <OutgoingBubble
              text={`Hi! Aapka COD order kal deliver hoga — ₹1,840 ready rakhein. Ghar pe koi hoga na? Delivery 10am-6pm ke beech hogi. Reply CONFIRM karein.`}
              timestamp="9:00am"
            />
            <IncomingBubble text="CONFIRM" timestamp="9:03am" />
          </MessageColumn>

        </div>
      </SectionWrapper>

      {/* ── Section 5: Metrics ── */}
      <SectionWrapper variant="default">
        <MetricsSection
          headline="What आध्या does to your ops workload"
          metrics={[
            {
              metric: "15+",
              label: "Hours saved per week",
              context:
                "For brands doing 1,000+ orders per month. Estimated from pilot data.",
            },
            {
              metric: "98%",
              label: "WhatsApp message open rate",
              context:
                "vs 20% for email. Your customers are already on WhatsApp.",
            },
            {
              metric: "₹0",
              label: "Setup cost",
              context: "No onboarding fee. Pay only for messages sent.",
            },
            {
              metric: "7 days",
              label: "Time to go live",
              context: "From first call to first automated message sent.",
            },
          ]}
          note=""
        />
      </SectionWrapper>

      {/* ── Section 6: Comparison table ── */}
      <SectionWrapper variant="subtle">
        <ComparisonTable
          sectionHeadline="आध्या vs manual ops vs WhatsApp API tools"
          columns={["आध्या", "Manual ops team", "WATI / AiSensy"]}
          tatvahqColumnIndex={0}
          rows={[
            {
              label: "Cost per message",
              values: ["₹0.30-0.50", "₹15-25 (staff time)", "₹0.50-1.00"],
            },
            {
              label: "Sends instantly",
              values: ["check", "cross", "check"],
            },
            {
              label: "Handles replies",
              values: ["check", "check", "cross"],
            },
            {
              label: "Hinglish native",
              values: ["check", "check", "cross"],
            },
            {
              label: "COD confirmation flow",
              values: ["check", "cross", "dash"],
            },
            {
              label: "Return initiation",
              values: ["check", "check", "cross"],
            },
            {
              label: "Scales with order volume",
              values: ["check", "cross", "check"],
            },
            {
              label: "Needs developer to set up",
              values: ["cross", "cross", "check"],
            },
          ]}
          inlineCta={{
            copy: "If your ops team is spending more than 2 hours a day on WhatsApp, आध्या pays for itself.",
            label: "See what it costs →",
            href: "/demo",
          }}
        />
      </SectionWrapper>

      {/* ── Section 7: FAQ ── */}
      <SectionWrapper variant="default">
        <FAQSection
          headline="Questions about आध्या"
          items={[
            {
              question:
                "Which order management systems does आध्या connect to?",
              answer:
                "We currently integrate via webhook — any system that can send a webhook on order events (Shopify, WooCommerce, Unicommerce, custom systems) can trigger आध्या. The integration is set up by us during onboarding. No developer work required from your side.",
            },
            {
              question:
                "What if a customer asks something आध्या cannot answer?",
              answer:
                "आध्या handles routine queries — order status, delivery ETA, COD confirmations, return initiation. If a customer asks something outside these flows (a complaint, a custom request, a refund dispute), आध्या flags it to your ops team with the full conversation context. She does not guess or give wrong information.",
            },
            {
              question: "Does आध्या work with cash-on-delivery orders?",
              answer:
                "Yes — COD confirmation is one of आध्या's core flows. She messages customers before dispatch to confirm delivery, reducing undelivered COD returns. She also handles the reply — 'CONFIRM' and its Hinglish equivalents are automatically processed.",
            },
            {
              question: "How is आध्या priced?",
              answer:
                "Per message sent. The exact per-message rate depends on your monthly volume — higher volume means a lower per-message rate. Meta's WhatsApp conversation fees are passed through at cost. A 20-minute call gives you the specific number for your order volume.",
            },
            {
              question: "Can आध्या send messages in regional languages?",
              answer:
                "Currently आध्या operates in Hinglish — a natural mix of Hindi and English that works across most urban and semi-urban Indian markets. Regional language support (Tamil, Telugu, Kannada, Marathi) is on the roadmap. If your customer base is primarily in a specific region, mention it on the call.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── Section 8: Final CTA ── */}
      <FinalCTABlock
        headline="Deploy आध्या. Stop sending WhatsApp messages manually."
        subhead="Tell us your order volume and which ops flows you want automated first. We will set up आध्या, connect to your order system, and have her sending live messages within 7 days."
        primaryCta={{
          label: "Book the free onboarding call →",
          href: "/demo",
        }}
        whatsappCta={{
          label: "Or WhatsApp Pratham directly",
          href: whatsappHref,
        }}
        trustPills={["No setup fee", "Pay per message", "Live in 7 days"]}
      />

    </>
  );
}
