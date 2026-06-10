"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";

const icons = { mail: Mail, external: ExternalLink };

interface ContactCardProps {
  icon: keyof typeof icons;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export default function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
}: ContactCardProps) {
  const Icon = icons[icon];

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: "easeOut" }}>
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group flex items-center gap-5 rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-slate-700">
          <Icon size={20} strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {label}
          </p>
          <p className="mt-0.5 text-sm font-medium text-slate-900 transition-colors group-hover:text-sky-600 dark:text-slate-100 dark:group-hover:text-sky-400">
            {value}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
