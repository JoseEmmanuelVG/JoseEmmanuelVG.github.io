import JsonLd from "../../../components/JsonLd";
import ProjectsClient from "../../../components/ProjectsClient";
import { professionalProfile } from "../../../content/profile";
import { createPageMetadata } from "../../../lib/seo";
import { getProjectsPageStructuredData } from "../../../lib/structured-data";
import { getProjectOptions } from "../../../lib/project-catalog";
import { getAllProjectMetas } from "../../../lib/content";

export const metadata = createPageMetadata({
  title: "Projects",
  description: `Selected research, academic, and independent projects by ${professionalProfile.name}.`,
  pathname: "/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjectMetas();
  const metrics = [
    { label: "Projects", value: projects.length },
    { label: "Categories", value: getProjectOptions(projects, "category").length },
    {
      label: "Technologies",
      value: getProjectOptions(projects, "tech").length,
    },
    {
      label: "Project types",
      value: getProjectOptions(projects, "projectType").length,
    },
  ].filter((metric) => metric.value > 0);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Selected work
        </p>
        <h1 className="text-page-title font-bold tracking-tight">
          Selected Projects
        </h1>
        <p className="max-w-2xl text-body leading-relaxed text-muted-foreground">
          A selection of research, engineering, and product explorations across
          data, healthcare, fintech, and robotics.
        </p>
      </header>

      <dl
        aria-label="Project collection overview"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {metrics.map((metric) => (
          <div
            className="rounded-xl border border-border bg-surface px-4 py-3"
            key={metric.label}
          >
            <dt className="text-xs font-medium text-muted-foreground">
              {metric.label}
            </dt>
            <dd className="mt-1 text-xl font-semibold text-foreground">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      <ProjectsClient projects={projects} />
      <JsonLd data={getProjectsPageStructuredData(projects)} />
    </div>
  );
}
