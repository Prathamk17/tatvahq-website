/** Component-level class constants — source of truth for all UI tokens */

// ─── Layout helpers ──────────────────────────────────────────────────────────

export const container =
  "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

// ─── Component classes ───────────────────────────────────────────────────────

export const componentClasses = {

  // 1. Button
  button: {
    base: [
      "relative inline-flex items-center justify-center gap-2",
      "font-medium transition-colors cursor-pointer",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    ].join(" "),
    variants: {
      primary: [
        "text-cta-primary-label bg-cta-primary-bg border-none rounded-button",
        "hover:bg-cta-primary-bg-hover active:bg-cta-primary-bg-pressed",
        "focus-visible:outline-cta-primary-focus-ring",
        "disabled:bg-cta-primary-bg-disabled disabled:text-cta-primary-label-disabled disabled:cursor-not-allowed",
      ].join(" "),
      secondary: [
        "text-cta-secondary-label bg-cta-secondary-bg border border-cta-secondary-border rounded-button",
        "hover:bg-cta-secondary-bg-hover",
        "focus-visible:outline-cta-secondary-focus-ring",
        "disabled:bg-cta-secondary-bg-disabled disabled:text-cta-secondary-label-disabled",
        "disabled:border-cta-secondary-border-disabled disabled:cursor-not-allowed",
      ].join(" "),
      whatsapp: [
        "text-cta-whatsapp-label bg-cta-whatsapp-bg border-none rounded-button",
        "hover:bg-cta-whatsapp-bg-hover active:bg-cta-whatsapp-bg-pressed",
        "focus-visible:outline-cta-whatsapp-focus-ring",
        "disabled:opacity-60 disabled:cursor-not-allowed",
      ].join(" "),
    },
    sizes: {
      default: "px-6 py-[14px] text-base",
      compact:  "px-5 py-[10px] text-sm",
    },
  },

  // 2. TrustSignalPill
  trustSignalPill: {
    base: "inline-flex items-center gap-1.5 py-[7px] px-3 rounded-full text-xs font-medium",
    default: "bg-surface-secondary text-text-secondary border border-border-default",
    accent:  "bg-surface-accent text-text-accent border border-border-accent",
    teal:    "bg-surface-teal text-text-teal border border-border-teal",
  },

  // 3. SectionWrapper
  sectionWrapper: {
    outer: "w-full",
    inner: "max-w-[1280px] mx-auto py-12 px-5 md:py-16 md:px-8 lg:py-20 lg:px-10",
    variants: {
      default: "bg-section-default-bg",
      subtle:  "bg-section-subtle-bg",
      accent:  "bg-section-accent-bg",
    },
  },

  // 4. Card
  card: {
    base:   "rounded-card border border-border-default bg-surface-primary",
    padded: "rounded-card border border-border-default bg-surface-primary p-6",
    hover:  "transition-shadow hover:shadow-lg hover:border-border-strong",
  },

  // 5. Badge
  badge: {
    base:    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
    neutral: "bg-surface-tertiary text-text-secondary",
    accent:  "bg-surface-accent text-text-accent",
    teal:    "bg-surface-teal text-text-teal",
    inverse: "bg-surface-inverse text-text-inverse",
  },

  // 6. Input
  input: {
    base: [
      "w-full rounded-button border border-border-default bg-surface-primary",
      "px-4 py-3 text-text-primary placeholder:text-text-tertiary",
      "focus:outline-none focus:ring-2 focus:ring-cta-primary-focus-ring focus:border-cta-primary-border",
      "transition-colors",
    ].join(" "),
    error:    "border-red-400 focus:ring-red-300",
    disabled: "bg-surface-tertiary text-text-disabled cursor-not-allowed",
  },

  // 7. Textarea
  textarea: {
    base: [
      "w-full rounded-button border border-border-default bg-surface-primary",
      "px-4 py-3 text-text-primary placeholder:text-text-tertiary",
      "focus:outline-none focus:ring-2 focus:ring-cta-primary-focus-ring focus:border-cta-primary-border",
      "transition-colors resize-y min-h-[120px]",
    ].join(" "),
  },

  // 8. Select
  select: {
    base: [
      "w-full rounded-button border border-border-default bg-surface-primary",
      "px-4 py-3 text-text-primary",
      "focus:outline-none focus:ring-2 focus:ring-cta-primary-focus-ring",
      "transition-colors appearance-none cursor-pointer",
    ].join(" "),
  },

  // 9. Label
  label: {
    base:     "block text-sm font-medium text-text-secondary mb-1",
    required: "after:content-['*'] after:ml-0.5 after:text-cta-primary-bg",
  },

  // 10. Heading
  heading: {
    eyebrow: "text-xs font-semibold uppercase tracking-widest text-text-accent",
    h1: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-tight",
    h2: "text-3xl md:text-4xl font-bold tracking-tight text-text-primary leading-tight",
    h3: "text-2xl font-semibold text-text-primary leading-snug",
    h4: "text-xl font-semibold text-text-primary leading-snug",
    lead: "text-lg md:text-xl text-text-secondary leading-relaxed",
  },

  // 11. Divider
  divider: {
    horizontal: "w-full border-t border-border-default",
    vertical:   "h-full border-l border-border-default",
  },

  // 12. Spinner
  spinner: {
    base: "animate-spin text-current",
    sm:   "h-4 w-4",
    md:   "h-5 w-5",
    lg:   "h-6 w-6",
  },

} as const;
