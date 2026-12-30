"use client";

import type {
  ProjectFilters as ProjectFilterState,
  ProjectSort,
} from "../../lib/project-catalog";

type ProjectFiltersProps = {
  filters: ProjectFilterState;
  onFiltersChange: (filters: ProjectFilterState) => void;
  sort: ProjectSort;
  onSortChange: (sort: ProjectSort) => void;
  categories: string[];
  technologies: string[];
  projectTypes: string[];
  hasActiveFilters: boolean;
  onClear: () => void;
};

const controlClassName =
  "min-h-11 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

function isProjectSort(value: string): value is ProjectSort {
  return value === "featured" || value === "newest" || value === "title";
}

export default function ProjectFilters({
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  categories,
  technologies,
  projectTypes,
  hasActiveFilters,
  onClear,
}: ProjectFiltersProps) {
  return (
    <section
      aria-label="Project filters"
      className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-3">
          <label
            className="mb-1.5 block text-sm font-medium text-foreground"
            htmlFor="project-search"
          >
            Search projects
          </label>
          <input
            className={controlClassName}
            id="project-search"
            onChange={(event) =>
              onFiltersChange({ ...filters, query: event.target.value })
            }
            placeholder="Title, description, category, or technology"
            type="search"
            value={filters.query}
          />
        </div>

        {categories.length ? (
          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-foreground"
              htmlFor="project-category"
            >
              Category
            </label>
            <select
              className={controlClassName}
              id="project-category"
              onChange={(event) =>
                onFiltersChange({ ...filters, category: event.target.value })
              }
              value={filters.category}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {technologies.length ? (
          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-foreground"
              htmlFor="project-technology"
            >
              Technology
            </label>
            <select
              className={controlClassName}
              id="project-technology"
              onChange={(event) =>
                onFiltersChange({ ...filters, technology: event.target.value })
              }
              value={filters.technology}
            >
              <option value="all">All technologies</option>
              {technologies.map((technology) => (
                <option key={technology} value={technology}>
                  {technology}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {projectTypes.length ? (
          <div>
            <label
              className="mb-1.5 block text-sm font-medium text-foreground"
              htmlFor="project-type"
            >
              Project type
            </label>
            <select
              className={controlClassName}
              id="project-type"
              onChange={(event) =>
                onFiltersChange({ ...filters, projectType: event.target.value })
              }
              value={filters.projectType}
            >
              <option value="all">All project types</option>
              {projectTypes.map((projectType) => (
                <option key={projectType} value={projectType}>
                  {projectType}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-foreground"
            htmlFor="project-sort"
          >
            Sort by
          </label>
          <select
            className={controlClassName}
            id="project-sort"
            onChange={(event) => {
              if (isProjectSort(event.target.value)) {
                onSortChange(event.target.value);
              }
            }}
            value={sort}
          >
            <option value="featured">Featured first</option>
            <option value="newest">Newest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end border-t border-border pt-4">
        <button
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!hasActiveFilters}
          onClick={onClear}
          type="button"
        >
          Clear filters
        </button>
      </div>
    </section>
  );
}
