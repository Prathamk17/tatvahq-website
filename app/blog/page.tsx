import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-neutral-400">Blog — coming soon</p>
    </div>
  );
}
