import Link from "next/link";
import Badge from "../Badge";
import Card from "../Card";
import ProjectArtwork from "./ProjectArtwork";
import type { ProjectMeta } from "../../lib/content";

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  const categories = project.category ?? [];
  const technologies = project.tech ?? [];

  return (
    <Card
      className="flex h-full flex-col overflow-hidden"
      variant="interactive"
    >
      <ProjectArtwork
        src={project.coverImage}
        alt={project.coverAlt ?? `${project.title} project cover`}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="-mx-5 -mt-5 mb-4 rounded-t-card"
      />

      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-card-heading font-semibold text-foreground">
          {project.title}
        </h2>
        {project.highlight ? <Badge variant="accent">Featured</Badge> : null}
      </div>

      {project.summary ? (
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {project.summary}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {categories.slice(0, 2).map((category) => (
          <Badge key={category}>{category}</Badge>
        ))}
        {categories.length > 2 ? (
          <Badge variant="muted">+{categories.length - 2} categories</Badge>
        ) : null}
        {project.projectType?.[0] ? (
          <Badge variant="muted">{project.projectType[0]}</Badge>
        ) : null}
      </div>

      {technologies.length ? (
        <div
          aria-label="Technologies"
          className="mt-3 flex flex-wrap gap-2"
        >
          {technologies.slice(0, 3).map((technology) => (
            <Badge key={technology} variant="muted">
              {technology}
            </Badge>
          ))}
          {technologies.length > 3 ? (
            <Badge variant="muted">+{technologies.length - 3}</Badge>
          ) : null}
        </div>
      ) : null}

      {project.date ? (
        <p className="mt-3 text-xs text-muted-foreground">{project.date}</p>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-sm font-semibold">
        <Link
          className="text-accent underline-offset-4 hover:underline"
          href={`/projects/${project.slug}`}
        >
          View project
        </Link>
        {project.repo ? (
          <a
            className="text-foreground underline-offset-4 hover:underline"
            href={project.repo}
            rel="noopener noreferrer"
            target="_blank"
          >
            Repository
          </a>
        ) : null}
      </div>
    </Card>
  );
}
