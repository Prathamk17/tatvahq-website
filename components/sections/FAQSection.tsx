"use client";

import { useState } from "react";
import { FAQAccordionItem } from "@/components/ui/FAQAccordionItem";

// ─── Props ───────────────────────────────────────────────────────────────────

interface FAQSectionProps {
  headline: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
  maxWidth?: string;
}

// ─── FAQSection ───────────────────────────────────────────────────────────────

export function FAQSection({
  headline = "Frequently asked",
  items = [
    {
      question: "Is there a setup fee?",
      answer:
        "No. Configuration, onboarding, and the pilot deployment are included. You start paying only when Radhika starts delivering qualified leads — not before.",
    },
    {
      question: "What if Radhika says something wrong to a lead?",
      answer:
        "Radhika is trained on real Indian real estate qualification conversations. Her scripts are reviewed before go-live and you define the qualification criteria. Every call is recorded. If something goes wrong in the pilot, we fix it before you pay a rupee.",
    },
    {
      question: "Can I set my own qualification criteria?",
      answer:
        "Yes — and we insist on it. Before going live, we ask for your ideal buyer profile: budget range, configuration (1BHK/2BHK/3BHK), self-use vs investment, buying timeline. Radhika qualifies against your criteria, not a generic template.",
    },
    {
      question: "How long before I see results?",
      answer:
        "Most developers see Radhika handling live leads within 7 days of onboarding. The first qualified lead summary typically arrives within the first 48–72 hours of going live, depending on your lead volume.",
    },
    {
      question: "Can I run Radhika alongside my existing telecaller team?",
      answer:
        "Yes — and many clients start this way. Radhika handles overnight and weekend leads. The existing team handles daytime calls. After the first month, clients typically have enough data to decide how they want to split the work going forward.",
    },
  ],
  maxWidth = "max-w-2xl",
}: Partial<FAQSectionProps> = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={`${maxWidth} mx-auto`}>

        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
          {headline}
        </h2>

        <div>
          {items.map((item, index) => (
            <FAQAccordionItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>

      </div>
  );
}
