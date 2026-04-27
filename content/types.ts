// ─── Shared primitives ───────────────────────────────────────────────────────

export interface Link {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Cta {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem extends Link {
  children?: Link[];
}

export interface NavContent {
  logo: { text: string; href: string };
  items: NavItem[];
  cta: Cta;
}

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterColumn {
  heading: string;
  links: Link[];
}

export interface FooterContent {
  logo: { text: string; href: string };
  columns: FooterColumn[];
  legal: string;
  socialLinks: Link[];
}

// ─── SEO ─────────────────────────────────────────────────────────────────────

export interface PageMeta {
  title: string;
  description: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
  };
}

// ─── Homepage ────────────────────────────────────────────────────────────────

export interface HeroSection {
  eyebrow?: string;
  headline: string;
  subheadline: string;
  ctas: Cta[];
  media?: Image;
}

export interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
}

export interface FeaturesSection {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  items: FeatureItem[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: Image;
}

export interface TestimonialsSection {
  headline: string;
  items: TestimonialItem[];
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: Cta;
  highlighted?: boolean;
}

export interface PricingSection {
  eyebrow?: string;
  headline: string;
  tiers: PricingTier[];
}

export interface HomepageContent {
  hero: HeroSection;
  features?: FeaturesSection;
  testimonials?: TestimonialsSection;
  pricing?: PricingSection;
}

// ─── Blog ────────────────────────────────────────────────────────────────────

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tags: string[];
  coverImage?: Image;
}

// ─── Case Study ──────────────────────────────────────────────────────────────

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  excerpt: string;
  results: string[];
  coverImage?: Image;
}
