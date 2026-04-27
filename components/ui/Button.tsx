"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { componentClasses } from "@/lib/tokens";

interface ButtonProps {
  variant?: "primary" | "secondary" | "whatsapp";
  size?: "default" | "compact";
  loading?: boolean;
  disabled?: boolean;
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { spinner } = componentClasses;
  return (
    <svg
      className={cn("absolute inset-0 m-auto", spinner.base, spinner[size])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "default",
  loading = false,
  disabled = false,
  href,
  children,
  className,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const { button } = componentClasses;

  const classes = cn(
    button.base,
    button.variants[variant],
    button.sizes[size],
    loading && "cursor-wait",
    className
  );

  const inner = (
    <>
      <span className={cn("inline-flex items-center gap-2", loading && "opacity-0")}>
        {children}
      </span>
      {loading && <Spinner size={size === "compact" ? "sm" : "md"} />}
    </>
  );

  if (href) {
    const isDisabled = disabled || loading;
    return (
      <Link
        href={isDisabled ? "#" : href}
        className={cn(classes, isDisabled && "pointer-events-none opacity-60")}
        aria-label={ariaLabel}
        aria-disabled={isDisabled}
        tabIndex={isDisabled ? -1 : undefined}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      type="button"
    >
      {inner}
    </button>
  );
}
