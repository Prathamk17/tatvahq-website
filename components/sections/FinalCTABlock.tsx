import { Button } from "@/components/ui/Button";
import { TrustSignalPill } from "@/components/ui/TrustSignalPill";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

// ─── Props ───────────────────────────────────────────────────────────────────

interface FinalCTABlockProps {
  headline: string;
  subhead: string;
  primaryCta: {
    label: string;
    href: string;
  };
  whatsappCta: {
    label: string;
    href: string;
  };
  trustPills: string[];
}

// ─── FinalCTABlock ────────────────────────────────────────────────────────────

export function FinalCTABlock({
  headline = "Twenty minutes. We'll tell you exactly what Radhika costs for your project.",
  subhead = "Tell us your lead volume and what you are currently spending on follow-up. We will give you a number — and if it does not make sense for your business, we will tell you that too.",
  primaryCta = {
    label: "Book the free 20-minute call →",
    href: "/demo",
  },
  whatsappCta = {
    label: "Or WhatsApp Pratham directly",
    href: "https://wa.me/919116430391?text=Hi%20Pratham%2C%20I%20saw%20TatvaHQ%27s%20website%20and%20want%20to%20know%20more%20about%20Radhika%20for%20my%20project",
  },
  trustPills = [
    "No pitch",
    "No monthly commitment to start",
    "No developer required",
  ],
}: Partial<FinalCTABlockProps> = {}) {
  return (
    <SectionWrapper variant="accent">
      <div className="max-w-xl mx-auto text-center">

        {/* Headline */}
        <h2 className="text-[20px] lg:text-[24px] font-medium text-text-primary leading-[1.3] mb-4">
          {headline}
        </h2>

        {/* Subhead */}
        <p className="text-base font-normal leading-[1.65] text-text-secondary max-w-lg mx-auto mb-8">
          {subhead}
        </p>

        {/* Primary CTA */}
        <div className="mb-4">
          <Button
            variant="primary"
            href={primaryCta.href}
            className="w-full sm:w-auto justify-center"
          >
            {primaryCta.label}
          </Button>
        </div>

        {/* WhatsApp text link */}
        <div className="mb-6">
          <a
            href={whatsappCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-agentCard-ctaLink hover:underline"
          >
            {whatsappCta.label}
          </a>
        </div>

        {/* Trust pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {trustPills.map((pill, i) => (
            <TrustSignalPill key={i} variant="default" label={pill} />
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}
