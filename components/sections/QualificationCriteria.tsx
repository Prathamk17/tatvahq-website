// ─── Props ───────────────────────────────────────────────────────────────────

interface QualificationCriteriaProps {
  headline: string;
  qualifies: string[];
  disqualifies: string[];
  footnote: string;
}

// ─── Check Icon ──────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-table-check shrink-0 mt-0.5"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// ─── Cross Icon ──────────────────────────────────────────────────────────────

function CrossIcon() {
  return (
    <svg
      className="w-4 h-4 text-text-tertiary shrink-0 mt-0.5"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M4.28 3.22a.75.75 0 00-1.06 1.06L6.94 8l-3.72 3.72a.75.75 0 101.06 1.06L8 9.06l3.72 3.72a.75.75 0 101.06-1.06L9.06 8l3.72-3.72a.75.75 0 00-1.06-1.06L8 6.94 4.28 3.22z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// ─── QualificationCriteria ───────────────────────────────────────────────────

export function QualificationCriteria({
  headline = "You define what counts as qualified. Radhika works to your criteria.",
  qualifies = [
    "Are within your stated budget range",
    "Want the configuration you are selling (1BHK, 2BHK, 3BHK, villa)",
    "Have a genuine buying or investment intent",
    "Are available for a site visit in your project\u2019s timeline",
    "Have responded to at least one qualification question",
  ],
  disqualifies = [
    "Give a budget significantly outside your range",
    "Do not respond after the WhatsApp message and voice nudge",
    "Explicitly say they are not interested",
    "Are brokers or competitors researching your project",
    "Dispute qualification within 24 hours with clear reason",
  ],
  footnote = "These are the default criteria. Before going live, we spend time understanding your project specifically \u2014 the exact budget range, which configurations are available, and anything else that makes a lead genuinely useful for your team.",
}: Partial<QualificationCriteriaProps> = {}) {
  return (
    <>
      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
        {headline}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {/* Qualifies */}
        <div>
          <p className="text-[14px] font-medium text-text-primary mb-4">
            Radhika qualifies leads who:
          </p>
          <div className="flex flex-col gap-3">
            {qualifies.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckIcon />
                <p className="text-[14px] leading-[1.65] text-text-secondary">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Does not count */}
        <div>
          <p className="text-[14px] font-medium text-text-primary mb-4">
            You do not pay for leads who:
          </p>
          <div className="flex flex-col gap-3">
            {disqualifies.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CrossIcon />
                <p className="text-[14px] leading-[1.65] text-text-secondary">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footnote */}
      <p className="text-[14px] leading-[1.65] text-text-secondary mt-8 max-w-2xl">
        {footnote}
      </p>
    </>
  );
}
