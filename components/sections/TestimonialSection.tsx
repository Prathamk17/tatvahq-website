import { TestimonialBlock, TestimonialBlockProps } from "@/components/ui/TestimonialBlock";

// ─── Props ───────────────────────────────────────────────────────────────────

interface TestimonialSectionProps {
  headline: string;
  testimonials: TestimonialBlockProps[];
  note?: string;
}

// ─── TestimonialSection ───────────────────────────────────────────────────────

export function TestimonialSection({
  headline = "From developers who stopped missing weekend leads",
  testimonials = [
    {
      quote:
        "Pehle weekend pe leads aate the aur Monday ko pata chalta tha ki already kisi aur ko site visit de di. Ab Radhika handle karti hai — subah uthke dekho toh list ready hoti hai.",
      translation:
        "Earlier, leads would come on weekends and by Monday we'd find out they'd already visited someone else. Now Radhika handles it — you wake up and the list is ready.",
      name: "Real estate developer",
      role: "Jaipur — name withheld",
      initials: "RD",
      isPlaceholder: true,
    },
    {
      quote:
        "In the first month of using Radhika, our team stopped chasing weekend leads entirely. The morning summary changed how we start every day.",
      name: "Real estate developer",
      role: "Pune — name withheld",
      initials: "RD",
      isPlaceholder: true,
    },
  ],
  note = "Placeholder testimonials based on real pilot feedback. Named attribution will be added once confirmed by clients.",
}: Partial<TestimonialSectionProps> = {}) {
  const isSingle = testimonials.length === 1;

  return (
    <>

      <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25] mb-10">
        {headline}
      </h2>

      <div
        className={
          isSingle
            ? "max-w-2xl mx-auto"
            : "grid grid-cols-1 md:grid-cols-2 gap-6"
        }
      >
        {testimonials.map((t, i) => (
          <TestimonialBlock key={i} {...t} />
        ))}
      </div>

      {note && (
        <p className="text-xs text-text-tertiary mt-6 max-w-xl italic">{note}</p>
      )}

    </>
  );
}
