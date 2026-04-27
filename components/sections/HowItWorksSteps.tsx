// ─── Props ───────────────────────────────────────────────────────────────────

interface StepItem {
  number: string;
  title: string;
  description: string;
}

interface HowItWorksStepsProps {
  headline: string;
  subhead?: string;
  steps: StepItem[];
}

// ─── Arrow connector (desktop only) ─────────────────────────────────────────

function ArrowConnector() {
  return (
    <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
      <svg
        className="w-6 h-6 text-border-default"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

// ─── HowItWorksSteps ─────────────────────────────────────────────────────────

export function HowItWorksSteps({
  headline = "How Radhika works",
  subhead = "Three steps. You define the criteria. She handles everything else.",
  steps = [
    {
      number: "01",
      title: "Lead arrives",
      description:
        "From MagicBricks, 99acres, your website, or WhatsApp directly. Any channel. Any time of day.",
    },
    {
      number: "02",
      title: "WhatsApp within 60 seconds",
      description:
        "Radhika sends a Hinglish WhatsApp message immediately. She asks your qualification questions \u2014 budget, configuration, timeline \u2014 naturally, not like a form.",
    },
    {
      number: "03",
      title: "Voice nudge if no reply",
      description:
        "If the lead does not reply in 2\u20133 hours, Radhika makes one 35-second voice call \u2014 a natural check-in, not a script. One attempt only.",
    },
    {
      number: "04",
      title: "Morning summary to your team",
      description:
        "Every morning: a list of qualified buyers with their budget, preferred configuration, and when they are free to visit. Your team focuses on site visits, not follow-ups.",
    },
  ],
}: Partial<HowItWorksStepsProps> = {}) {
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

      {/* Steps grid — stacked on mobile, 4-col with arrows on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-6 lg:gap-0 lg:items-start">
        {steps.map((step, i) => (
          <div key={step.number} className="contents">
            {/* Arrow connector between steps (desktop) */}
            {i > 0 && <ArrowConnector />}

            {/* Step card */}
            <div className="border-l-2 border-agentCard-accent-radhika pl-4 lg:border-l-0 lg:pl-0">
              <p className="text-[12px] font-medium tracking-[0.06em] text-agentCard-accent-radhika">
                {step.number}
              </p>
              <h3 className="text-[18px] font-medium text-text-primary mt-2 mb-1 leading-snug">
                {step.title}
              </h3>
              <p className="text-[14px] font-normal leading-[1.65] text-text-secondary">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
