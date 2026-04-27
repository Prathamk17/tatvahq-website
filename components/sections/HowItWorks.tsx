import Link from "next/link";

// ─── Props ───────────────────────────────────────────────────────────────────

interface StepItem {
  number: string;
  title: string;
  description: string;
}

interface HowItWorksProps {
  headline: string;
  subhead?: string;
  steps: StepItem[];
  inlineCta?: {
    copy: string;
    label: string;
    href: string;
  };
}

// ─── Step ────────────────────────────────────────────────────────────────────

function Step({ number, title, description }: StepItem) {
  return (
    <div className="border-l-2 border-cta-primary-bg pl-4 pb-1 md:border-l-0 md:pl-0">
      <p className="text-[13px] font-medium tracking-[0.06em] text-cta-primary-bg">
        {number}
      </p>
      <h3 className="text-[20px] font-medium text-text-primary mt-3 mb-2 leading-snug">
        {title}
      </h3>
      <p className="text-[15px] font-normal leading-[1.65] text-text-secondary">
        {description}
      </p>
    </div>
  );
}

// ─── ArrowConnector ───────────────────────────────────────────────────────────

function ArrowConnector() {
  return (
    <div className="hidden md:flex items-center justify-center self-center">
      <span className="text-2xl text-border-emphasis select-none">→</span>
    </div>
  );
}

// ─── HowItWorks ───────────────────────────────────────────────────────────────

export function HowItWorks({
  headline = "How Radhika works",
  subhead = "Three steps. No configuration. Live in 7 days.",
  steps = [
    {
      number: "01",
      title: "Lead arrives",
      description:
        "A buyer enquires on MagicBricks, 99acres, your website, or WhatsApp directly. Radhika picks it up instantly — any time of day, any day of the week.",
    },
    {
      number: "02",
      title: "Radhika responds",
      description:
        "A WhatsApp message goes out within 60 seconds, in Hinglish. If the lead does not reply in 2–3 hours, Radhika makes one short voice check-in call — 35 seconds, natural, no script.",
    },
    {
      number: "03",
      title: "You get a summary",
      description:
        "Every morning your team receives a list of qualified buyers: their budget, configuration preference, and availability. Your team closes. Radhika does everything before that.",
    },
  ],
  inlineCta = {
    copy: "Want to see what Radhika would say to your leads?",
    label: "See a live conversation →",
    href: "/radhika",
  },
}: Partial<HowItWorksProps> = {}) {
  return (
    <>

      {/* Section header */}
      <div className="mb-12">
        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25]">
          {headline}
        </h2>
        {subhead && (
          <p className="text-[15px] text-text-tertiary mt-2">
            {subhead}
          </p>
        )}
      </div>

      {/* Steps grid */}
      {steps.length <= 3 ? (
        <div className="flex flex-col gap-8 md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-x-8 md:gap-y-0 md:items-start">
          <Step {...steps[0]} />
          <ArrowConnector />
          <Step {...steps[1]} />
          <ArrowConnector />
          {steps[2] && <Step {...steps[2]} />}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
          {steps.map((step, i) => (
            <Step key={i} {...step} />
          ))}
        </div>
      )}

      {/* Inline CTA */}
      {inlineCta && (
        <div className="mt-12 text-center">
          <p className="text-[15px] text-text-secondary mb-3">{inlineCta.copy}</p>
          <Link
            href={inlineCta.href}
            className="text-agentCard-ctaLink font-medium text-base hover:underline"
          >
            {inlineCta.label}
          </Link>
        </div>
      )}

    </>
  );
}
