import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { FinalCTABlock } from "@/components/sections/FinalCTABlock";

export const metadata: Metadata = {
  title: "About TatvaHQ — AI Agents Built in Jaipur",
  description:
    "TatvaHQ is a Jaipur-based AI startup building named AI agents for Indian businesses. Founded by Pratham Khandelwal. MSME registered under Udyam scheme.",
  openGraph: {
    title: "About TatvaHQ",
    description: "We build AI employees for Indian businesses. Based in India.",
  },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* ── Section 1: Opening ────────────────────────────────────────────── */}
      <SectionWrapper variant="default" innerClassName="py-16 lg:py-24">
        <div className="max-w-2xl">
          <h1 className="text-[28px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-text-primary">
            We build AI employees for Indian businesses.{" "}
            We are based in India.
          </h1>
          <p className="mt-5 text-base lg:text-[18px] leading-[1.75] text-text-secondary">
            TatvaHQ makes named AI agents — Radhika for real estate lead
            qualification and Aadhya for D2C ops. Both agents work on
            conversational channels, speak Hinglish, and are priced on outcomes.
            We are currently in pilot with real estate developers in Jaipur and
            Pune.
          </p>
        </div>
      </SectionWrapper>

      {/* ── Section 2: Founder ────────────────────────────────────────────── */}
      <SectionWrapper variant="subtle">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-start">

          {/* Left col: Avatar + identity (40%) */}
          <div>
            <div
              className="w-[120px] h-[120px] rounded-full bg-testimonial-avatarBg flex items-center justify-center"
            >
              <span
                className="text-[32px] font-medium text-testimonial-initials leading-none select-none"
              >
                PK
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[18px] font-medium text-text-primary leading-snug">
                Pratham Khandelwal
              </p>
              <p className="mt-1 text-[14px] text-text-secondary">Founder, TatvaHQ</p>
              <p className="mt-1 text-[14px] text-text-secondary">Jaipur, Rajasthan</p>
            </div>
          </div>

          {/* Right col: Story (60%) */}
          <div>
            <h2 className="text-[20px] lg:text-[24px] font-medium leading-[1.3] text-text-primary mb-5">
              Why I built this
            </h2>
            <div className="space-y-5">
              <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
                I spent two years in data engineering and another year running
                operations at a marketing agency. In both roles, the same
                problem kept appearing — there was always more WhatsApp work
                than anyone had time for. Leads going unanswered. Customers
                waiting for updates that someone forgot to send.
              </p>
              <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
                When I started talking to real estate developers in Jaipur, I
                found the same problem at a different scale. A developer getting
                10000 leads a month from MagicBricks and 99acres, running a
                team of 12 telecallers, still losing 40% of their leads to
                competitors because the leads came in at night. The telecallers
                were not failing. The job was impossible for humans to do at
                that hour.
              </p>
              <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
                Radhika was the first answer. An AI agent that qualifies leads
                on WhatsApp in Hinglish, within 60 seconds, at any hour. Then
                came Aadhya — the same idea applied to D2C ops. The name
                TatvaHQ comes from तत्व — element. We build the elements that
                keep a business running on WhatsApp.
              </p>
              <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
                We are early. We have a few live pilots. We are not going to
                pretend otherwise. But the results from those pilots are why I
                am building this full time.
              </p>
            </div>
          </div>

        </div>
      </SectionWrapper>

      {/* ── Section 3: Company details ────────────────────────────────────── */}
      <SectionWrapper variant="default">
        <h2 className="text-[20px] lg:text-[24px] font-medium leading-[1.3] text-text-primary mb-8">
          The details
        </h2>
        <dl className="max-w-2xl">
          {(
            [
              ["Company name",       "TatvaHQ (Tatva Business Solutions)"],
              ["Founded",            "2025"],
              ["Registration",       "MSME registered — Udyam Registration UDYAM-RJ-17-0619194"],
              ["Registered address", "Jaipur, Rajasthan, India — 302001"],
              ["Business type",      "AI product company — B2B SaaS"],
              ["Products",           "Radhika (AI real estate sales agent), Aadhya (AI D2C operations agent)"],
              ["Current stage",      "Pilot phase — live deployments in Jaipur and Pune"],
              ["Contact email",      "sales@tatvahq.com"],
              // TODO: Replace with actual WhatsApp number before launch
              ["WhatsApp",           "+91 9116430391"],
            ] as [string, string][]
          ).map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row sm:justify-between border-b border-border-default py-4 gap-1 sm:gap-8"
            >
              <dt className="text-[14px] font-medium text-text-primary shrink-0">{label}</dt>
              <dd className="text-[14px] font-normal text-text-secondary sm:text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[14px] text-text-tertiary max-w-2xl">
          TatvaHQ is a registered MSME under the Government of India&apos;s Udyam
          Registration scheme. We are also verified as a Meta WhatsApp Business
          API partner.
        </p>
      </SectionWrapper>

      {/* ── Section 4: What we are building toward ───────────────────────── */}
      <SectionWrapper variant="subtle">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-[20px] lg:text-[24px] font-medium leading-[1.3] text-text-primary mb-8">
            What we are building toward
          </h2>
          <div className="space-y-5">
            <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
              The immediate focus is on two verticals — real estate lead
              qualification and D2C WhatsApp operations. Both are large,
              underserved markets where the current solution is a human doing
              repetitive WhatsApp work manually.
            </p>
            <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
              Over the next year, we will expand Radhika and Aadhya&apos;s
              capabilities based on what our pilot clients actually need — not
              based on what looks good in a product roadmap. We will add
              verticals only when we have a client in that vertical ready to
              pilot.
            </p>
            <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
              The long-term thesis is simple: every Indian business that runs on
              WhatsApp needs at least one AI employee. We are building the
              infrastructure for that.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Section 5: Final CTA ──────────────────────────────────────────── */}
      <FinalCTABlock
        headline="If you are building something on WhatsApp and want to talk — we are in Jaipur but the call works fine too."
        subhead="We take every call ourselves. No sales team. No SDR. Pratham takes the call."
        primaryCta={{
          label: "Book a 20-minute call →",
          href: "/demo",
        }}
        whatsappCta={{
          label: "Or WhatsApp Pratham directly",
          href: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "#",
        }}
        trustPills={["MSME registered", "Based in Jaipur", "Founder takes the call"]}
      />
    </>
  );
}
