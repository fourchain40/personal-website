import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-800/60">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Naad Kundu
        </p>
        <div className="flex gap-5 text-sm text-slate-400 dark:text-slate-500">
          <Link
            href="/about"
            className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          >
            About
          </Link>
          <Link
            href="/projects"
            className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          >
            Projects
          </Link>
          <Link
            href="/now"
            className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          >
            Now
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
