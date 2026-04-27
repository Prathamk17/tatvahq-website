// ─── Props ───────────────────────────────────────────────────────────────────

interface StepItem {
  number: string;
  title: string;
  description: string;
}

interface HowTheyWorkProps {
  headline: string;
  subhead?: string;
  radhikaSteps: StepItem[];
  aadhyaSteps: StepItem[];
}

// ─── AgentColumn ─────────────────────────────────────────────────────────────

function AgentColumn({
  agent,
  steps,
}: {
  agent: "radhika" | "aadhya";
  steps: StepItem[];
}) {
  const isRadhika = agent === "radhika";

  return (
    <div>
      {/* 4px accent bar */}
      <div
        className={`h-1 rounded-full mb-6 ${
          isRadhika ? "bg-agentCard-accent-radhika" : "bg-agentCard-accent-aadhya"
        }`}
      />

      {/* Agent label */}
      <div className="mb-7">
        <p
          className={`text-[13px] font-semibold tracking-[0.02em] ${
            isRadhika
              ? "text-agentCard-accent-radhika"
              : "text-agentCard-accent-aadhya"
          }`}
        >
          {isRadhika ? "राधिका" : "आध्या"}
        </p>
        <p className="text-xs text-text-tertiary mt-0.5">
          {isRadhika ? "Real estate sales" : "D2C operations"}
        </p>
      </div>

      {/* Steps */}
      <div className="flex flex-col gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`border-l-2 pl-4 pb-1 ${
              isRadhika
                ? "border-agentCard-accent-radhika"
                : "border-agentCard-accent-aadhya"
            }`}
          >
            <p
              className={`text-[12px] font-medium tracking-[0.06em] ${
                isRadhika
                  ? "text-agentCard-accent-radhika"
                  : "text-agentCard-accent-aadhya"
              }`}
            >
              {step.number}
            </p>
            <h3 className="text-[18px] font-medium text-text-primary mt-2 mb-1 leading-snug">
              {step.title}
            </h3>
            <p className="text-[14px] font-normal leading-[1.65] text-text-secondary">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── HowTheyWork ─────────────────────────────────────────────────────────────

export function HowTheyWork({
  headline = "Your AI employees. Ready from day one.",
  subhead = "Both agents go live in 7 days. No configuration. No developer required.",
  radhikaSteps = [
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
  ],
  aadhyaSteps = [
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
  ],
}: Partial<HowTheyWorkProps> = {}) {
  return (
    <>
      {/* Section header */}
      <div className="mb-12">
        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25]">
          {headline}
        </h2>
        {subhead && (
          <p className="text-[15px] text-text-tertiary mt-2">{subhead}</p>
        )}
      </div>

      {/* Two agent columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
        <AgentColumn agent="radhika" steps={radhikaSteps} />
        <AgentColumn agent="aadhya" steps={aadhyaSteps} />
      </div>
    </>
  );
}
