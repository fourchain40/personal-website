"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-none hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">
          {project.title}
        </h3>
        <div className="flex shrink-0 gap-2">
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-slate-100"
              aria-label="GitHub"
            >
              <GitFork size={16} />
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-slate-100"
              aria-label="Live site"
            >
              <ExternalLink size={16} />
            </Link>
          )}
        </div>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
