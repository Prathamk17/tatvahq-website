// ─── Props ───────────────────────────────────────────────────────────────────

interface TimelineItem {
  time: string;
  text: string;
}

interface ScenarioProps {
  label: string;
  timeline: TimelineItem[];
  summary: string;
  variant: "without" | "with";
}

interface ProblemComparisonProps {
  headline: string;
  without: ScenarioProps;
  with: ScenarioProps;
}

// ─── Clock Icon ──────────────────────────────────────────────────────────────

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── ScenarioCard ────────────────────────────────────────────────────────────

function ScenarioCard({ label, timeline, summary, variant }: ScenarioProps) {
  const isWith = variant === "with";

  return (
    <div
      className={`rounded-xl p-8 ${
        isWith
          ? "bg-surface-accent border border-[var(--primitive-terracotta-200)]"
          : "bg-surface-tertiary"
      }`}
    >
      {/* Label */}
      <p
        className={`text-[12px] font-medium tracking-[0.06em] uppercase mb-6 ${
          isWith ? "text-cta-primary-bg" : "text-text-tertiary"
        }`}
      >
        {label}
      </p>

      {/* Timeline */}
      <div className="flex flex-col gap-3">
        {timeline.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <ClockIcon
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                isWith ? "text-cta-primary-bg" : "text-text-tertiary"
              }`}
            />
            <p className="text-[14px] leading-[1.6] text-text-secondary">
              <span className="font-medium text-text-primary">{item.time}</span>
              {" — "}
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <p
        className={`text-[14px] font-medium mt-6 ${
          isWith ? "text-cta-primary-bg" : "text-text-primary"
        }`}
      >
        {summary}
      </p>
    </div>
  );
}

// ─── ProblemComparison ───────────────────────────────────────────────────────

export function ProblemComparison({
  headline = "The lead came in at 11pm on Sunday. What happened next?",
  without = {
    label: "Without Radhika",
    variant: "without",
    timeline: [
      { time: "11:00pm", text: "Lead enquires on 99acres" },
      { time: "Next morning", text: "Telecaller sees the lead" },
      { time: "10:30am", text: "First call attempt (no answer)" },
      { time: "11:00am", text: "Second attempt" },
      { time: "12:00pm", text: "Lead has already visited two competitors" },
    ],
    summary: "Average follow-up time: 11+ hours",
  },
  with: withScenario = {
    label: "With Radhika",
    variant: "with",
    timeline: [
      { time: "11:00pm", text: "Lead enquires on 99acres" },
      { time: "11:00pm", text: "Radhika sends WhatsApp (60 sec)" },
      { time: "11:02pm", text: "Lead replies" },
      {
        time: "11:05pm",
        text: "Lead qualifies: \u20B945-55L, 2BHK, within 3 months",
      },
      { time: "8:00am", text: "You see the qualified summary" },
    ],
    summary: "Average follow-up time: 60 seconds",
  },
}: Partial<ProblemComparisonProps> = {}) {
  return (
    <>
      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
        {headline}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ScenarioCard {...without} />
        <ScenarioCard {...withScenario} />
      </div>
    </>
  );
}
