import Link from "next/link";
import { ArrowRight, BookOpen, Hammer, Zap } from "lucide-react";
import FadeIn, { HeroStagger, HeroItem } from "@/app/components/FadeIn";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      {/* Hero — each element staggers in */}
      <HeroStagger className="mb-20">
        <HeroItem>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            Naad Kundu
          </h1>
        </HeroItem>
        <HeroItem>
          <p className="mt-4 text-xl font-medium text-sky-600 dark:text-sky-400">
            Consultant at Appian
          </p>
        </HeroItem>
        <HeroItem>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">
            I work at the intersection of enterprise software and AI. UVA Computer
            Science grad, curious about how technology changes the way people work
            and build things.
          </p>
        </HeroItem>
        <HeroItem>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
            >
              View Projects
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              About Me
            </Link>
          </div>
        </HeroItem>
      </HeroStagger>

      {/* Featured Projects */}
      <FadeIn delay={0.1} className="mb-20">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          >
            All projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </FadeIn>

      {/* Quick links */}
      <FadeIn delay={0.2}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            href="/now"
            className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-slate-700"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Zap size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Now
              </p>
              <p className="text-xs text-slate-400">What I&apos;m up to</p>
            </div>
          </Link>
          <Link
            href="/about"
            className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-slate-700"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <BookOpen size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                About
              </p>
              <p className="text-xs text-slate-400">Background & interests</p>
            </div>
          </Link>
          <Link
            href="/projects"
            className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-slate-700"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Hammer size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Projects
              </p>
              <p className="text-xs text-slate-400">Things I&apos;ve built</p>
            </div>
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
