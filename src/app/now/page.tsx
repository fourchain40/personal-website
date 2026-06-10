import type { Metadata } from "next";
import FadeIn from "@/app/components/FadeIn";
import { getNowContent } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Now",
  description:
    "What I'm currently learning, building, reading, and exploring.",
};

export default async function NowPage() {
  const { contentHtml, updatedAt } = await getNowContent();

  const formatted = updatedAt
    ? new Date(updatedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <FadeIn>
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Now
          </h1>
          <p className="mt-3 text-lg text-slate-500 dark:text-slate-400">
            A snapshot of what I&apos;m currently focused on.
          </p>
          {formatted && (
            <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
              Last updated {formatted}
            </p>
          )}
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <article
          className="now-prose max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </FadeIn>
    </div>
  );
}
