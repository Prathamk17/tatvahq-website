import { ValuePropBlock, ValuePropBlockProps } from "@/components/ui/ValuePropBlock";

// ─── Props ───────────────────────────────────────────────────────────────────

interface WhyAIEmployeesProps {
  headline: string;
  blocks: ValuePropBlockProps[];
}

// ─── WhyAIEmployees ───────────────────────────────────────────────────────────

export function WhyAIEmployees({
  headline = "Why Indian businesses are replacing manual WhatsApp work with AI employees",
  blocks = [
    {
      headline: "Hire once. Works forever.",
      body: "A telecaller or ops executive needs training, management, and a replacement when they leave. Radhika and Aadhya do not take leaves, do not forget follow-ups, and do not quit after three months.",
      proofPoint:
        "The average Indian SMB replaces 2–3 telecallers or ops staff per year. Each replacement costs 4–6 weeks of productivity.",
    },
    {
      headline: "Pay for results, not attendance.",
      body: "Every other tool charges a monthly fee whether or not it delivers value. TatvaHQ is outcome-priced — Radhika charges per qualified lead, Aadhya charges per message sent. A slow month costs less.",
      proofPoint:
        "Most clients pay 60–70% less than their previous telecaller or ops cost in the first month of using TatvaHQ agents. [VERIFY]",
    },
    {
      headline: "WhatsApp-native from day one.",
      body: "Your customers and leads are on WhatsApp. Every enterprise AI tool was built for email or web chat and adapted for WhatsApp as an afterthought. Radhika and Aadhya were built for WhatsApp first — the conversations feel natural because they were designed for the channel, not ported to it.",
      proofPoint:
        "WhatsApp has a 98% open rate vs 20% for email. Both agents operate exclusively on the channel your customers already use.",
    },
    {
      headline: "Hinglish-native. Not translated.",
      body: "Your real estate buyers and D2C customers in Jaipur, Indore, Lucknow, and Pune speak Hinglish — not formal Hindi, not English. Both agents switch naturally mid-message. That is not a language setting. It is how they were built.",
      proofPoint:
        "When outreach opens in Hinglish instead of 'Dear Sir/Ma'am', response rates are meaningfully higher across both verticals.",
    },
  ],
}: Partial<WhyAIEmployeesProps> = {}) {
  return (
    <>
      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-12">
        {headline}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
        {blocks.map((block, i) => (
          <ValuePropBlock key={i} {...block} />
        ))}
      </div>
    </>
  );
}
