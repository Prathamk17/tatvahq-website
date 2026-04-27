import { cn } from "@/lib/utils";

// ─── Props ───────────────────────────────────────────────────────────────────

export interface TestimonialBlockProps {
  quote: string;
  translation?: string;
  name: string;
  role: string;
  initials: string;
  isPlaceholder?: boolean;
  className?: string;
}

// ─── TestimonialBlock ─────────────────────────────────────────────────────────

export function TestimonialBlock({
  quote,
  translation,
  name,
  role,
  initials,
  isPlaceholder = false,
  className,
}: TestimonialBlockProps) {
  return (
    <div className={cn("rounded-2xl bg-testimonial-bg flex flex-col gap-6 p-6 md:p-10", className)}>

      {/* Quote area */}
      <div>
        {/* Decorative opening quote mark */}
        <p
          aria-hidden="true"
          className="text-[64px] font-normal leading-none text-testimonial-quoteMark mb-2 select-none"
        >
          &ldquo;
        </p>

        {/* Quote text */}
        <blockquote className="text-[18px] font-normal leading-[1.7] text-testimonial-quote">
          {quote}
        </blockquote>

        {/* Translation */}
        {translation && (
          <p className="text-[14px] italic font-normal text-testimonial-translation mt-3">
            In English: {translation}
          </p>
        )}
      </div>

      {/* Attribution */}
      <div className="flex flex-col gap-1">
        {/* Placeholder label — remove before launch */}
        {isPlaceholder && (
          <p className="text-[10px] italic text-text-tertiary mb-1">
            [Awaiting named confirmation]
          </p>
        )}

        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-testimonial-avatarBg flex items-center justify-center shrink-0">
            <span className="text-[14px] font-medium text-testimonial-initials">
              {initials}
            </span>
          </div>

          {/* Name + role */}
          <div className="flex flex-col gap-0.5">
            <p className="text-[14px] font-medium text-testimonial-name">{name}</p>
            <p className="text-[13px] font-normal text-testimonial-role">{role}</p>
          </div>
        </div>
      </div>

    </div>
  );
}
