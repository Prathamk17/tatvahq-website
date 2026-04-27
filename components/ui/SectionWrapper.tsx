import { cn } from "@/lib/utils";
import { componentClasses } from "@/lib/tokens";

interface SectionWrapperProps {
  variant?: "default" | "subtle" | "accent";
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
}

export function SectionWrapper({
  variant = "default",
  children,
  className,
  innerClassName,
  id,
}: SectionWrapperProps) {
  const { sectionWrapper } = componentClasses;

  return (
    <section
      id={id}
      className={cn(sectionWrapper.outer, sectionWrapper.variants[variant], className)}
    >
      <div className={cn(sectionWrapper.inner, innerClassName)}>
        {children}
      </div>
    </section>
  );
}
