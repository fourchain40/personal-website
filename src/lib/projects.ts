export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: number;
}

export const projects: Project[] = [
  {
    id: "personal-website",
    title: "Personal Website",
    description:
      "This site — a clean, minimal personal website built with Next.js 14, Tailwind CSS, and framer-motion. Markdown-driven Now page, dark mode, and fast static rendering.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://naadkundu.xyz",
    featured: true,
    year: 2026,
  },
  {
    id: "ai-workflow-automation",
    title: "AI Workflow Automation",
    description:
      "Exploring how LLMs and low-code platforms can be combined to automate repetitive enterprise workflows — reducing manual effort without sacrificing visibility.",
    tags: ["AI", "Automation", "Appian"],
    featured: true,
    year: 2026,
  },
];
