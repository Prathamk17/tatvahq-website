import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog Post" };

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-neutral-400">Blog post: {params.slug} — coming soon</p>
    </div>
  );
}
