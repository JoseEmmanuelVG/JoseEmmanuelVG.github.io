import type { ProjectMeta } from "./content";

export type ProjectSort = "featured" | "newest" | "title";

export type ProjectFilters = {
  query: string;
  category: string;
  technology: string;
  projectType: string;
};

export type ProjectOptionField = "category" | "tech" | "projectType";

export function getProjectOptions(
  projects: ProjectMeta[],
  field: ProjectOptionField,
) {
  return Array.from(
    new Set(projects.flatMap((project) => project[field] ?? [])),
  ).sort((first, second) => first.localeCompare(second, "en"));
}

export function filterProjects(
  projects: ProjectMeta[],
  filters: ProjectFilters,
) {
  const query = filters.query.trim().toLocaleLowerCase("en");

  return projects.filter((project) => {
    const matchesQuery =
      !query ||
      [
        project.title,
        project.summary ?? "",
        ...(project.category ?? []),
        ...(project.tech ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase("en")
        .includes(query);
    const matchesCategory =
      filters.category === "all" ||
      project.category?.includes(filters.category) === true;
    const matchesTechnology =
      filters.technology === "all" ||
      project.tech?.includes(filters.technology) === true;
    const matchesType =
      filters.projectType === "all" ||
      project.projectType?.includes(filters.projectType) === true;

    return (
      matchesQuery && matchesCategory && matchesTechnology && matchesType
    );
  });
}

function projectDateSortKey(date?: string) {
  if (!date) return undefined;

  const period = /^(\d{4})\s*[–-]\s*(\d{4})$/.exec(date.trim());
  if (period) return Number(period[2]) * 10_000;

  const exactDate = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(date.trim());
  if (!exactDate) return undefined;

  const year = Number(exactDate[1]);
  const month = exactDate[2] ? Number(exactDate[2]) : 0;
  const day = exactDate[3] ? Number(exactDate[3]) : 0;
  if (year < 1 || (exactDate[2] && (month < 1 || month > 12))) {
    return undefined;
  }
  if (exactDate[3]) {
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth =
      [
        31,
        leapYear ? 29 : 28,
        31,
        30,
        31,
        30,
        31,
        31,
        30,
        31,
        30,
        31,
      ][month - 1] ?? 0;
    if (day < 1 || day > daysInMonth) return undefined;
  }
  return year * 10_000 + month * 100 + day;
}

function compareTitle(first: ProjectMeta, second: ProjectMeta) {
  return (
    first.title.localeCompare(second.title, "en", { sensitivity: "base" }) ||
    first.slug.localeCompare(second.slug, "en")
  );
}

function compareNewest(first: ProjectMeta, second: ProjectMeta) {
  const firstDate = projectDateSortKey(first.date);
  const secondDate = projectDateSortKey(second.date);
  if (firstDate === undefined && secondDate !== undefined) return 1;
  if (secondDate === undefined && firstDate !== undefined) return -1;
  if (firstDate !== undefined && secondDate !== undefined) {
    const difference = secondDate - firstDate;
    if (difference) return difference;
  }
  return compareTitle(first, second);
}

export function sortProjects(projects: ProjectMeta[], sort: ProjectSort) {
  return [...projects].sort((first, second) => {
    if (sort === "title") return compareTitle(first, second);
    if (sort === "newest") return compareNewest(first, second);

    const featuredDifference =
      Number(second.highlight === true) - Number(first.highlight === true);
    return featuredDifference || compareNewest(first, second);
  });
}
