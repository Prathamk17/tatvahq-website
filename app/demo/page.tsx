import type { Metadata } from "next";

export const metadata: Metadata = { title: "Book a Demo" };

export default function DemoPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-neutral-400">Book a Demo — coming soon</p>
    </div>
  );
}
