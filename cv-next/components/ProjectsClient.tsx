"use client";

import { useMemo, useState } from "react";
import type { ProjectMeta } from "../lib/content";
import {
  filterProjects,
  getProjectOptions,
  sortProjects,
  type ProjectFilters as ProjectFilterState,
  type ProjectSort,
} from "../lib/project-catalog";
import ProjectFilters from "./projects/ProjectFilters";
import ProjectGrid from "./projects/ProjectGrid";

const initialFilters: ProjectFilterState = {
  query: "",
  category: "all",
  technology: "all",
  projectType: "all",
};

export default function ProjectsClient({
  projects,
}: {
  projects: ProjectMeta[];
}) {
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState<ProjectSort>("featured");

  const categories = useMemo(
    () => getProjectOptions(projects, "category"),
    [projects],
  );
  const technologies = useMemo(
    () => getProjectOptions(projects, "tech"),
    [projects],
  );
  const projectTypes = useMemo(
    () => getProjectOptions(projects, "projectType"),
    [projects],
  );
  const visibleProjects = useMemo(
    () => sortProjects(filterProjects(projects, filters), sort),
    [filters, projects, sort],
  );
  const hasActiveFilters =
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.technology !== "all" ||
    filters.projectType !== "all";

  function clearFilters() {
    setFilters(initialFilters);
  }

  return (
    <div className="space-y-6">
      <ProjectFilters
        categories={categories}
        filters={filters}
        hasActiveFilters={hasActiveFilters}
        onClear={clearFilters}
        onFiltersChange={setFilters}
        onSortChange={setSort}
        projectTypes={projectTypes}
        sort={sort}
        technologies={technologies}
      />

      <p
        aria-live="polite"
        className="text-sm text-muted-foreground"
        role="status"
      >
        Showing {visibleProjects.length} of {projects.length} projects
      </p>

      {visibleProjects.length ? (
        <ProjectGrid projects={visibleProjects} />
      ) : (
        <section
          aria-labelledby="project-empty-title"
          className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center"
        >
          <h2
            className="text-lg font-semibold text-foreground"
            id="project-empty-title"
          >
            No projects match these filters
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search or clear one or more filters.
          </p>
          <button
            className="mt-4 min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted-surface disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!hasActiveFilters}
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        </section>
      )}
    </div>
  );
}
