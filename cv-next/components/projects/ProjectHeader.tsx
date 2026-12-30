import Link from "next/link";
import Badge from "../Badge";
import ProjectArtwork from "./ProjectArtwork";
import type { ProjectLink, ProjectMeta } from "../../lib/content";

function uniqueProjectLinks(project: ProjectMeta): ProjectLink[] {
  const links = [
    ...(project.repo ? [{ label: "Repository", href: project.repo }] : []),
    ...(project.links ?? []),
  ];
  return Array.from(new Map(links.map((link) => [link.href, link])).values());
}

export default function ProjectHeader({ project }: { project: ProjectMeta }) {
  const links = uniqueProjectLinks(project);

  return (
    <header className="space-y-6">
      <nav aria-label="Breadcrumb">
        <Link
          className="min-h-11 inline-flex items-center text-sm font-semibold text-accent underline-offset-4 hover:underline"
          href="/projects"
        >
          ← Back to Projects
        </Link>
      </nav>

      <div
        className={`grid gap-8 ${
          project.coverImage
            ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] lg:items-start"
            : ""
        }`}
      >
        <div className="space-y-5">
          <div className="space-y-3">
            {project.highlight ? (
              <Badge variant="accent">Featured project</Badge>
            ) : null}
            <h1 className="text-page-title font-bold tracking-tight">
              {project.title}
            </h1>
            {project.summary ? (
              <p className="max-w-3xl text-lg leading-7 text-muted-foreground">
                {project.summary}
              </p>
            ) : null}
          </div>

          {project.category?.length ? (
            <ul
              aria-label="Project categories"
              className="flex flex-wrap gap-2"
            >
              {project.category.map((category) => (
                <li key={category}>
                  <Badge>{category}</Badge>
                </li>
              ))}
            </ul>
          ) : null}

          {project.tech?.length ? (
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-foreground">
                Technologies
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <li key={technology}>
                    <Badge variant="muted">{technology}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.projectType?.length ||
          project.date ||
          project.role ||
          project.status ? (
            <dl className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {project.projectType?.length ? (
                <div>
                  <dt className="font-medium text-muted-foreground">
                    Project type
                  </dt>
                  <dd className="mt-0.5 text-foreground">
                    {project.projectType.join(", ")}
                  </dd>
                </div>
              ) : null}
              {project.date ? (
                <div>
                  <dt className="font-medium text-muted-foreground">
                    Period
                  </dt>
                  <dd className="mt-0.5 text-foreground">{project.date}</dd>
                </div>
              ) : null}
              {project.role ? (
                <div>
                  <dt className="font-medium text-muted-foreground">Role</dt>
                  <dd className="mt-0.5 text-foreground">{project.role}</dd>
                </div>
              ) : null}
              {project.status ? (
                <div>
                  <dt className="font-medium text-muted-foreground">Status</dt>
                  <dd className="mt-0.5 text-foreground">{project.status}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          {links.length ? (
            <ul
              aria-label="Public project links"
              className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"
            >
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-accent underline-offset-4 hover:underline"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {project.coverImage ? (
          <ProjectArtwork
            alt={project.coverAlt ?? `${project.title} project cover`}
            sizes="(max-width: 1024px) 100vw, 40vw"
            src={project.coverImage}
            className="rounded-2xl border border-border"
          />
        ) : null}
      </div>
    </header>
  );
}
