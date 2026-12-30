import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectMeta = {
  title: string;
  slug: string;
  summary?: string;
  category?: string[];
  tech?: string[];
  repo?: string;
  date?: string;
  highlight?: boolean;
  coverImage?: string;
  plannedCoverImage?: string;
  coverAlt?: string;
  gallery?: ProjectImage[];
  projectType?: string[];
  status?: string;
  role?: string;
  links?: ProjectLink[];
  relatedPublications?: string[];
};

const ROOT = process.cwd();
const PROJECTS_DIR = path.join(ROOT, "content/projects");
const PUBLIC_DIR = path.join(ROOT, "public");
const projectSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(
  record: Record<string, unknown>,
  field: string,
  slug: string,
) {
  const value = record[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Project "${slug}" requires a non-empty ${field}.`);
  }
  return value.trim();
}

function optionalString(
  record: Record<string, unknown>,
  field: string,
  slug: string,
) {
  const value = record[field];
  if (value === undefined) return undefined;
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Project "${slug}" has an invalid ${field}.`);
  }
  return value.trim();
}

function optionalStringArray(
  record: Record<string, unknown>,
  field: string,
  slug: string,
) {
  const value = record[field];
  if (value === undefined) return undefined;
  const entries = Array.isArray(value) ? value : [value];
  if (
    !entries.every(
      (entry): entry is string =>
        typeof entry === "string" && entry.trim() !== "",
    )
  ) {
    throw new Error(`Project "${slug}" has an invalid ${field} list.`);
  }
  return Array.from(new Set(entries.map((entry) => entry.trim())));
}

