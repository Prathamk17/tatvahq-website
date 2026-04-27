import Link from "next/link";
import { cn } from "@/lib/utils";
import { componentClasses } from "@/lib/tokens";

interface TrustSignalPillProps {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  variant?: "default" | "accent" | "teal";
  className?: string;
}

export function TrustSignalPill({
  label,
  icon,
  href,
  variant = "default",
  className,
}: TrustSignalPillProps) {
  const { trustSignalPill } = componentClasses;

  const classes = cn(
    trustSignalPill.base,
    trustSignalPill[variant],
    className
  );

  const inner = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn(classes, "hover:opacity-80 transition-opacity")}>
        {inner}
      </Link>
    );
  }

  return <span className={classes}>{inner}</span>;
}
