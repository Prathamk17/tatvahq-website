import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

// ─── Types ────────────────────────────────────────────────────────────────────

type CellValue = "check" | "cross" | "dash" | string;

interface ComparisonTableProps {
  columns: string[];
  tatvahqColumnIndex: number;
  rows: Array<{
    label: string;
    values: CellValue[];
  }>;
  sectionHeadline?: string;
  inlineCta?: {
    copy: string;
    label: string;
    href: string;
  };
  /** Tailwind bg class for the right-edge fade overlay. Defaults to section-default-bg. */
  fadeBg?: string;
}

// ─── Indicators ───────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-table-check mx-auto"
      viewBox="0 0 20 20"
      fill="currentColor"
      role="img"
      aria-label="Yes"
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      className="w-5 h-5 text-table-cross mx-auto"
      viewBox="0 0 20 20"
      fill="currentColor"
      role="img"
      aria-label="No"
    >
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CellContent({ value }: { value: CellValue }) {
  if (value === "check") return <CheckIcon />;
  if (value === "cross") return <CrossIcon />;
  if (value === "dash") {
    return (
      <span className="text-table-dash text-base select-none" aria-label="Not applicable">
        —
      </span>
    );
  }
  return <span>{value}</span>;
}

// ─── ComparisonTable ──────────────────────────────────────────────────────────

export function ComparisonTable({
  columns = ["TatvaHQ / Radhika", "One telecaller", "Haptik"],
  tatvahqColumnIndex = 0,
  rows = [
    { label: "Monthly cost",            values: ["₹5,000–8,000", "₹22,000+", "₹10,000+"] },
    { label: "Response time",           values: ["60 seconds", "Hours (if available)", "Varies"] },
    { label: "Works weekends",          values: ["check", "cross", "check"] },
    { label: "Hinglish capable",        values: ["check", "check", "cross"] },
    { label: "WhatsApp native",         values: ["check", "cross", "check"] },
    { label: "Setup time",              values: ["7 days", "Immediate", "Weeks to months"] },
    { label: "Pay if it doesn't work",  values: ["cross", "check", "check"] },
    { label: "Vertical-specific",       values: ["check", "dash", "cross"] },
  ],
  sectionHeadline = "TatvaHQ vs hiring a telecaller vs enterprise AI",
  inlineCta = {
    copy: "The numbers work for most developers getting 100+ leads a month. Let's check if they work for yours.",
    label: "Get my numbers →",
    href: "/demo",
  },
  fadeBg = "to-section-default-bg",
}: Partial<ComparisonTableProps> = {}) {
  return (
    <>

      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
        {sectionHeadline}
      </h2>

      {/* Outer wrapper — relative so the fade overlay positions correctly */}
      <div className="relative">

        {/* Scrollable container — overflow-x-auto triggers horizontal scroll on mobile */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">

            {/* ── Header ── */}
            <thead>
              <tr className="bg-table-headerBg h-12">
                {/* Empty first header cell — sticky so it doesn't disappear on scroll */}
                <th
                  scope="col"
                  className="sticky left-0 z-20 bg-table-headerBg w-[180px] px-6 py-3"
                  aria-label="Feature"
                />
                {columns.map((col, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={cn(
                      "px-6 py-3 text-sm font-medium text-table-headerLabel text-center whitespace-nowrap",
                      i === tatvahqColumnIndex &&
                        "border-x border-table-tatvahqCellBorder"
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            {/* ── Body ── */}
            <tbody>
              {rows.map((row, rowIdx) => {
                const isZebra = rowIdx % 2 === 1;
                const rowBg = isZebra ? "bg-table-rowBgAlt" : "bg-table-rowBg";

                return (
                  <tr
                    key={rowIdx}
                    className={cn(
                      "group transition-colors duration-100",
                      rowBg,
                      "hover:bg-table-rowBgHover"
                    )}
                  >
                    {/* Sticky row label — bg must be explicit to cover scrolled content */}
                    <th
                      scope="row"
                      className={cn(
                        "sticky left-0 z-10 text-left px-6 py-3 text-sm font-medium text-text-primary whitespace-nowrap transition-colors duration-100",
                        rowBg,
                        "group-hover:bg-table-rowBgHover"
                      )}
                    >
                      {row.label}
                    </th>

                    {/* Data cells */}
                    {row.values.map((val, colIdx) => {
                      const isTatvaHQ = colIdx === tatvahqColumnIndex;
                      return (
                        <td
                          key={colIdx}
                          className={cn(
                            "px-6 py-3 text-sm text-center text-text-secondary",
                            isTatvaHQ &&
                              "bg-table-tatvahqCellBg border-x border-table-tatvahqCellBorder text-table-tatvahqCell font-medium"
                          )}
                        >
                          <CellContent value={val} />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* Right-edge scroll fade — signals horizontal scroll without a scrollbar */}
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-r from-transparent", fadeBg)}
        />

      </div>

      {/* Inline CTA */}
      {inlineCta && (
        <div className="mt-8 text-center">
          <p className="text-base text-text-secondary mb-4">{inlineCta.copy}</p>
          <Button variant="primary" href={inlineCta.href}>
            {inlineCta.label}
          </Button>
        </div>
      )}

    </>
  );
}
