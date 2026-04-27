# TatvaHQ Website — Session Notes
_Last updated: 21 Apr 2025_

---

## What was built this session

### 1. Project scaffolding
- Next.js 14, App Router, TypeScript, Tailwind CSS v3
- Installed: `clsx`, `tailwind-merge`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`
- `tailwind.config.ts` content paths: `./app/**`, `./components/**`, `./lib/**/*.{js,ts}`
  — **Critical:** `./lib/**` must stay or `componentClasses` tokens won't generate CSS (learned from bug)

### 2. Token system
- `styles/tokens.css` — two layers: primitives (`--primitive-*`) → semantics (`--color-*`)
- Palette: Terracotta (primary/CTA), Teal (secondary), Warm Neutral, WhatsApp green
- All semantic tokens registered as Tailwind color utilities in `tailwind.config.ts`
- `styles/globals.css` — imports tokens.css + typography.css, then @tailwind directives
- `styles/typography.css` — reusable `.text-display`, `.text-headline`, etc. classes

### 3. lib/tokens/index.ts
- `componentClasses` object — single source of truth for all component Tailwind class strings
- 12 components: button, trustSignalPill, sectionWrapper, card, badge, input, textarea, select, label, heading, divider, spinner

### 4. UI components built (`/components/ui/`)
| Component | Notes |
|---|---|
| `Button.tsx` | primary / secondary / whatsapp variants, default / compact sizes, loading state (opacity-0 + absolute spinner — width stable), href renders as Link |
| `TrustSignalPill.tsx` | default / accent / teal variants, optional icon + href, height 28px (py-[7px]) |
| `SectionWrapper.tsx` | default / subtle / accent variants, innerClassName overrides default padding via twMerge |
| `MetricCard.tsx` | number (string) + label + context, size default(40px) / large(56px), bg-metricCard-bg |
| `FAQAccordionItem.tsx` | Radix accordion, "use client", chevron rotates, slide animation via .accordion-content class |
| `MobileCTABar.tsx` | fixed bottom z-50 h-16, hidden md:, WhatsApp + Book a call buttons flex-1 each |

### 5. Layout components (`/components/layout/`)
- `Nav.tsx` — sticky top, bg-white/90 backdrop-blur, links + "Book a Demo" black button
- `Footer.tsx` — 4-col grid (Product, Company, Legal), copyright line

### 6. App layout (`app/layout.tsx`)
- Inter font via `next/font/google`
- `body` has `pb-16 md:pb-0` for MobileCTABar clearance
- MobileCTABar rendered globally

### 7. Hero section (`/components/sections/Hero.tsx`)
- **Status: Built, renders correctly**
- Props: `headline`, `subhead`, `primaryCta`, `secondaryCta`, `trustLine`, `eyebrow?`
- Default copy loaded (Radhika, MagicBricks conversation, Hinglish)
- Desktop: `grid lg:grid-cols-[3fr_2fr] gap-12`, left text / right phone, `lg:translate-y-8` offset
- Mobile: single col, stacked, phone clipped at `h-[460px]` to tease scroll
- CTAs: Button (primary) + plain Link (secondary, `text-cta-secondary-label`)
- PhoneMockup: dark border, dynamic island, contact header with WhatsApp icon, teal-mid right bubbles, warm-neutral left bubbles

### 8. app/page.tsx
Currently renders `<Hero />` with default props only.

---

## Known bugs fixed
- **Tailwind not generating classes for componentClasses** → Fixed by adding `./lib/**/*.{js,ts}` to tailwind content paths

---

## What's NOT built yet

### Homepage sections (below Hero)
- [ ] Social proof / logo bar
- [ ] Features / How it works
- [ ] Metrics / stats strip
- [ ] Testimonials
- [ ] Pricing teaser
- [ ] FAQ (component built, section not built)
- [ ] Final CTA banner

### Product pages (all empty shells)
- [ ] `/radhika`
- [ ] `/aadhya`
- [ ] `/pricing`
- [ ] `/replace-telecaller`
- [ ] `/demo`
- [ ] `/blog` + `/blog/[slug]`
- [ ] `/case-studies`
- [ ] `/about`

### Nav / Footer
- [ ] Nav uses hardcoded Tailwind classes — should migrate to token system
- [ ] Footer uses hardcoded Tailwind classes — should migrate

### Other
- [ ] `content/homepage.ts` is empty — fill in once copy is finalised
- [ ] `content/metadata.ts` — all descriptions are empty strings
- [ ] OG image setup
- [ ] `public/fonts` is empty — add custom fonts if needed

---

## File structure reference
```
/app
  layout.tsx          ✓ done
  page.tsx            ✓ Hero rendered
  /radhika            empty shell
  /aadhya             empty shell
  /pricing            empty shell
  /replace-telecaller empty shell
  /demo               empty shell
  /blog               empty shell
    /[slug]           empty shell
  /case-studies       empty shell
  /about              empty shell
  sitemap.ts          ✓ done
  robots.ts           ✓ done

/components
  /ui
    Button.tsx          ✓
    TrustSignalPill.tsx ✓
    SectionWrapper.tsx  ✓
    MetricCard.tsx      ✓
    FAQAccordionItem.tsx ✓
    MobileCTABar.tsx    ✓
  /sections
    Hero.tsx            ✓
  /layout
    Nav.tsx             ✓
    Footer.tsx          ✓

/content
  types.ts            ✓ all interfaces defined
  homepage.ts         ⚠ empty object
  metadata.ts         ⚠ descriptions all empty

/lib
  utils.ts            ✓ cn()
  /tokens
    index.ts          ✓ componentClasses (12 components)

/styles
  tokens.css          ✓ full primitive + semantic token set
  typography.css      ✓
  globals.css         ✓ + accordion keyframes
```
