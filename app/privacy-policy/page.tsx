import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export const metadata: Metadata = {
  title: "Privacy Policy — TatvaHQ",
  description:
    "TatvaHQ privacy policy covering data collection, WhatsApp message handling, and user rights under Indian data protection law.",
};

// ─── Shared prose classes ─────────────────────────────────────────────────────

const h2 = "text-[20px] font-medium leading-[1.3] text-text-primary mt-10 mb-4";
const h3 = "text-[16px] font-medium leading-[1.3] text-text-primary mt-6 mb-3";
const p  = "text-[16px] font-normal leading-[1.75] text-text-secondary mb-4";
const li = "text-[16px] font-normal leading-[1.75] text-text-secondary";

// ─── PrivacyPolicyPage ────────────────────────────────────────────────────────

export default function PrivacyPolicyPage() {
  return (
    <SectionWrapper variant="default">
      <div className="max-w-3xl mx-auto">

        {/* Title */}
        <h1 className="text-[32px] font-medium leading-[1.2] text-text-primary mb-2">
          Privacy Policy
        </h1>
        <p className="text-[14px] text-text-secondary mb-12">
          Last updated: April 2026
        </p>

        <p className={p}>
          TatvaHQ (Tatva Business Solutions) operates AI agent products
          including Radhika and Aadhya, which interact with end users via
          WhatsApp and other communication channels. This privacy policy
          explains what data we collect, how we use it, and what rights you
          have.
        </p>

        {/* ── 1. Who we are ─────────────────────────────────────────────── */}
        <h2 className={h2}>1. Who we are</h2>
        <p className={p}>
          TatvaHQ is a business registered in Jaipur, Rajasthan, India under
          the MSME/Udyam scheme. We provide AI-powered business automation
          tools to Indian businesses.
        </p>
        <p className={p}>
          Contact: sales@tatvahq.com
          <br />
          Address: Jaipur, Rajasthan, India — 302001
        </p>

        {/* ── 2. What data we collect ───────────────────────────────────── */}
        <h2 className={h2}>2. What data we collect</h2>

        <h3 className={h3}>Through WhatsApp interactions</h3>
        <p className={p}>
          When our AI agents (Radhika and Aadhya) interact with individuals
          via WhatsApp, we may collect and process:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>WhatsApp phone number</li>
          <li className={li}>Name (if provided during the conversation)</li>
          <li className={li}>Message content exchanged with the agent</li>
          <li className={li}>Timestamps of messages</li>
          <li className={li}>
            User responses to qualification questions (e.g. budget range,
            property preferences, order details)
          </li>
          <li className={li}>
            Opt-in or opt-out status for ongoing WhatsApp communications
          </li>
        </ul>

        <h3 className={h3}>Through our website</h3>
        <p className={p}>When you visit tatvahq.com, we may collect:</p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>Browser type and device information</li>
          <li className={li}>Pages visited and time spent</li>
          <li className={li}>IP address (anonymised)</li>
          <li className={li}>
            Contact form submissions (name, email, phone, message)
          </li>
        </ul>

        <h3 className={h3}>Through direct contact</h3>
        <p className={p}>
          If you book a call, email us, or contact us via WhatsApp directly,
          we collect the information you provide in that interaction.
        </p>

        {/* ── 3. How we use your data ───────────────────────────────────── */}
        <h2 className={h2}>3. How we use your data</h2>
        <p className={p}>
          We use the data collected through WhatsApp interactions to:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            Qualify leads on behalf of our business clients (for Radhika users)
          </li>
          <li className={li}>
            Send order and operations updates on behalf of our business clients
            (for Aadhya users)
          </li>
          <li className={li}>
            Improve agent conversation quality and response accuracy
          </li>
          <li className={li}>
            Maintain records for billing and dispute resolution with our
            business clients
          </li>
        </ul>
        <p className={p}>We use website data to:</p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>Understand how visitors use our website</li>
          <li className={li}>Improve our product and content</li>
          <li className={li}>Respond to enquiries and demo requests</li>
        </ul>
        <p className={p}>
          We do not sell your personal data to any third party. We do not use
          your data for advertising purposes.
        </p>

        {/* ── 4. WhatsApp data handling ─────────────────────────────────── */}
        <h2 className={h2}>4. WhatsApp data handling — specific disclosures</h2>
        <p className={p}>
          This section is specific to data processed through Meta&apos;s WhatsApp
          Business API, which powers our Radhika and Aadhya agents.
        </p>

        <h3 className={h3}>How WhatsApp messages are processed</h3>
        <p className={p}>
          Messages sent to our AI agents are processed through the Meta
          WhatsApp Business API. Message content is transmitted to our servers
          for AI processing and is used to generate agent responses.
        </p>

        <h3 className={h3}>Data storage</h3>
        <p className={p}>
          WhatsApp conversation data is stored on secured servers. Conversation
          logs are retained for a maximum of 12 months from the date of the
          last interaction, after which they are permanently deleted.
        </p>

        <h3 className={h3}>Who has access to WhatsApp conversation data</h3>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            TatvaHQ&apos;s technical team (for quality assurance and issue
            resolution)
          </li>
          <li className={li}>
            The business client whose agent you interacted with (they receive
            lead summaries and qualification data)
          </li>
          <li className={li}>
            Meta Platforms, as the operator of the WhatsApp Business API
            infrastructure
          </li>
        </ul>

        <h3 className={h3}>Opting out of WhatsApp communications</h3>
        <p className={p}>
          If you have received a WhatsApp message from one of our agents and
          do not wish to receive further messages, you may:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>Reply &quot;STOP&quot; to any message from the agent</li>
          <li className={li}>
            Reply &quot;Nahi chahiye&quot; or &quot;Rok do&quot; — our Hinglish agents recognise
            these as opt-out requests
          </li>
          <li className={li}>
            Contact us at sales@tatvahq.com to
            request removal from all communications
          </li>
        </ul>
        <p className={p}>
          We will process opt-out requests within 24 hours. After opt-out,
          your number will not be contacted again by that agent.
        </p>

        <h3 className={h3}>Initial contact consent</h3>
        <p className={p}>
          Our AI agents only initiate contact with individuals whose phone
          numbers have been provided by a business client as part of a
          legitimate lead or customer relationship. We do not contact
          individuals without prior business context.
        </p>

        {/* ── 5. Data sharing ───────────────────────────────────────────── */}
        <h2 className={h2}>5. Data sharing</h2>
        <p className={p}>
          We share data with the following categories of third parties:
        </p>
        <p className={p}>
          <strong className="font-medium text-text-primary">Meta Platforms</strong>{" "}
          — WhatsApp Business API infrastructure provider. Meta&apos;s own privacy
          policy governs their handling of message metadata.
        </p>
        <p className={p}>
          <strong className="font-medium text-text-primary">Cloud infrastructure providers</strong>{" "}
          — Our servers are hosted on cloud platforms. Data is stored in
          encrypted form.
        </p>
        <p className={p}>
          <strong className="font-medium text-text-primary">Our business clients</strong>{" "}
          — The business that deployed the agent you interacted with receives
          lead qualification data or operations summaries. They do not receive
          raw conversation transcripts unless specifically required for dispute
          resolution.
        </p>
        <p className={p}>
          We do not share data with any other third party without explicit
          consent.
        </p>

        {/* ── 6. Data security ──────────────────────────────────────────── */}
        <h2 className={h2}>6. Data security</h2>
        <p className={p}>
          We implement appropriate technical and organisational measures to
          protect personal data against unauthorised access, loss, or
          disclosure. This includes:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>Encrypted data transmission (HTTPS/TLS)</li>
          <li className={li}>Encrypted data storage</li>
          <li className={li}>
            Access controls limiting who can view conversation data
          </li>
          <li className={li}>Regular security reviews</li>
        </ul>

        {/* ── 7. Your rights ────────────────────────────────────────────── */}
        <h2 className={h2}>7. Your rights</h2>
        <p className={p}>
          Under applicable Indian data protection law and general privacy
          principles, you have the right to:
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>Know what data we hold about you</li>
          <li className={li}>Request correction of inaccurate data</li>
          <li className={li}>Request deletion of your data</li>
          <li className={li}>
            Opt out of WhatsApp communications at any time (see Section 4)
          </li>
          <li className={li}>
            Lodge a complaint if you believe your data has been mishandled
          </li>
        </ul>
        <p className={p}>
          To exercise any of these rights, contact us at sales@tatvahq.com
          [REPLACE WITH ACTUAL EMAIL]. We will respond to data requests within
          30 days.
        </p>

        {/* ── 8. Retention ──────────────────────────────────────────────── */}
        <h2 className={h2}>8. Retention</h2>
        <p className={p}>
          We retain personal data for as long as necessary to provide our
          services and comply with legal obligations.
        </p>
        <ul className="list-disc ml-6 mb-4 space-y-1">
          <li className={li}>
            WhatsApp conversation data: 12 months from last interaction, then
            permanently deleted.
          </li>
          <li className={li}>
            Contact form and email data: 24 months, then deleted unless an
            ongoing business relationship exists.
          </li>
          <li className={li}>Website analytics data: 13 months.</li>
        </ul>

        {/* ── 9. Children's privacy ─────────────────────────────────────── */}
        <h2 className={h2}>9. Children&apos;s privacy</h2>
        <p className={p}>
          Our services are intended for business use and are not directed at
          individuals under the age of 18. We do not knowingly collect data
          from minors.
        </p>

        {/* ── 10. Changes to this policy ────────────────────────────────── */}
        <h2 className={h2}>10. Changes to this policy</h2>
        <p className={p}>
          We may update this privacy policy periodically. When we do, we will
          update the &quot;last updated&quot; date at the top of this page. Continued
          use of our services after changes constitutes acceptance of the
          updated policy.
        </p>

        {/* ── 11. Contact us ────────────────────────────────────────────── */}
        <h2 className={h2}>11. Contact us</h2>
        <p className={p}>For privacy-related questions or requests:</p>
        <p className={p}>
          Email: sales@tatvahq.com
          <br />
          WhatsApp: +91 9116430391
          <br />
          Address: Jaipur, Rajasthan, India
        </p>

      </div>
    </SectionWrapper>
  );
}
