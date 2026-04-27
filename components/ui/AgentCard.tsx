import Link from "next/link";

// ─── Props ───────────────────────────────────────────────────────────────────

export interface AgentCardProps {
  agent: "radhika" | "aadhya";
  name: string;
  role: string;
  description: string;
  proofPoint: string;
  href: string;
  className?: string;
}

// ─── AgentCard ────────────────────────────────────────────────────────────────

export function AgentCard({
  agent,
  name,
  role,
  description,
  proofPoint,
  href,
  className = "",
}: AgentCardProps) {
  const isRadhika = agent === "radhika";

  return (
    <Link
      href={href}
      aria-label={`Learn more about ${name}, ${role}`}
      className={[
        "group block rounded-2xl bg-card-bg border border-[0.5px] border-card-border",
        "hover:border-card-borderHover hover:bg-card-bgHover",
        "transition-colors duration-150 cursor-pointer overflow-hidden",
        className,
      ].join(" ")}
    >
      {/* Accent bar — 4px, rounded top corners only */}
      <div
        className={[
          "h-1 w-full rounded-tl-[4px] rounded-tr-[4px]",
          isRadhika ? "bg-agentCard-accent-radhika" : "bg-agentCard-accent-aadhya",
        ].join(" ")}
      />

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col gap-5">

        {/* Name + role — tighter gap-2 within this pair */}
        <div className="flex flex-col gap-2">
          <p className="text-[28px] font-medium tracking-[-0.02em] text-agentCard-name leading-tight">
            {name}
          </p>
          <p className="text-sm font-normal text-agentCard-role">
            {role}
          </p>
        </div>

        {/* Divider */}
        <hr className="border-t-[0.5px] border-card-divider" />

        {/* Description */}
        <p className="text-[15px] font-normal leading-[1.6] text-agentCard-body">
          {description}
        </p>

        {/* Proof point */}
        <p
          className={[
            "text-sm italic font-normal p-3 rounded-[6px] text-agentCard-proof",
            isRadhika ? "bg-agentCard-proofBg-radhika" : "bg-agentCard-proofBg-aadhya",
          ].join(" ")}
        >
          {proofPoint}
        </p>

        {/* CTA link */}
        <p className="text-sm font-medium text-agentCard-ctaLink">
          See how {name} works{" "}
          <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">
            →
          </span>
        </p>

      </div>
    </Link>
  );
}
