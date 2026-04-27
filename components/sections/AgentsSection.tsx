import { AgentCard, AgentCardProps } from "@/components/ui/AgentCard";

// ─── Props ───────────────────────────────────────────────────────────────────

interface AgentsSectionProps {
  headline: string;
  radhika: AgentCardProps;
  aadhya: AgentCardProps;
}

// ─── Defaults ────────────────────────────────────────────────────────────────

const DEFAULT_RADHIKA: AgentCardProps = {
  agent: "radhika",
  name: "राधिका",
  role: "AI real estate sales executive",
  description:
    "राधिका qualifies your leads on WhatsApp and call, in Hinglish, within 60 seconds of every enquiry. Your sales team wakes up to a list of serious buyers — not a backlog of unanswered messages.",
  proofPoint:
    "Responds in 60 seconds, any time of day — including Sunday at 11pm.",
  href: "/radhika",
};

const DEFAULT_AADHYA: AgentCardProps = {
  agent: "aadhya",
  name: "आध्या",
  role: "AI operations executive",
  description:
    "आध्या handles the WhatsApp ops your team does manually every day — payment reminders, order confirmations, delivery notifications, pricing broadcasts. She sends them all, automatically.",
  proofPoint:
    "At 1,000 orders a month, आध्या saves 15+ hours of manual WhatsApp work every week.",
  href: "/aadhya",
};

// ─── AgentsSection ────────────────────────────────────────────────────────────

export function AgentsSection({
  headline = "Meet your new team members",
  radhika = DEFAULT_RADHIKA,
  aadhya = DEFAULT_AADHYA,
}: Partial<AgentsSectionProps> = {}) {
  return (
    <>
      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
        {headline}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AgentCard {...radhika} />
        <AgentCard {...aadhya} />
      </div>
    </>
  );
}
