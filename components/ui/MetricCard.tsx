import { cn } from "@/lib/utils";

// ─── Props ───────────────────────────────────────────────────────────────────

export interface MetricCardProps {
  metric: string;
  label: string;
  context?: string;
  size?: "default" | "large";
  className?: string;
}

// ─── MetricCard ───────────────────────────────────────────────────────────────

export function MetricCard({
  metric,
  label,
  context,
  size = "default",
  className,
}: MetricCardProps) {
  const isLarge = size === "large";

  return (
    <div
      className={cn(
        "rounded-xl bg-metricCard-bg flex flex-col",
        isLarge ? "p-8" : "p-6",
        className
      )}
    >
      <span
        className={cn(
          "font-medium tracking-[-0.03em] text-metricCard-number leading-none",
          isLarge ? "text-[56px]" : "text-3xl md:text-[40px]"
        )}
      >
        {metric}
      </span>

      <span className="text-sm font-medium leading-[1.3] text-metricCard-label mt-2">
        {label}
      </span>

      {context && (
        <span className="text-[13px] font-normal leading-[1.5] text-metricCard-context mt-3">
          {context}
        </span>
      )}
    </div>
  );
}
