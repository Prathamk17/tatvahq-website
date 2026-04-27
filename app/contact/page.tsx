import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { TrustSignalPill } from "@/components/ui/TrustSignalPill";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export const metadata: Metadata = {
  title: "Contact TatvaHQ — Jaipur, Rajasthan",
  description:
    "Contact TatvaHQ. Email, WhatsApp, and address. We are based in Jaipur, Rajasthan. Pratham Khandelwal, Founder.",
};

// ─── Icons ────────────────────────────────────────────────────────────────────

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
      />
    </svg>
  );
}

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2" y="4" width="20" height="16" rx="2"
        stroke="currentColor" strokeWidth="1.5"
      />
      <path
        d="M2 8l8.293 4.879a2 2 0 002.414 0L21 8"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 2v4M16 2v4"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      {/* ── Section 1: Contact details ────────────────────────────────────── */}
      <SectionWrapper variant="default" innerClassName="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto">

          <h1 className="text-[28px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-text-primary">
            Get in touch
          </h1>
          <p className="mt-4 text-base lg:text-[18px] leading-[1.75] text-text-secondary max-w-xl">
            We are based in Jaipur. The quickest way to reach us is WhatsApp.
          </p>

          {/* Three-column contact cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            {/* Column 1: WhatsApp */}
            <div className="flex flex-col">
              <WhatsAppIcon className="w-8 h-8 text-cta-whatsapp-bg" />
              <h2 className="mt-3 text-[16px] font-medium text-text-primary">WhatsApp</h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-text-secondary grow">
                The fastest response. Pratham typically replies within a few hours.
              </p>
              <div className="mt-5">
                <Button
                  variant="whatsapp"
                  href={process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "#"}
                  className="w-full justify-center"
                >
                  Message on WhatsApp
                </Button>
                {/* TODO: Replace with actual WhatsApp number before launch */}
                <p className="mt-2 text-[14px] text-text-tertiary">+91 XXXXXXXXXX</p>
              </div>
            </div>

            {/* Column 2: Email */}
            <div className="flex flex-col">
              <EmailIcon className="w-8 h-8 text-cta-primary-bg" />
              <h2 className="mt-3 text-[16px] font-medium text-text-primary">Email</h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-text-secondary grow">
                For detailed questions, SOW requests, or partnership enquiries.
              </p>
              <div className="mt-5">
                <a
                  href="mailto:sales@tatvahq.com"
                  className="text-[16px] font-medium text-agentCard-ctaLink hover:underline"
                >
                  sales@tatvahq.com
                </a>
                <p className="mt-2 text-[13px] text-text-tertiary">We reply within 24 hours</p>
              </div>
            </div>

            {/* Column 3: Book a call */}
            <div className="flex flex-col">
              <CalendarIcon className="w-8 h-8 text-cta-primary-bg" />
              <h2 className="mt-3 text-[16px] font-medium text-text-primary">
                Book a 20-minute call
              </h2>
              <p className="mt-2 text-[14px] leading-[1.65] text-text-secondary grow">
                Walk us through your business. We&apos;ll tell you which agent fits
                and what it costs.
              </p>
              <div className="mt-5">
                <Button
                  variant="primary"
                  href="/demo"
                  className="w-full justify-center"
                >
                  Book a call →
                </Button>
                <p className="mt-2 text-[13px] text-text-tertiary">
                  Pratham takes every call. No sales team.
                </p>
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>

      {/* ── Section 2: Address and business details ───────────────────────── */}
      <SectionWrapper variant="subtle">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Left: Where we are */}
            <div>
              <h2 className="text-[20px] font-medium leading-[1.3] text-text-primary mb-5">
                Where we are
              </h2>
              <address className="not-italic text-[16px] font-normal leading-[2.0] text-text-secondary">
                TatvaHQ (Tatva Business Solutions)<br />
                Jaipur, Rajasthan<br />
                India — 302001
              </address>
              <div className="mt-5 flex flex-wrap gap-2">
                <TrustSignalPill variant="default" label="MSME registered" />
                <TrustSignalPill variant="default" label="Based in Jaipur since 2025" />
              </div>
            </div>

            {/* Right: About TatvaHQ */}
            <div>
              <h2 className="text-[20px] font-medium leading-[1.3] text-text-primary mb-5">
                About TatvaHQ
              </h2>
              <p className="text-[16px] font-normal leading-[1.75] text-text-secondary">
                TatvaHQ builds AI agents — Radhika for real estate lead
                qualification and Aadhya for D2C operations. Both agents work
                on WhatsApp, speak Hinglish, and are priced on outcomes. We are
                currently in pilot with developers in Jaipur and Pune.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-block text-[14px] font-medium text-agentCard-ctaLink hover:underline"
              >
                Read the full story →
              </Link>
            </div>

          </div>

          {/* GSTIN / Registration note — required for Meta verification */}
          <p className="mt-8 text-[13px] text-text-tertiary text-center">
            MSME Udyam Registration: UDYAM-RJ-17-0619194
          </p>

        </div>
      </SectionWrapper>
    </>
  );
}
