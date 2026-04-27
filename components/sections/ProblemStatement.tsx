// ─── Props ───────────────────────────────────────────────────────────────────

interface ProblemStatementProps {
  headline: string;
  statements: string[];
}

// ─── ProblemStatement ─────────────────────────────────────────────────────────

export function ProblemStatement({
  headline = "Most leads go cold before your team even sees them",
  statements = [
    "A buyer enquires on 99acres at 11pm on a Sunday. Your telecaller team isn't working. By Monday morning, that buyer has already visited two competitor sites and made a decision.",
    "The leads that do get called are handled inconsistently. Different telecallers ask different questions, follow up at different times, and forget different leads. You have no visibility into what actually happened on each call.",
    "And the cost of maintaining a telecalling team — salary, PF, attrition, retraining — keeps going up regardless of how many leads actually convert.",
  ],
}: Partial<ProblemStatementProps> = {}) {
  return (
    <div className="max-w-2xl mx-auto">

        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
          {headline}
        </h2>

        <div className="flex flex-col gap-6">
          {statements.map((statement, i) => (
            <p
              key={i}
              className="text-base lg:text-[17px] font-normal text-text-secondary leading-[1.75]"
            >
              {statement}
            </p>
          ))}
        </div>

        <hr className="mt-12 border-t-[0.5px] border-border-default opacity-50" />

    </div>
  );
}
