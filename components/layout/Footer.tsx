import Link from "next/link";
import { container } from "@/lib/tokens";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className={`${container} py-12`}>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-base font-bold tracking-tight text-neutral-900">
              TatvaHQ
            </Link>

          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Product</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/radhika" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">राधिका</Link></li>
              <li><Link href="/aadhya" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">आध्या</Link></li>
              <li><Link href="/pricing" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Pricing</Link></li>
              <li><Link href="/replace-telecaller" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Replace Telecaller</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Blog</Link></li>
              <li><Link href="/case-studies" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Case Studies</Link></li>
              <li><Link href="/demo" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Book a Demo</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/privacy-policy" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-200 pt-6 text-xs text-neutral-400">
          © {new Date().getFullYear()} TatvaHQ. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
