import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Hero } from "@/components/sections/Hero";
import { ProblemStatement } from "@/components/sections/ProblemStatement";
import { AgentsSection } from "@/components/sections/AgentsSection";
import { TatvaStory } from "@/components/sections/TatvaStory";
import { HowTheyWork } from "@/components/sections/HowTheyWork";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { WhyAIEmployees } from "@/components/sections/WhyAIEmployees";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTABlock } from "@/components/sections/FinalCTABlock";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919116430391";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Pratham%2C%20I%20saw%20TatvaHQ%27s%20website%20and%20want%20to%20know%20more%20about%20Radhika%20or%20Aadhya%20for%20my%20business`;

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero — default (manages own SectionWrapper) ── */}
      <Hero
        eyebrow="A suite of AI agents"
        headline={
          <>
            Hire{" "}
            <span className="text-agentCard-accent-radhika">राधिका</span>. Hire{" "}
            <span className="text-agentCard-accent-aadhya">आध्या</span>. Run the whole business.
          </>
        }
        subhead="TatvaHQ builds specialist AI teammates that qualify your real estate leads, run your D2C ops, and keep every customer conversation moving — 24/7, across every channel — so your team can focus on work that actually needs a human."
        primaryCta={{ label: "Meet the team →", href: "/#agents" }}
        secondaryCta={{ label: "Book a demo", href: "/demo" }}
        trustLine="No setup fee · No monthly commitment · Live in 7 days"
      />

      {/* ── 2. ProblemStatement — default ── */}
      <SectionWrapper variant="default">
        <ProblemStatement
          headline="Two verticals. One problem. Work that needs to happen instantly, at any hour."
          statements={[
            "Your real estate leads enquire on 99acres at 11pm on a Sunday. Your telecaller team isn't available. By Monday, that buyer has visited two competitors.",
            "Your D2C customers message asking where their order is. Your ops team is handling something else. The customer files a chargeback.",
            "Both problems have the same shape: customer conversations that need to happen instantly, consistently, and without your team doing it manually. राधिका and आध्या exist for exactly this.",
          ]}
        />
      </SectionWrapper>

      {/* ── 3. AgentsSection — subtle ── */}
      <SectionWrapper variant="subtle" id="agents">
        <AgentsSection
          headline="Meet your new team members"
          radhika={{
            agent: "radhika",
            name: "राधिका",
            role: "AI real estate sales executive",
            description:
              "राधिका qualifies your leads on WhatsApp and call, in Hinglish, within 60 seconds of every enquiry. Your sales team wakes up to a list of serious buyers — not a backlog of unanswered messages.",
            proofPoint: "Responds in 60 seconds, any time of day — including Sunday at 11pm.",
            href: "/radhika",
          }}
          aadhya={{
            agent: "aadhya",
            name: "आध्या",
            role: "AI operations executive",
            description:
              "आध्या handles the WhatsApp ops your team does manually every day — payment reminders, order confirmations, delivery notifications, pricing broadcasts. She sends them all, automatically.",
            proofPoint:
              "At 1,000 orders a month, आध्या saves 15+ hours of manual WhatsApp work every week.",
            href: "/aadhya",
          }}
        />
      </SectionWrapper>

      {/* ── 4. TatvaStory — subtle (manages own SectionWrapper) ── */}
      <TatvaStory />

      {/* ── 5. HowTheyWork — default ── */}
      <SectionWrapper variant="default">
        <HowTheyWork
          headline="Your AI employees. Ready from day one."
          subhead="Both agents go live in 7 days. No configuration. No developer required."
          radhikaSteps={[
            {
              number: "01",
              title: "Lead arrives",
              description: "MagicBricks, 99acres, WhatsApp — any channel, any time.",
            },
            {
              number: "02",
              title: "राधिका responds",
              description: "WhatsApp in 60 seconds. Voice nudge if no reply in 2–3 hours.",
            },
            {
              number: "03",
              title: "You get a summary",
              description: "Qualified buyers, their budget, and availability. Every morning.",
            },
          ]}
          aadhyaSteps={[
            {
              number: "01",
              title: "Order or payment event",
              description: "New order, pending payment, COD confirmation, delivery update.",
            },
            {
              number: "02",
              title: "आध्या sends on WhatsApp",
              description:
                "The right message, to the right customer, at the right moment. Automatically.",
            },
            {
              number: "03",
              title: "Ops runs itself",
              description:
                "No manual follow-ups. No missed confirmations. 1,000 orders handled like 10.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── 5. MetricsSection — subtle ── */}
      <SectionWrapper variant="subtle">
        <MetricsSection
          headline="The case for AI employees, by the numbers"
          metrics={[
            {
              metric: "21×",
              label: "More likely to convert",
              context:
                "Leads contacted within 5 minutes vs after 30 minutes. (InsideSales.com)",
            },
            {
              metric: "40%+",
              label: "Of leads arrive overnight or weekends",
              context:
                "When most teams are offline. Both agents handle them the moment they arrive.",
            },
            {
              metric: "7 days",
              label: "Time to go live",
              context:
                "From onboarding call to your first live conversation handled by राधिका or आध्या.",
            },
            {
              metric: "₹0",
              label: "Setup cost for either agent",
              context:
                "No configuration fee. No monthly minimum during the pilot. Pay only for results.",
            },
          ]}
          note="21× stat from InsideSales.com Lead Response Management Study. Other figures from TatvaHQ pilot data."
        />
      </SectionWrapper>

      {/* ── 6. WhyAIEmployees — default ── */}
      <SectionWrapper variant="default">
        <WhyAIEmployees
          headline="Why Indian businesses are replacing manual WhatsApp work with AI employees"
          blocks={[
            {
              headline: "Hire once. Works forever.",
              body: "A telecaller or ops executive needs training, management, and a replacement when they leave. राधिका and आध्या do not take leaves, do not forget follow-ups, and do not quit after three months.",
              proofPoint:
                "The average Indian SMB replaces 2–3 telecallers or ops staff per year. Each replacement costs 4–6 weeks of productivity.",
            },
            {
              headline: "Pay for results, not attendance.",
              body: "Every other tool charges a monthly fee whether or not it delivers value. TatvaHQ is outcome-priced — राधिका charges per qualified lead, आध्या charges per message sent. A slow month costs less.",
              proofPoint:
                "Most clients pay 60–70% less than their previous telecaller or ops cost in the first month of using TatvaHQ agents. [VERIFY]",
            },
            {
              headline: "WhatsApp-native from day one.",
              body: "Your customers and leads are on WhatsApp. Every enterprise AI tool was built for email or web chat and adapted for WhatsApp as an afterthought. राधिका and आध्या were built for WhatsApp first — the conversations feel natural because they were designed for the channel, not ported to it.",
              proofPoint:
                "WhatsApp has a 98% open rate vs 20% for email. Both agents operate exclusively on the channel your customers already use.",
            },
            {
              headline: "Hinglish-native. Not translated.",
              body: "Your real estate buyers and D2C customers in Jaipur, Indore, Lucknow, and Pune speak Hinglish — not formal Hindi, not English. Both agents switch naturally mid-message. That is not a language setting. It is how they were built.",
              proofPoint:
                "When outreach opens in Hinglish instead of 'Dear Sir/Ma'am', response rates are meaningfully higher across both verticals.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── 7. TestimonialSection — subtle ── */}
      <SectionWrapper variant="subtle">
        <TestimonialSection
          headline="From the businesses running on TatvaHQ agents"
          testimonials={[
            {
              quote:
                "Pehle weekend pe leads aate the aur Monday ko pata chalta tha ki already kisi aur ko site visit de di. Ab राधिका handle karti hai — subah uthke dekho toh list ready hoti hai.",
              translation:
                "Earlier, leads would come on weekends and by Monday we'd find out they'd already visited someone else. Now राधिका handles it — you wake up and the list is ready.",
              name: "Real estate developer",
              role: "Jaipur — name withheld",
              initials: "RD",
              isPlaceholder: true,
            },
            {
              quote:
                "Pehle har order pe manually WhatsApp karna padta tha — dispatch, delivery, return sab. आध्या ne ye sab automate kar diya. Ab 500 orders bhi 50 jaisa feel hota hai.",
              translation:
                "Earlier we had to manually WhatsApp every order update — dispatch, delivery, returns. आध्या automated all of it. Now 500 orders feel like 50.",
              name: "D2C brand founder",
              role: "Mumbai — name withheld",
              initials: "DB",
              isPlaceholder: true,
            },
          ]}
          note="Placeholder testimonials based on real pilot feedback. Named attribution will be added once confirmed by clients."
        />
      </SectionWrapper>

      {/* ── 8. FAQSection — default ── */}
      <SectionWrapper variant="default">
        <FAQSection
          headline="Frequently asked"
          maxWidth="max-w-2xl"
          items={[
            {
              question: "Do I need both agents or can I start with just one?",
              answer:
                "Most clients start with one. Real estate developers typically start with राधिका. D2C brands start with आध्या. If your business has both a sales and an ops WhatsApp problem, we can run both simultaneously — they operate independently.",
            },
            {
              question: "How quickly can an agent go live?",
              answer:
                "Seven days from your onboarding call. We spend the first two days understanding your qualification criteria or ops workflows, then configure and test. By day seven, the agent is handling live conversations.",
            },
            {
              question: "What does outcome-based pricing actually mean?",
              answer:
                "राधिका charges per qualified lead delivered — a lead that matches your budget, timeline, and configuration criteria. आध्या charges per message sent. There is no monthly platform fee and no setup cost. If a slow month means fewer leads or messages, you pay less.",
            },
            {
              question: "Is TatvaHQ built specifically for Indian businesses?",
              answer:
                "Yes. Both agents are Hinglish-native, WhatsApp-first, and built around Indian business contexts — MagicBricks and 99acres for real estate, COD flows and Delhivery for D2C. This is not a global product localised for India. It was built here.",
            },
            {
              question: "What if I want to stop?",
              answer:
                "No lock-in. No cancellation fee. The pilot model exists precisely so you can verify the results before making any long-term commitment. If it does not work for your business, you stop — and you have only paid for results already delivered.",
            },
          ]}
        />
      </SectionWrapper>

      {/* ── 9. FinalCTABlock — accent (manages own SectionWrapper) ── */}
      <FinalCTABlock
        headline="Twenty minutes. We'll show you which agent fits your business — and what it will cost."
        subhead="Tell us whether you are trying to solve a sales problem or an ops problem. We will walk you through the right agent, the pilot structure, and an honest number before the call ends."
        primaryCta={{ label: "Book the free 20-minute call →", href: "/demo" }}
        whatsappCta={{
          label: "Or WhatsApp Pratham directly",
          href: WHATSAPP_HREF,
        }}
        trustPills={["No pitch", "No monthly commitment to start", "No developer required"]}
      />
    </>
  );
}
