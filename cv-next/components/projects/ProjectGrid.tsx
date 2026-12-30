import ProjectCard from "./ProjectCard";
import type { ProjectMeta } from "../../lib/content";

export default function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  return (
    <div
      aria-label="Projects"
      className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3"
      role="list"
    >
      {projects.map((project) => (
        <div key={project.slug} role="listitem">
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
