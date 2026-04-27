import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export const metadata: Metadata = {
  title: "Terms of Service — TatvaHQ",
  description:
    "Terms of service for TatvaHQ's AI agent products including Radhika and Aadhya. Covers WhatsApp communication terms, opt-in, and opt-out procedures.",
};

// ─── Shared prose classes ─────────────────────────────────────────────────────

const h2 = "text-[20px] font-medium leading-[1.3] text-text-primary mt-10 mb-4";
const h3 = "text-[16px] font-medium leading-[1.3] text-text-primary mt-6 mb-3";
const p  = "text-[16px] font-normal leading-[1.75] text-text-secondary mb-4";
const li = "text-[16px] font-normal leading-[1.75] text-text-secondary";

// ─── TermsOfServicePage ───────────────────────────────────────────────────────

export default function TermsOfServicePage() {
  return (
    <SectionWrapper variant="default">
      <div className="max-w-3xl mx-auto">

        {/* Title */}
        <h1 className="text-[32px] font-medium leading-[1.2] text-text-primary mb-2">
          Terms of Service
        </h1>
        <p className="text-[14px] text-text-secondary mb-12">
          Last updated: April 2026
        </p>

        <p className={p}>
          These terms govern your use of TatvaHQ&apos;s services, including the
          Radhika and Aadhya AI agents and the TatvaHQ website. By engaging
          with our services — including responding to a WhatsApp message from
          one of our agents — you agree to these terms.
        </p>

        {/* ── 1. About TatvaHQ ──────────────────────────────────────────── */}
        <h2 className={h2}>1. About TatvaHQ</h2>
        <p className={p}>
          TatvaHQ (Tatva Business Solutions) is an AI product company
          registered in Jaipur, Rajasthan, India. We build AI agents that
          communicate with end users via WhatsApp on behalf of our business
          clients.
        </p>
        <p className={p}>Our current products:</p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Radhika — AI lead qualification agent for real estate businesses
          </li>
          <li className={li}>
            Aadhya — AI operations agent for D2C brands
          </li>
        </ul>

        {/* ── 2. Who these terms apply to ───────────────────────────────── */}
        <h2 className={h2}>2. Who these terms apply to</h2>
        <p className={p}>These terms apply to:</p>
        <p className={p}>
          <strong className="font-medium text-text-primary">Business clients</strong>{" "}
          — Companies and individuals who engage TatvaHQ to deploy Radhika or
          Aadhya for their business.
        </p>
        <p className={p}>
          <strong className="font-medium text-text-primary">End users</strong>{" "}
          — Individuals who receive or send WhatsApp messages to our agents as
          part of a business client&apos;s operations (e.g. property enquirers, D2C
          customers).
        </p>
        <p className={p}>
          Different sections of these terms are relevant to each group. Where
          a section specifies &quot;business clients&quot; or &quot;end users&quot;, it applies to
          that group only.
        </p>

        {/* ── 3. WhatsApp opt-in and opt-out ────────────────────────────── */}
        <h2 className={h2}>3. WhatsApp communication — opt-in and opt-out</h2>

        <h3 className={h3}>How you receive messages from our agents</h3>
        <p className={p}>
          Our agents only contact individuals whose phone numbers have been
          provided by a TatvaHQ business client as part of a legitimate
          business relationship — for example, a lead who submitted an enquiry
          on a property portal, or a customer who placed an order on a D2C
          platform.
        </p>
        <p className={p}>
          By submitting your phone number to a TatvaHQ business client (e.g.
          via a property enquiry form, a purchase, or a contact form), you
          consent to being contacted by that business on WhatsApp, including
          via automated AI agents.
        </p>

        <h3 className={h3}>Opting out</h3>
        <p className={p}>
          You may opt out of WhatsApp communications from our agents at any
          time by:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Replying <strong className="font-medium text-text-primary">STOP</strong> to
            any message from the agent
          </li>
          <li className={li}>
            Replying{" "}
            <strong className="font-medium text-text-primary">Nahi chahiye</strong> or{" "}
            <strong className="font-medium text-text-primary">Rok do</strong> — our
            agents recognise these as valid opt-out requests in Hinglish
          </li>
          <li className={li}>
            Emailing sales@tatvahq.com
          </li>
        </ul>
        <p className={p}>
          Opt-out requests are processed within 24 hours. After opting out,
          you will not receive further messages from that agent.
        </p>
        <p className={p}>
          Opting out does not affect any existing business relationship you
          have with the business client whose agent contacted you.
        </p>

        <h3 className={h3}>Message frequency</h3>
        <p className={p}>
          Message frequency varies based on the context of each engagement.
          For lead qualification (Radhika), you will typically receive 1–3
          messages per enquiry. For operations updates (Aadhya), frequency
          depends on your order or transaction activity with the business
          client.
        </p>
        <p className={p}>
          Standard WhatsApp data rates from your mobile carrier may apply.
        </p>

        {/* ── 4. Business client terms ──────────────────────────────────── */}
        <h2 className={h2}>4. Business client terms</h2>
        <p className={p}>
          If you are engaging TatvaHQ as a business client to deploy Radhika
          or Aadhya:
        </p>

        <h3 className={h3}>Your responsibilities</h3>
        <p className={p}>You are responsible for:</p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Ensuring that end users whose numbers you provide have a legitimate
            prior relationship with your business
          </li>
          <li className={li}>
            Not providing numbers of individuals who have previously opted out
            of WhatsApp communications from your business
          </li>
          <li className={li}>
            Complying with all applicable Indian laws and Meta&apos;s WhatsApp
            Business Policy in your use of the agents
          </li>
        </ul>

        <h3 className={h3}>Pricing and payment</h3>
        <p className={p}>
          TatvaHQ&apos;s agents are outcome-priced. Specific pricing terms are
          agreed in your individual Scope of Work (SOW) document. In the
          absence of a signed SOW, no payment obligation exists.
        </p>

        <h3 className={h3}>Pilot terms</h3>
        <p className={p}>
          New deployments begin with a pilot period as defined in your SOW.
          During the pilot, you may terminate the engagement with 7 days
          written notice. After the pilot, standard termination notice periods
          apply as specified in your SOW.
        </p>

        {/* ── 5. Acceptable use ─────────────────────────────────────────── */}
        <h2 className={h2}>5. Acceptable use</h2>
        <p className={p}>
          You agree not to use TatvaHQ&apos;s services to:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Send unsolicited commercial messages to individuals who have not
            consented to receiving them
          </li>
          <li className={li}>Harass, threaten, or deceive end users</li>
          <li className={li}>
            Violate any applicable Indian law or regulation
          </li>
          <li className={li}>
            Violate Meta&apos;s WhatsApp Business Policy or Terms of Service
          </li>
          <li className={li}>
            Collect data from end users for purposes not disclosed in
            TatvaHQ&apos;s Privacy Policy
          </li>
        </ul>
        <p className={p}>
          TatvaHQ reserves the right to suspend or terminate service
          immediately if these terms are violated.
        </p>

        {/* ── 6. Intellectual property ──────────────────────────────────── */}
        <h2 className={h2}>6. Intellectual property</h2>
        <p className={p}>
          The Radhika and Aadhya agent names, conversation designs, and
          TatvaHQ brand assets are owned by Tatva Business Solutions. You may
          not reproduce or use them without written permission.
        </p>

        {/* ── 7. Limitation of liability ────────────────────────────────── */}
        <h2 className={h2}>7. Limitation of liability</h2>
        <p className={p}>
          TatvaHQ&apos;s agents are AI-powered and may occasionally produce
          inaccurate or incomplete responses. We are not liable for:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Business decisions made based on agent-generated lead summaries or
            qualification data
          </li>
          <li className={li}>
            Loss of business arising from agent downtime or errors
          </li>
          <li className={li}>
            Third-party service failures (including Meta&apos;s WhatsApp platform)
          </li>
        </ul>
        <p className={p}>
          Our total liability to any business client is limited to the amount
          paid to TatvaHQ in the 3 months preceding the claim.
        </p>

        {/* ── 8. Modifications ──────────────────────────────────────────── */}
        <h2 className={h2}>8. Modifications to these terms</h2>
        <p className={p}>
          We may update these terms periodically. Business clients will be
          notified of material changes via email. Continued use of our services
          after changes constitutes acceptance.
        </p>

        {/* ── 9. Governing law ──────────────────────────────────────────── */}
        <h2 className={h2}>9. Governing law</h2>
        <p className={p}>
          These terms are governed by the laws of India. Any disputes will be
          subject to the jurisdiction of courts in Jaipur, Rajasthan.
        </p>

        {/* ── 10. Contact ───────────────────────────────────────────────── */}
        <h2 className={h2}>10. Contact</h2>
        <p className={p}>
          TatvaHQ (Tatva Business Solutions)
          <br />
          Jaipur, Rajasthan, India
          <br />
          Email: sales@tatvahq.com
          <br />
          WhatsApp: +91 9116430391
        </p>

      </div>
    </SectionWrapper>
  );
}
