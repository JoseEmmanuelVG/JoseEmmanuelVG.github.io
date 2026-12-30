import { publicationGroups } from "../content/publications";
import {
  professionalProfile,
  socialLinks,
} from "../content/profile";
import type { ProjectMeta } from "./content";
import {
  canonicalUrl,
  PERSON_ID,
  SITE_NAME,
  SITE_TITLE,
  WEBSITE_ID,
  resolveOptionalPublicImage,
} from "./seo";
import type { Publication } from "../content/publications";

const schemaContext = "https://schema.org";

function portfolioOwnerNameKey(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function isPortfolioOwner(name: string) {
  return (
    portfolioOwnerNameKey(name) ===
    portfolioOwnerNameKey(professionalProfile.name)
  );
}

export function getIdentityStructuredData() {
  const profileImage = resolveOptionalPublicImage(
    professionalProfile.imageSrc,
    `${professionalProfile.name} portrait`,
  );
  const sameAs = [
    socialLinks.github.href,
    socialLinks.linkedIn.href,
    socialLinks.googleScholar.href,
    socialLinks.orcid.href,
  ];

  return {
    "@context": schemaContext,
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: professionalProfile.name,
        url: canonicalUrl("/"),
        description: professionalProfile.professionalDescription,
        jobTitle: professionalProfile.currentRole,
        worksFor: {
          "@type": "Organization",
          name: professionalProfile.currentCompany,
        },
        knowsAbout: professionalProfile.specializations,
        sameAs,
        ...(profileImage ? { image: profileImage.url } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: canonicalUrl("/"),
        name: SITE_NAME,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

export function getProfilePageStructuredData() {
  return {
    "@context": schemaContext,
    "@type": "ProfilePage",
    "@id": canonicalUrl("/"),
    url: canonicalUrl("/"),
    name: SITE_TITLE,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

function getPublicationUrl(publication: Publication) {
  return (
    publication.publicationUrl ??
    publication.doiUrl ??
    publication.pdfUrl ??
    publication.links?.[0]?.href
  );
}

export function getScholarlyArticleStructuredData(
  publication: Publication,
) {
  const author = publication.contributors.map((contributor) =>
    isPortfolioOwner(contributor.name)
      ? { "@id": PERSON_ID }
      : { "@type": "Person", name: contributor.name },
  );
  const group = publicationGroups.find((candidate) =>
    candidate.pubs.some((item) => item.id === publication.id),
  );
  const projectUrl = group?.projectSlug
    ? canonicalUrl(`/projects/${group.projectSlug}`)
    : undefined;
  const periodical =
    publication.kind === "Journal article" && publication.venue
      ? {
          "@type": "Periodical",
          name: publication.venue,
          ...(publication.issn ? { issn: publication.issn } : {}),
        }
      : undefined;
  const publicationIssue =
    periodical && publication.issue
      ? {
          "@type": "PublicationIssue",
          issueNumber: publication.issue,
          isPartOf: periodical,
        }
      : periodical;
  const publicationVolume =
    publicationIssue && publication.volume
      ? {
          "@type": "PublicationVolume",
          volumeNumber: publication.volume,
          isPartOf: publicationIssue,
        }
      : publicationIssue;
  const dateYear = /^\d{4}/.exec(publication.date)?.[0];
  const datePublished =
    dateYear === String(publication.year)
      ? publication.date
      : String(publication.year);

  return {
    "@type": "ScholarlyArticle",
    "@id": canonicalUrl(`/publications#${publication.id}`),
    headline: publication.title,
    ...(getPublicationUrl(publication)
      ? { url: getPublicationUrl(publication) }
      : {}),
    author,
    datePublished,
    inLanguage: "en",
    ...(publication.publisher
      ? {
          publisher: {
            "@type": "Organization",
            name: publication.publisher,
          },
        }
      : {}),
    ...(publicationVolume ? { isPartOf: publicationVolume } : {}),
    ...(publication.pages ? { pagination: publication.pages } : {}),
    ...(publication.doi
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "DOI",
            value: publication.doi,
          },
        }
      : {}),
    ...(projectUrl
      ? { isRelatedTo: { "@id": `${projectUrl}#project` } }
      : {}),
  };
}

export function getPublicationsPageStructuredData(
  publications: Publication[],
) {
  const articles = publications.map(getScholarlyArticleStructuredData);
  return {
    "@context": schemaContext,
    "@type": "CollectionPage",
    "@id": canonicalUrl("/publications"),
    url: canonicalUrl("/publications"),
    name: "Academic Research & Scientific Publications",
    description:
      "Scientific research grouped by project, with bibliographic records linked to their original sources.",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: article,
      })),
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", url: canonicalUrl("/") },
        { name: "Publications", url: canonicalUrl("/publications") },
      ].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    },
  };
}

export function getProjectsPageStructuredData(projects: ProjectMeta[]) {
  const projectItems = projects.map((project, index) => {
    const url = canonicalUrl(`/projects/${project.slug}`);
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        url,
        ...(project.summary ? { description: project.summary } : {}),
      },
    };
  });

  return {
    "@context": schemaContext,
    "@type": "CollectionPage",
    "@id": canonicalUrl("/projects"),
    url: canonicalUrl("/projects"),
    name: "Selected Projects",
    description:
      "A selection of research, engineering, and product projects.",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projectItems.length,
      itemListElement: projectItems,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", url: canonicalUrl("/") },
        { name: "Projects", url: canonicalUrl("/projects") },
      ].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    },
  };
}

export function getProjectStructuredData(project: ProjectMeta) {
  const relatedArticles = publicationGroups
    .filter((group) => project.relatedPublications?.includes(group.id))
    .flatMap((group) => group.pubs)
    .map((publication) => ({
      "@id": canonicalUrl(`/publications#${publication.id}`),
    }));
  const projectUrl = canonicalUrl(`/projects/${project.slug}`);
  const projectImage = resolveOptionalPublicImage(
    project.coverImage,
    project.coverAlt ?? `${project.title} project cover`,
  );

  return {
    "@context": schemaContext,
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#project`,
        name: project.title,
        url: projectUrl,
        inLanguage: "en",
        ...(project.summary ? { description: project.summary } : {}),
        ...(project.category?.length ? { genre: project.category } : {}),
        ...(project.tech?.length ? { keywords: project.tech.join(", ") } : {}),
        ...(project.date ? { temporalCoverage: project.date } : {}),
        ...(projectImage ? { image: projectImage.url } : {}),
        ...(relatedArticles.length ? { hasPart: relatedArticles } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", url: canonicalUrl("/") },
          { name: "Projects", url: canonicalUrl("/projects") },
          { name: project.title, url: projectUrl },
        ].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      },
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    const escapes: Record<string, string> = {
      "<": "\\u003c",
      ">": "\\u003e",
      "&": "\\u0026",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029",
    };
    return escapes[character];
  });
}
