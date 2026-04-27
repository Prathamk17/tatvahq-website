import { MetricCard, MetricCardProps } from "@/components/ui/MetricCard";

// ─── Props ───────────────────────────────────────────────────────────────────

interface MetricsSectionProps {
  headline: string;
  subhead?: string;
  metrics: MetricCardProps[];
  note?: string;
}

// ─── MetricsSection ───────────────────────────────────────────────────────────

export function MetricsSection({
  headline = "What happens when a lead gets a response in 60 seconds instead of 6 hours",
  subhead,
  metrics = [
    {
      metric: "60 sec",
      label: "Average time before Radhika responds",
      context:
        "The industry average is 4–6 hours. Most leads have already called a competitor by then.",
    },
    {
      metric: "21×",
      label: "More likely to convert",
      context:
        "Leads contacted within 5 minutes vs those contacted after 30 minutes. (InsideSales.com)",
    },
    {
      metric: "40%+",
      label: "Of leads arrive overnight or on weekends",
      context:
        "When most telecaller teams are offline. Radhika handles them the moment they arrive.",
    },
    {
      metric: "90 sec",
      label: "Average real Indian real estate call",
      context:
        "From our analysis of 76+ real sales call recordings. Radhika's voice call is designed around this window.",
    },
  ],
  note = "Numbers from our own analysis of real Indian real estate sales calls and the InsideSales.com Lead Response Management Study.",
}: Partial<MetricsSectionProps> = {}) {
  return (
    <>

      {/* Section header */}
      <div className={subhead ? "mb-2" : "mb-10"}>
        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] max-w-2xl">
          {headline}
        </h2>
      </div>

      {subhead && (
        <p className="text-base text-text-secondary mb-10">{subhead}</p>
      )}

      {/* Cards grid — 2-col mobile, 4-col desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <MetricCard key={i} {...m} />
        ))}
      </div>

      {/* Attribution note */}
      {note && (
        <p className="text-xs text-text-tertiary mt-6 max-w-xl">{note}</p>
      )}

    </>
  );
}
