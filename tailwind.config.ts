import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        devanagari: ["var(--font-devanagari)", "system-ui", "sans-serif"],
      },

      colors: {
        // ── CTA: Primary ──────────────────────────────────────────────────
        "cta-primary-bg":          "var(--color-cta-primary-bg)",
        "cta-primary-bg-hover":    "var(--color-cta-primary-bg-hover)",
        "cta-primary-bg-pressed":  "var(--color-cta-primary-bg-pressed)",
        "cta-primary-label":       "var(--color-cta-primary-label)",
        "cta-primary-border":      "var(--color-cta-primary-border)",

        // ── CTA: Secondary ────────────────────────────────────────────────
        "cta-secondary-bg":        "var(--color-cta-secondary-bg)",
        "cta-secondary-bg-hover":  "var(--color-cta-secondary-bg-hover)",
        "cta-secondary-label":     "var(--color-cta-secondary-label)",
        "cta-secondary-border":    "var(--color-cta-secondary-border)",

        // ── CTA: Ghost ────────────────────────────────────────────────────
        "cta-ghost-bg":            "var(--color-cta-ghost-bg)",
        "cta-ghost-bg-hover":      "var(--color-cta-ghost-bg-hover)",
        "cta-ghost-label":         "var(--color-cta-ghost-label)",
        "cta-ghost-label-hover":   "var(--color-cta-ghost-label-hover)",

        // ── CTA: Primary — focus + disabled ───────────────────────────────
        "cta-primary-focus-ring":          "var(--color-cta-primary-focus-ring)",
        "cta-primary-bg-disabled":         "var(--color-cta-primary-bg-disabled)",
        "cta-primary-label-disabled":      "var(--color-cta-primary-label-disabled)",

        // ── CTA: Secondary — focus + disabled ─────────────────────────────
        "cta-secondary-focus-ring":        "var(--color-cta-secondary-focus-ring)",
        "cta-secondary-bg-disabled":       "var(--color-cta-secondary-bg-disabled)",
        "cta-secondary-label-disabled":    "var(--color-cta-secondary-label-disabled)",
        "cta-secondary-border-disabled":   "var(--color-cta-secondary-border-disabled)",

        // ── CTA: WhatsApp ─────────────────────────────────────────────────
        "cta-whatsapp-bg":         "var(--color-cta-whatsapp-bg)",
        "cta-whatsapp-bg-hover":   "var(--color-cta-whatsapp-bg-hover)",
        "cta-whatsapp-bg-pressed": "var(--color-cta-whatsapp-bg-pressed)",
        "cta-whatsapp-label":      "var(--color-cta-whatsapp-label)",
        "cta-whatsapp-focus-ring": "var(--color-cta-whatsapp-focus-ring)",

        // ── Section backgrounds ───────────────────────────────────────────
        "section-default-bg": "var(--color-section-default-bg)",
        "section-subtle-bg":  "var(--color-section-subtle-bg)",
        "section-accent-bg":  "var(--color-section-accent-bg)",

        // ── MetricCard ────────────────────────────────────────────────────
        "metricCard-bg":      "var(--color-metricCard-bg)",
        "metricCard-number":  "var(--color-metricCard-number)",
        "metricCard-label":   "var(--color-metricCard-label)",
        "metricCard-context": "var(--color-metricCard-context)",

        // ── Card (shared) ─────────────────────────────────────────────────
        "card-bg":          "var(--color-card-bg)",
        "card-border":      "var(--color-card-border)",
        "card-borderHover": "var(--color-card-borderHover)",
        "card-bgHover":     "var(--color-card-bgHover)",
        "card-divider":     "var(--color-card-divider)",

        // ── AgentCard ─────────────────────────────────────────────────────
        "agentCard-accent-radhika":  "var(--color-agentCard-accent-radhika)",
        "agentCard-accent-aadhya":   "var(--color-agentCard-accent-aadhya)",
        "agentCard-name":            "var(--color-agentCard-name)",
        "agentCard-role":            "var(--color-agentCard-role)",
        "agentCard-body":            "var(--color-agentCard-body)",
        "agentCard-proof":           "var(--color-agentCard-proof)",
        "agentCard-proofBg-radhika": "var(--color-agentCard-proofBg-radhika)",
        "agentCard-proofBg-aadhya":  "var(--color-agentCard-proofBg-aadhya)",
        "agentCard-ctaLink":         "var(--color-agentCard-ctaLink)",

        // ── ValuePropBlock ────────────────────────────────────────────────
        "valueProp-headline":    "var(--color-valueProp-headline)",
        "valueProp-body":        "var(--color-valueProp-body)",
        "valueProp-proof":       "var(--color-valueProp-proof)",
        "valueProp-proofBorder": "var(--color-valueProp-proofBorder)",

        // ── TestimonialBlock ──────────────────────────────────────────────
        "testimonial-bg":          "var(--color-testimonial-bg)",
        "testimonial-quoteMark":   "var(--color-testimonial-quoteMark)",
        "testimonial-quote":       "var(--color-testimonial-quote)",
        "testimonial-translation": "var(--color-testimonial-translation)",
        "testimonial-avatarBg":    "var(--color-testimonial-avatarBg)",
        "testimonial-initials":    "var(--color-testimonial-initials)",
        "testimonial-name":        "var(--color-testimonial-name)",
        "testimonial-role":        "var(--color-testimonial-role)",

        // ── ComparisonTable ───────────────────────────────────────────────
        "table-headerBg":          "var(--color-table-headerBg)",
        "table-headerLabel":       "var(--color-table-headerLabel)",
        "table-rowBg":             "var(--color-table-rowBg)",
        "table-rowBgAlt":          "var(--color-table-rowBgAlt)",
        "table-rowBgHover":        "var(--color-table-rowBgHover)",
        "table-tatvahqCellBg":     "var(--color-table-tatvahqCellBg)",
        "table-tatvahqCellBorder": "var(--color-table-tatvahqCellBorder)",
        "table-tatvahqCell":       "var(--color-table-tatvahqCell)",
        "table-check":             "var(--color-table-check)",
        "table-cross":             "var(--color-table-cross)",
        "table-dash":              "var(--color-table-dash)",

        // ── FAQAccordionItem ──────────────────────────────────────────────
        "faq-divider":       "var(--color-faq-divider)",
        "faq-openBg":        "var(--color-faq-openBg)",
        "faq-question":      "var(--color-faq-question)",
        "faq-questionHover": "var(--color-faq-questionHover)",
        "faq-focusRing":     "var(--color-faq-focusRing)",
        "faq-icon":          "var(--color-faq-icon)",
        "faq-iconHover":     "var(--color-faq-iconHover)",
        "faq-answer":        "var(--color-faq-answer)",

        // ── Text ──────────────────────────────────────────────────────────
        "text-primary":            "var(--color-text-primary)",
        "text-secondary":          "var(--color-text-secondary)",
        "text-tertiary":           "var(--color-text-tertiary)",
        "text-disabled":           "var(--color-text-disabled)",
        "text-inverse":            "var(--color-text-inverse)",
        "text-on-accent":          "var(--color-text-on-accent)",
        "text-accent":             "var(--color-text-accent)",
        "text-accent-hover":       "var(--color-text-accent-hover)",
        "text-teal":               "var(--color-text-teal)",
        "text-teal-hover":         "var(--color-text-teal-hover)",

        // ── Surface ───────────────────────────────────────────────────────
        "surface-page":            "var(--color-surface-page)",
        "surface-primary":         "var(--color-surface-primary)",
        "surface-secondary":       "var(--color-surface-secondary)",
        "surface-tertiary":        "var(--color-surface-tertiary)",
        "surface-inverse":         "var(--color-surface-inverse)",
        "surface-accent":          "var(--color-surface-accent)",
        "surface-accent-mid":      "var(--color-surface-accent-mid)",
        "surface-teal":            "var(--color-surface-teal)",
        "surface-teal-mid":        "var(--color-surface-teal-mid)",

        // ── Border ────────────────────────────────────────────────────────
        "border-default":          "var(--color-border-default)",
        "border-subtle":           "var(--color-border-subtle)",
        "border-strong":           "var(--color-border-strong)",
        "border-emphasis":         "var(--color-border-emphasis)",
        "border-accent":           "var(--color-border-accent)",
        "border-teal":             "var(--color-border-teal)",

        // ── Icon ──────────────────────────────────────────────────────────
        "icon-primary":            "var(--color-icon-primary)",
        "icon-secondary":          "var(--color-icon-secondary)",
        "icon-inverse":            "var(--color-icon-inverse)",
        "icon-accent":             "var(--color-icon-accent)",
        "icon-teal":               "var(--color-icon-teal)",

        // ── Nav ───────────────────────────────────────────────────────────
        "nav-bg":                  "var(--color-nav-bg)",
        "nav-border":              "var(--color-nav-border)",
        "nav-link":                "var(--color-nav-link)",
        "nav-link-hover":          "var(--color-nav-link-hover)",
        "nav-link-active":         "var(--color-nav-link-active)",
      },

      spacing: {
        "section-sm": "4rem",
        "section":    "5rem",
        "section-md": "6rem",
        "section-lg": "8rem",
        "section-xl": "10rem",
        "18":  "4.5rem",
        "22":  "5.5rem",
        "88":  "22rem",
        "104": "26rem",
        "120": "30rem",
        "128": "32rem",
        "144": "36rem",
        "160": "40rem",
      },

      borderRadius: {
        "button":  "0.5rem",
        "card":    "0.75rem",
        "card-lg": "1rem",
        "2xl":     "1rem",
        "3xl":     "1.5rem",
        "4xl":     "2rem",
      },

      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};
export default config;
