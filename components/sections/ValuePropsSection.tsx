import { ValuePropBlock, ValuePropBlockProps } from "@/components/ui/ValuePropBlock";

// ─── Props ───────────────────────────────────────────────────────────────────

interface ValuePropsSectionProps {
  headline: string;
  blocks: ValuePropBlockProps[];
}

// ─── ValuePropsSection ────────────────────────────────────────────────────────

export function ValuePropsSection({
  headline = "Why developers in Jaipur, Pune, and Indore choose Radhika over another telecaller",
  blocks = [
    {
      headline: "She already knows real estate",
      body: "Every other tool gives you a bot builder. You write the scripts, train the responses, test the flows. Radhika comes pre-trained on real Indian property enquiry conversations. Tell us your project name and pricing. She is live in 7 days.",
      proofPoint:
        "Most developers who have used chatbot tools spend 3–6 weeks in setup before handling their first live lead. [VERIFY with pilot data]",
    },
    {
      headline: "You pay when a lead qualifies",
      body: "Haptik starts at ₹10,000 per month. Yellow.ai is enterprise-only. SquadStack charges whether or not your leads convert. Radhika costs nothing until she delivers a lead that matches your criteria — right budget, right timeline, genuinely interested.",
      proofPoint:
        "A developer getting 200 leads a month with 25% qualification typically pays ₹5,000–8,000 versus ₹22,000+ for a telecaller. [VERIFY pricing]",
    },
    {
      headline: "WhatsApp first. Voice when needed.",
      body: "Radhika starts on WhatsApp — where your buyers are. If they do not reply in 2–3 hours, she makes one 35-second voice check-in in Hinglish. Your team gets a morning summary: who qualified, what they want, when they are free.",
      proofPoint:
        "From our analysis of 76 real Indian sales calls, the average converting call lasts under 90 seconds. Radhika is built around this window.",
    },
    {
      headline: "She speaks the way buyers speak",
      body: "Every enterprise tool was built in English and localised into Hindi as an afterthought. Your buyers from Jaipur, Indore, and Lucknow speak Hinglish — the way everyone actually talks in a sales conversation. Radhika switches naturally mid-message. That is not a feature. It is why leads stay on the line.",
      proofPoint:
        "When a WhatsApp message opens with 'Namaste! Aapne enquiry ki thi' instead of 'Dear Sir/Ma'am', the response rate is meaningfully higher.",
    },
  ],
}: Partial<ValuePropsSectionProps> = {}) {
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
