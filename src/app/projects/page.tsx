import type { Metadata } from "next";
import FadeIn from "@/app/components/FadeIn";
import SectionHeading from "@/app/components/SectionHeading";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built — personal projects, experiments, and tools.",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => b.year - a.year);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <FadeIn>
        <SectionHeading
          title="Projects"
          subtitle="Things I've built, explored, and experimented with."
        />
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="grid gap-4 sm:grid-cols-2">
          {sorted.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </FadeIn>
    </div>
  );
}
