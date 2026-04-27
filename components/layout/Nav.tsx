"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { container } from "@/lib/tokens";

// ─── Constants ────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "राधिका",   href: "/radhika" },
  { label: "आध्या",    href: "/aadhya" },
  { label: "Solutions", href: "/replace-telecaller" },
  { label: "Pricing",   href: "/pricing" },
  { label: "Blog",      href: "/blog" },
] as const;

const WHATSAPP_HREF =
  "https://wa.me/919116430391?text=Hi%20Pratham%2C%20I%20saw%20TatvaHQ%27s%20website%20and%20want%20to%20know%20more%20about%20Radhika%20for%20my%20project";

// ─── Icons ────────────────────────────────────────────────────────────────────

function HamburgerIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll detection — passive listener, cleaned up on unmount.
  // Also fires once on mount to handle mid-page loads (hash links, back navigation).
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll(); // sync initial state
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active link — exact match OR prefix match for section routes
  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const desktopLinkClass = (href: string) =>
    cn(
      "text-sm transition-colors duration-100",
      isActive(href)
        ? "font-medium text-nav-link-active"
        : "text-nav-link hover:text-nav-link-hover"
    );

  const mobileLinkClass = (href: string) =>
    cn(
      "text-2xl font-medium transition-colors duration-100",
      isActive(href) ? "text-nav-link-active" : "text-text-primary hover:text-nav-link-active"
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "transition-[background-color,border-color,box-shadow] duration-200 ease-in-out",
        scrolled
          ? "bg-nav-bg border-b border-nav-border shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className={cn(container, "flex h-16 items-center justify-between")}>

        {/* ── Logo ── */}
        <Link
          href="/"
          className="text-[17px] font-semibold tracking-tight text-text-primary shrink-0"
        >
          TatvaHQ
        </Link>

        {/* ── Desktop centre nav ── */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className={desktopLinkClass(href)}>
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop right actions ── */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-nav-link hover:text-nav-link-hover transition-colors duration-100"
          >
            WhatsApp us
          </a>
          <Button variant="primary" size="compact" href="/demo">
            Book a free call
          </Button>
        </div>

        {/* ── Mobile right actions — Book a call always visible, hamburger beside it ── */}
        <div className="flex md:hidden items-center gap-3">
          <Button variant="primary" size="compact" href="/demo">
            Book a call
          </Button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                aria-label="Open menu"
                className="flex items-center justify-center w-9 h-9 rounded-md text-text-primary hover:bg-surface-secondary transition-colors"
              >
                <HamburgerIcon />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              {/* Backdrop */}
              <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/20" />

              {/* Full-screen menu panel */}
              <Dialog.Content
                aria-label="Navigation menu"
                className="fixed inset-0 z-[100] bg-nav-bg flex flex-col overflow-y-auto focus:outline-none"
              >
                {/* Menu top bar */}
                <div className={cn(container, "flex h-16 items-center justify-between shrink-0")}>
                  <span className="text-[17px] font-semibold tracking-tight text-text-primary">
                    TatvaHQ
                  </span>
                  <Dialog.Close asChild>
                    <button
                      aria-label="Close menu"
                      className="flex items-center justify-center w-9 h-9 rounded-md text-text-primary hover:bg-surface-secondary transition-colors"
                    >
                      <XIcon />
                    </button>
                  </Dialog.Close>
                </div>

                {/* Nav links */}
                <nav
                  aria-label="Mobile navigation"
                  className={cn(container, "flex flex-col gap-1 pt-4 pb-8")}
                >
                  {NAV_LINKS.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className={cn(mobileLinkClass(href), "py-3 border-b border-border-subtle")}
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}

                  {/* WhatsApp — at bottom of link list */}
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 text-2xl font-medium text-text-primary hover:text-nav-link-active transition-colors duration-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    WhatsApp us
                  </a>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

      </div>
    </header>
  );
}
