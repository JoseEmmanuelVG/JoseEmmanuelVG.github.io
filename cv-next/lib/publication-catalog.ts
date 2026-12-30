import { getAllProjectMetas } from "./content";
import type { ProjectMeta } from "./content";
import {
  publicationCount,
  publicationGroups,
} from "../content/publications";
import type { Publication } from "../content/publications";

export type PublicationEntry = {
  groupId: string;
  projectSlug: string;
  projectTitle: string;
  publication: Publication;
};

export function getPublications(): PublicationEntry[] {
  validatePublicationCatalog(getAllProjectMetas());
  return publicationGroups.flatMap((group) =>
    group.pubs.map((publication) => ({
      groupId: group.id,
      projectSlug: group.projectSlug,
      projectTitle: group.projectTitle,
      publication,
    })),
  );
}

export function getPublicationMetrics(publications = getPublications()) {
  return {
    total: publications.length,
    researchLines: publicationGroups.length,
    conferencePapers: publications.filter(
      ({ publication }) => publication.kind === "Conference paper",
    ).length,
    journalArticles: publications.filter(
      ({ publication }) => publication.kind === "Journal article",
    ).length,
  };
}

export function validatePublicationCatalog(projects: ProjectMeta[]) {
  const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
  const groupById = new Map<string, (typeof publicationGroups)[number]>();
  const publicationIds = new Set<string>();
  const dois = new Set<string>();

  for (const group of publicationGroups) {
    if (groupById.has(group.id)) {
      throw new Error(`Duplicate publication group id "${group.id}".`);
    }
    groupById.set(group.id, group);

    const project = projectBySlug.get(group.projectSlug);
    if (!project) {
      throw new Error(
        `Publication group "${group.id}" references missing project "${group.projectSlug}".`,
      );
    }
    if (!project.relatedPublications?.includes(group.id)) {
      throw new Error(
        `Project "${group.projectSlug}" is missing publication group "${group.id}".`,
      );
    }

    for (const publication of group.pubs) {
      if (publicationIds.has(publication.id)) {
        throw new Error(`Duplicate publication id "${publication.id}".`);
      }
      publicationIds.add(publication.id);

      if (publication.relatedProject !== group.projectSlug) {
        throw new Error(
          `Publication "${publication.id}" does not match project "${group.projectSlug}".`,
        );
      }

      if (publication.doi) {
        const normalizedDoi = publication.doi.trim().toLowerCase();
        if (dois.has(normalizedDoi)) {
          throw new Error(`Duplicate publication DOI "${publication.doi}".`);
        }
        dois.add(normalizedDoi);
      }
    }
  }

  for (const project of projects) {
    for (const groupId of project.relatedPublications ?? []) {
      if (groupById.get(groupId)?.projectSlug !== project.slug) {
        throw new Error(
          `Project "${project.slug}" references unknown or unrelated publication group "${groupId}".`,
        );
      }
    }
  }

  if (publicationIds.size !== publicationCount) {
    throw new Error("The publication count does not match the canonical records.");
  }
}

function formatIeeeAuthor(name: string) {
  const nameParts = name.trim().split(/\s+/);
  if (nameParts.length < 2) return name;

  const familyName = nameParts.pop();
  const givenNames = nameParts.join(" ");
  const initials = givenNames
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((part) => `${part[0].toLocaleUpperCase("en")}.`)
    .join("-");
  return `${initials} ${familyName}`;
}

function formatAuthorList(authors: string[]) {
  if (authors.length < 2) return authors[0] ?? "";
  if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;
  return `${authors.slice(0, -1).join(", ")}, and ${authors.at(-1)}`;
}

function formatEventDate(publication: Publication) {
  const date = publication.eventStartDate ?? publication.date;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return String(publication.year);

  const [, year, monthString, dayString] = match;
  const monthNames = [
    "Jan.",
    "Feb.",
    "Mar.",
    "Apr.",
    "May",
    "June",
    "July",
    "Aug.",
    "Sept.",
    "Oct.",
    "Nov.",
    "Dec.",
  ];
  const month = monthNames[Number(monthString) - 1];
  if (!month) return String(publication.year);
  const day = Number(dayString);
  const endMatch = publication.eventEndDate
    ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(publication.eventEndDate)
    : undefined;

  if (endMatch && endMatch[1] === year && endMatch[2] === monthString) {
    return `${month} ${day}–${Number(endMatch[3])}, ${year}`;
  }
  return `${month} ${day}, ${year}`;
}

export function createIeeeCitation(publication: Publication) {
  if (
    !publication.title.trim() ||
    !publication.contributors.length ||
    publication.year < 1 ||
    !publication.venue
  ) {
    return undefined;
  }

  const authors = formatAuthorList(
    publication.contributors.map((contributor) =>
      formatIeeeAuthor(contributor.name),
    ),
  );
  const details =
    publication.kind === "Conference paper"
      ? [
          `in ${publication.venue}`,
          publication.location,
          formatEventDate(publication),
          publication.pages ? `pp. ${publication.pages}` : undefined,
          publication.doi ? `doi: ${publication.doi}` : undefined,
        ]
      : [
          publication.venue,
          publication.volume ? `vol. ${publication.volume}` : undefined,
          publication.issue ? `no. ${publication.issue}` : undefined,
          publication.pages ? `pp. ${publication.pages}` : undefined,
          String(publication.year),
          publication.issn ? `ISSN ${publication.issn}` : undefined,
        ];

  return `${authors}, “${publication.title},” ${details.filter(Boolean).join(", ")}.`;
}

function escapeBibTeX(value: string) {
  const replacements: Record<string, string> = {
    "\\": "\\textbackslash{}",
    "{": "\\{",
    "}": "\\}",
    "%": "\\%",
    "$": "\\$",
    "#": "\\#",
    "&": "\\&",
    "_": "\\_",
  };
  return value.replace(/[\\{}%$#&_]/g, (character) => replacements[character]);
}

export function createBibTeXCitation(publication: Publication) {
  if (
    !publication.title.trim() ||
    !publication.contributors.length ||
    publication.year < 1 ||
    !publication.venue
  ) {
    return undefined;
  }

  const isConference = publication.kind === "Conference paper";
  const url =
    publication.publicationUrl ??
    publication.doiUrl ??
    publication.pdfUrl ??
    publication.links?.[0]?.href;
  const fields: Array<[string, string | undefined]> = [
    [
      "author",
      publication.contributors.map((contributor) => contributor.name).join(" and "),
    ],
    ["title", publication.title],
    [isConference ? "booktitle" : "journal", publication.venue],
    ["year", String(publication.year)],
    ["publisher", publication.publisher],
    ["address", isConference ? publication.location : undefined],
    ["volume", publication.volume],
    ["number", publication.issue],
    ["pages", publication.pages?.replace(/[–—]/g, "--")],
    ["issn", publication.issn],
    ["doi", publication.doi],
    ["url", url],
  ];
  const entries = fields
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([field, value]) => `  ${field} = {${escapeBibTeX(value)}}`);
  const key = publication.id.replace(/[^A-Za-z0-9:_-]/g, "");
  const type = isConference ? "inproceedings" : "article";
  return `@${type}{${key},\n${entries.join(",\n")}\n}`;
}
