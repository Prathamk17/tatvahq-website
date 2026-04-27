import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { RadhikaHero } from "@/components/sections/RadhikaHero";
import { ProblemComparison } from "@/components/sections/ProblemComparison";
import { HowItWorksSteps } from "@/components/sections/HowItWorksSteps";
import { QualificationCriteria } from "@/components/sections/QualificationCriteria";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConversationDisplay } from "@/components/sections/ConversationDisplay";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTABlock } from "@/components/sections/FinalCTABlock";

// ─── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Radhika — AI Real Estate Sales Executive | TatvaHQ",
  description:
    "Radhika qualifies your real estate leads on WhatsApp in Hinglish within 60 seconds. No setup fee. Pay per qualified lead. Live in 7 days.",
  openGraph: {
    title: "Meet Radhika — Your AI Real Estate Sales Executive",
    description:
      "Qualifies leads in 60 seconds. Speaks Hinglish. Works every Sunday at 11pm. Pay only when she delivers.",
  },
};

// ─── WhatsApp URL ────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "91XXXXXXXXXX";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Pratham%2C%20I%20want%20to%20know%20more%20about%20Radhika%20for%20my%20project`;

// ─── RadhikaPage ─────────────────────────────────────────────────────────────

export default function RadhikaPage() {
  return (
    <>
      {/* ── 1. Hero — default (manages own SectionWrapper) ── */}
      <RadhikaHero />

      {/* ── 2. The Problem — subtle ── */}
      <SectionWrapper variant="subtle">
        <ProblemComparison />
      </SectionWrapper>

      {/* ── 3. How Radhika Works — default ── */}
      <SectionWrapper variant="default" id="how-it-works">
        <HowItWorksSteps />
      </SectionWrapper>

      {/* ── 4. Qualification Criteria — subtle ── */}
      <SectionWrapper variant="subtle">
        <QualificationCriteria />
      </SectionWrapper>

      {/* ── 5. Metrics — default ── */}
      <SectionWrapper variant="default">
        <MetricsSection
          headline="The numbers behind राधिका"
          metrics={[
            {
              metric: "60 sec",
              label: "Average response time",
              context:
                "Industry average is 4\u20136 hours. Most competitors have called by then.",
            },
            {
              metric: "21\u00D7",
              label: "More likely to convert",
              context:
                "Leads contacted in 5 min vs 30 min. InsideSales.com research.",
            },
            {
              metric: "90 sec",
              label: "Average converting call length",
              context:
                "From 76+ real Indian real estate recordings. राधिका\u2019s voice nudge is built around this window.",
            },
            {
              metric: "7 days",
              label: "Time to go live",
              context:
                "From onboarding call to your first live lead handled.",
            },
          ]}
          note="Numbers from our own analysis of real Indian real estate sales calls and the InsideSales.com Lead Response Management Study."
        />
      </SectionWrapper>

      {/* ── 6. Comparison Table — subtle ── */}
      <SectionWrapper variant="subtle">
        <ComparisonTable
          sectionHeadline="राधिका vs telecaller vs enterprise AI"
          inlineCta={{
            copy: "If the table makes sense for your project, let\u2019s get you a number.",
            label: "Get my numbers \u2192",
            href: "/demo",
          }}
          fadeBg="to-section-subtle-bg"
        />
      </SectionWrapper>

      {/* ── 7. Conversation Display — default ── */}
      <SectionWrapper variant="default">
        <ConversationDisplay />
      </SectionWrapper>

      {/* ── 8. FAQ — subtle ── */}
      <SectionWrapper variant="subtle">
        <FAQSection
          headline="Questions about राधिका"
          items={[
            {
              question:
                "What if राधिका says something wrong to a lead?",
              answer:
                "Every conversation is logged. Before going live, you review and approve राधिका\u2019s qualification script for your project. If she says something incorrect in the pilot, we fix it immediately \u2014 and that lead does not count as a qualified lead for billing.",
            },
            {
              question:
                "Can I set my own qualification criteria?",
              answer:
                "Yes \u2014 and this is mandatory, not optional. Before राधिका goes live, we document your exact criteria: budget range, configuration (1BHK/2BHK/3BHK), buying intent, and timeline. She qualifies against your criteria, not a generic template.",
            },
            {
              question:
                "Does she work with MagicBricks and 99acres leads?",
              answer:
                "Yes. राधिका works with leads from any source \u2014 MagicBricks, 99acres, your own website, WhatsApp direct enquiries, or ad leads from Meta and Google. The lead just needs to have a WhatsApp number.",
            },
            {
              question: "What is the voice nudge call?",
              answer:
                "If a lead does not reply to राधिका\u2019s WhatsApp message within 2\u20133 hours, she makes one 35-second call \u2014 a natural check-in in Hinglish, not a script. \u2018Hi, WhatsApp pe message kiya tha, kya abhi 2 minute baat kar sakte hain?\u2019 One attempt only. If no answer, a follow-up WhatsApp message is sent.",
            },
            {
              question:
                "Can I run Radhika alongside my existing telecaller team?",
              answer:
                "Most clients start this way. राधिका handles overnight and weekend leads \u2014 the ones your team structurally cannot handle. Your team handles daytime calls and site visits. After the first month, you have data to decide how to split the work going forward.",
            },
            {
              question:
                "What does the morning summary look like?",
              answer:
                "A WhatsApp message to you or your sales manager every morning with the qualified leads from the previous day: name, number, budget range, configuration preference, buying intent, and availability. Clean, readable, no dashboard required.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── 9. Final CTA — accent (manages own SectionWrapper) ── */}
      <FinalCTABlock
        headline="Deploy राधिका for your project. Seven days to go live."
        subhead="We\u2019ll spend the first two days understanding your project and qualification criteria. By day seven, राधिका is handling live leads. You pay only when she delivers."
        primaryCta={{
          label: "Book the free onboarding call \u2192",
          href: "/demo",
        }}
        whatsappCta={{
          label: "Or WhatsApp Pratham directly",
          href: WHATSAPP_HREF,
        }}
        trustPills={[
          "No setup fee",
          "Pay per qualified lead",
          "Live in 7 days",
        ]}
      />
    </>
  );
}
