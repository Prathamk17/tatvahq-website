"use client";

import { useState, useRef, useEffect, useId } from "react";
import { cn } from "@/lib/utils";

// ─── Props ───────────────────────────────────────────────────────────────────

interface FAQAccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

// ─── FAQAccordionItem ─────────────────────────────────────────────────────────

export function FAQAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  className,
}: FAQAccordionItemProps) {
  const answerId = useId();
  const answerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // Measure content height once on mount
  useEffect(() => {
    if (answerRef.current) {
      setHeight(answerRef.current.scrollHeight);
    }
  }, []);

  return (
    <div
      className={cn(
        "border-b border-faq-divider transition-colors duration-150",
        isOpen && "bg-faq-openBg rounded-lg",
        className
      )}
    >
      {/* Question button */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className={cn(
          "w-full flex items-start justify-between py-5 text-left cursor-pointer",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-faq-focusRing"
        )}
      >
        <span
          className={cn(
            "text-base font-medium leading-[1.5] pr-8 transition-colors duration-100",
            isOpen ? "text-faq-questionHover" : "text-faq-question hover:text-faq-questionHover"
          )}
        >
          {question}
        </span>

        {/* Chevron */}
        <svg
          className={cn(
            "w-5 h-5 shrink-0 ml-2 mt-0.5 transition-transform duration-200",
            isOpen ? "rotate-180 text-faq-iconHover" : "text-faq-icon"
          )}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Answer — JS-measured height animation, no max-height hack */}
      <div
        id={answerId}
        ref={answerRef}
        role="region"
        aria-hidden={!isOpen}
        style={{ height: isOpen ? height : 0 }}
        className="overflow-hidden transition-[height] duration-[250ms] ease-[ease]"
      >
        <p className="text-[15px] font-normal leading-[1.65] text-faq-answer pb-5">
          {answer}
        </p>
      </div>
    </div>
  );
}