function assertHttpsUrl(value: string, slug: string, field: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Project "${slug}" has an invalid ${field} URL.`);
  }
  if (
    url.protocol !== "https:" ||
    !url.hostname ||
    url.username ||
    url.password
  ) {
    throw new Error(`Project "${slug}" has a disallowed ${field} URL.`);
  }
  return value;
}

function assertSafePublicPath(value: string, slug: string, field: string) {
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.includes("?") ||
    value.includes("#")
  ) {
    throw new Error(`Project "${slug}" has an unsafe ${field} path.`);
  }

  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(value);
  } catch {
    throw new Error(`Project "${slug}" has invalid encoding in ${field}.`);
  }
  if (
    decodedPath.split("/").some((segment) => segment === "." || segment === "..")
  ) {
    throw new Error(`Project "${slug}" has a traversing ${field} path.`);
  }

  const filePath = path.resolve(PUBLIC_DIR, `.${decodedPath}`);
  const relativePath = path.relative(PUBLIC_DIR, filePath);
  if (
    relativePath === "" ||
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error(`Project "${slug}" has a ${field} path outside public/.`);
  }
  return filePath;
}

function isExistingPublicFile(filePath: string, slug: string, field: string) {
  if (!fs.existsSync(filePath)) return false;

  const publicRoot = fs.realpathSync(PUBLIC_DIR);
  const resolvedFile = fs.realpathSync(filePath);
  const relativePath = path.relative(publicRoot, resolvedFile);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error(`Project "${slug}" ${field} resolves outside public/.`);
  }
  if (!fs.statSync(resolvedFile).isFile()) {
    throw new Error(`Project "${slug}" ${field} is not a file.`);
  }
  return true;
}

function resolveProjectImage(
  value: string,
  slug: string,
  field: string,
  missingIsExpected: boolean,
) {
  const filePath = assertSafePublicPath(value, slug, field);
  if (isExistingPublicFile(filePath, slug, field)) return value;
  if (!missingIsExpected) {
    console.warn(
      `[projects] Project "${slug}" ${field} was not found in public/: ${value}`,
    );
  }
  return undefined;
}

function normalizeLinks(value: unknown, slug: string): ProjectLink[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) {
    throw new Error(`Project "${slug}" has an invalid links list.`);
  }

  const links = value.map((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(`Project "${slug}" link at index ${index} must be an object.`);
    }
    const label = requiredString(entry, "label", slug);
    const href = requiredString(entry, "href", slug);
    return { label, href: assertHttpsUrl(href, slug, `links[${index}].href`) };
  });
  return links.length ? links : undefined;
}

function normalizeGallery(value: unknown, slug: string): ProjectImage[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) {
    throw new Error(`Project "${slug}" has an invalid gallery list.`);
  }

  const gallery = value.flatMap((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(
        `Project "${slug}" gallery item at index ${index} must be an object.`,
      );
    }
    const src = requiredString(entry, "src", slug);
    const alt = requiredString(entry, "alt", slug);
    const resolvedSrc = resolveProjectImage(src, slug, `gallery[${index}]`, false);
    return resolvedSrc ? [{ src: resolvedSrc, alt }] : [];
  });
  return gallery.length ? gallery : undefined;
}

export function normalizeProjectFrontmatter(
  value: unknown,
  slug: string,
): ProjectMeta {
  if (!projectSlugPattern.test(slug)) {
    throw new Error(`Project slug "${slug}" is invalid.`);
  }
  if (!isRecord(value)) {
    throw new Error(`Project "${slug}" frontmatter must be an object.`);
  }

  const frontmatterSlug = requiredString(value, "slug", slug);
  if (frontmatterSlug !== slug) {
    throw new Error(
      `Project file "${slug}.mdx" declares the mismatched slug "${frontmatterSlug}".`,
    );
  }

  const title = requiredString(value, "title", slug);
  const summary = optionalString(value, "summary", slug);
  const category = optionalStringArray(value, "category", slug);
  const tech = optionalStringArray(value, "tech", slug);
  const repo = optionalString(value, "repo", slug);
  const date = optionalString(value, "date", slug);
  const coverImageValue = optionalString(value, "coverImage", slug);
  const plannedCoverImage = optionalString(value, "plannedCoverImage", slug);
  const coverAlt = optionalString(value, "coverAlt", slug);
  const projectType = optionalStringArray(value, "projectType", slug);
  const status = optionalString(value, "status", slug);
  const role = optionalString(value, "role", slug);
  const relatedPublications = optionalStringArray(
    value,
    "relatedPublications",
    slug,
  );
  const highlight = value.highlight;

  if (highlight !== undefined && typeof highlight !== "boolean") {
    throw new Error(`Project "${slug}" has an invalid highlight value.`);
  }

  if (repo) assertHttpsUrl(repo, slug, "repo");

  const resolvedCoverImage = coverImageValue
    ? resolveProjectImage(coverImageValue, slug, "coverImage", false)
    : undefined;
  const resolvedPlannedCoverImage = plannedCoverImage
    ? resolveProjectImage(plannedCoverImage, slug, "plannedCoverImage", true)
    : undefined;
  const activeCoverImage = resolvedCoverImage ?? resolvedPlannedCoverImage;
  const gallery = normalizeGallery(value.gallery, slug);
  const links = normalizeLinks(value.links, slug);

  return {
    title,
    slug,
    ...(summary ? { summary } : {}),
    ...(category ? { category } : {}),
    ...(tech ? { tech } : {}),
    ...(repo ? { repo } : {}),
    ...(date ? { date } : {}),
    ...(highlight !== undefined ? { highlight } : {}),
    ...(activeCoverImage ? { coverImage: activeCoverImage } : {}),
    ...(plannedCoverImage ? { plannedCoverImage } : {}),
    ...(coverAlt ? { coverAlt } : {}),
    ...(gallery ? { gallery } : {}),
    ...(projectType ? { projectType } : {}),
    ...(status ? { status } : {}),
    ...(role ? { role } : {}),
    ...(links ? { links } : {}),
    ...(relatedPublications ? { relatedPublications } : {}),
  };
}

export function getProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .sort((first, second) => first.localeCompare(second, "en"));
}

export function getProjectSource(slug: string): {
  source: string;
  data: ProjectMeta;
} {
  if (!projectSlugPattern.test(slug)) {
    throw new Error(`Project slug "${slug}" is invalid.`);
  }

  const file = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf8");
  const { content, data } = matter(raw);
  return {
    source: content,
    data: normalizeProjectFrontmatter(data, slug),
  };
}

export function getAllProjectMetas(): ProjectMeta[] {
  return getProjectSlugs().map((slug) => getProjectSource(slug).data);
}
