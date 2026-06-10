import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/app/components/FadeIn";
import SectionHeading from "@/app/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education at UVA, and my work at Appian.",
};

const interests = [
  "Artificial Intelligence",
  "Automation",
  "Enterprise Software",
  "Building Products",
  "Learning Systems",
  "Technology & Society",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <FadeIn>
        <SectionHeading
          title="About"
          subtitle="A bit about who I am and what drives me."
        />
      </FadeIn>

      <div className="space-y-12">
        {/* Headshot + intro */}
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            <div className="shrink-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                {/* Replace headshot.jpeg with your actual file when ready */}
                <Image
                  src="/headshot.jpeg"
                  alt="Naad Kundu"
                  fill
                  className="object-cover"
                  priority
                  onError={undefined}
                />
              </div>
            </div>
            <div className="space-y-4 text-slate-500 dark:text-slate-400">
              <p className="leading-relaxed">
                Hi — I&apos;m Naad. I studied Computer Science at the{" "}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  University of Virginia
                </span>{" "}
                and now work as a {" "}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Consultant at Appian
                </span>
                .
              </p>
              <p className="leading-relaxed">
                More broadly, I&apos;m fascinated by how complex systems work —
                whether that&apos;s technology, businesses, markets, human
                behavior, or society itself.
              </p>
              <p className="leading-relaxed">
                Lately I&apos;ve been spending a lot of time learning about AI
                and automation, but I&apos;m equally interested in the bigger
                questions surrounding them: how people think, make decisions,
                collaborate, and adapt to new technology.
              </p>
              <p className="leading-relaxed">
                This website is a place to share projects, ideas, and things
                I&apos;m learning along the way.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Education */}
        <FadeIn delay={0.15}>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Education
            </h2>
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    University of Virginia
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    B.A. Computer Science
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  UVA
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Current */}
        <FadeIn delay={0.2}>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Currently
            </h2>
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Appian
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Consultant — building intelligent automation
                    solutions for enterprise clients.
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-600 dark:bg-sky-950 dark:text-sky-400">
                  Now
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Interests */}
        <FadeIn delay={0.25}>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Interests
            </h2>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
