// ─── Props ───────────────────────────────────────────────────────────────────

export interface BrandWordProps {
  word: string;
  script: "devanagari";
  className?: string;
}

// Map of romanised word → script representation
const WORD_MAP: Record<string, Record<string, string>> = {
  tatva: { devanagari: "तत्व" },
};

// ─── BrandWord ────────────────────────────────────────────────────────────────
// Renders a brand word in an alternate script as an inline span.
// Switches font-family to Hind for Devanagari — natural script-switching.

export function BrandWord({ word, script, className = "" }: BrandWordProps) {
  const rendered = WORD_MAP[word]?.[script] ?? word;

  return (
    <span
      className={`font-devanagari not-italic leading-[1.3] ${className}`}
      lang="hi"
    >
      {rendered}
    </span>
  );
}
