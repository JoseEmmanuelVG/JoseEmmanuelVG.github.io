import Link from "next/link";
import Card from "../../../components/Card";
import JsonLd from "../../../components/JsonLd";
import CitationTools from "../../../components/publications/CitationTools";
import { professionalProfile, socialLinks } from "../../../content/profile";
import { publicationGroups } from "../../../content/publications";
import {
  createBibTeXCitation,
  createIeeeCitation,
  getPublicationMetrics,
  getPublications,
} from "../../../lib/publication-catalog";
import { createPageMetadata } from "../../../lib/seo";
import {
  getPublicationsPageStructuredData,
  isPortfolioOwner,
} from "../../../lib/structured-data";

const description =
  `Academic work by ${professionalProfile.name}, grouped by related research project and linked to original publication sources.`;

export const metadata = createPageMetadata({
  title: "Academic Research & Scientific Publications",
  description,
  pathname: "/publications",
});

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(date);
}

function PublicationTypeBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-muted-surface px-3 py-1 text-xs font-medium text-foreground">
      {children}
    </span>
  );
}

function getSourceLinks(publication: (typeof publicationGroups)[number]["pubs"][number]) {
  const candidates = [
    ...(publication.doiUrl
      ? [{ label: "DOI", href: publication.doiUrl }]
      : []),
    ...(publication.pdfUrl
      ? [{ label: "Full text (PDF)", href: publication.pdfUrl }]
      : []),
    ...(publication.links ?? []),
    ...(publication.publicationUrl
      ? [{ label: "Publication record", href: publication.publicationUrl }]
      : []),
  ];
  const seen = new Set<string>();
  return candidates.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

export default function PublicationsPage() {
  const entries = getPublications();
  const metrics = getPublicationMetrics(entries);
  const publications = entries.map(({ publication }) => publication);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Academic profile
        </p>
        <h1 className="text-page-title font-bold tracking-tight">
          Academic Research &amp; Scientific Publications
        </h1>
        <p className="text-body leading-relaxed text-muted-foreground">
          {professionalProfile.academicLabel} and {professionalProfile.engineeringLabel}.{" "}
          Research records are grouped by project and linked to their original
          sources.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            href={socialLinks.googleScholar.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            Google Scholar <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            href={socialLinks.orcid.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            ORCID <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </header>

      <dl
        aria-label="Publication overview"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          { label: "Publications", value: metrics.total },
          { label: "Research lines", value: metrics.researchLines },
          { label: "Conference papers", value: metrics.conferencePapers },
          { label: "Journal articles", value: metrics.journalArticles },
        ].map((metric) => (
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

      <div className="space-y-8">
        {publicationGroups.map((group) => {
          const groupEntries = entries.filter(
            (entry) => entry.groupId === group.id,
          );
          return (
            <section
              aria-labelledby={`research-${group.id}`}
              className="space-y-4"
              key={group.id}
            >
              <header className="space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      Research line
                    </p>
                    <h2
                      className="text-section-heading font-semibold text-foreground"
                      id={`research-${group.id}`}
                    >
                      {group.projectTitle}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      href={`/projects/${group.projectSlug}`}
                    >
                      Related project
                    </Link>
                    <a
                      className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      href={group.projectUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Original project resource
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
                {group.intro ? (
                  <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
                    {group.intro}
                  </p>
                ) : null}
                {group.explainer ? (
                  <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
                    {group.explainer}
                  </p>
                ) : null}
              </header>

              <div className="grid gap-4">
                {groupEntries.map(({ publication }) => {
                  const ieee = createIeeeCitation(publication);
                  const bibtex = createBibTeXCitation(publication);
                  const sourceLinks = getSourceLinks(publication);
                  const issueYearDiffers =
                    publication.date.slice(0, 4) !== String(publication.year);

                  return (
                    <div id={publication.id} key={publication.id}>
                      <Card>
                        <div className="flex flex-wrap items-center gap-2">
                          <PublicationTypeBadge>
                            {publication.kind}
                          </PublicationTypeBadge>
                          <time
                            className="text-sm text-muted-foreground"
                            dateTime={publication.date}
                          >
                            Date in record: {formatDate(publication.date)}
                          </time>
                          {issueYearDiffers ? (
                            <span className="text-sm text-muted-foreground">
                              Issue year: {publication.year}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-3 text-card-heading font-semibold text-foreground">
                          {publication.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {publication.venue}
                          {publication.volume
                            ? ` · Vol. ${publication.volume}`
                            : ""}
                          {publication.issue
                            ? `, Issue ${publication.issue}`
                            : ""}
                          {publication.pages
                            ? ` · pp. ${publication.pages}`
                            : ""}
                          {publication.publisher
                            ? ` · ${publication.publisher}`
                            : ""}
                          {publication.country
                            ? ` · ${publication.country}`
                            : ""}
                          {publication.location
                            ? ` · ${publication.location}`
                            : ""}
                          {publication.issn
                            ? ` · ISSN ${publication.issn}`
                            : ""}
                        </p>
                        {publication.venueNote ? (
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {publication.venueNote}
                          </p>
                        ) : null}

                        <section
                          aria-label="Authors"
                          className="mt-4"
                        >
                          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Authors
                          </h4>
                          <ul className="mt-2 space-y-1 text-sm leading-6 text-foreground">
                            {publication.contributors.map((contributor) => (
                              <li key={contributor.name}>
                                <span>{contributor.name}</span>
                                {isPortfolioOwner(contributor.name) ? (
                                  <span className="ms-2 inline-flex rounded-full bg-muted-surface px-2 py-0.5 text-xs font-semibold text-accent">
                                    Portfolio owner
                                  </span>
                                ) : null}
                                {contributor.role ? (
                                  <span className="text-muted-foreground">
                                    {" "}
                                    — {contributor.role}
                                  </span>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        </section>

                        {publication.doi ? (
                          <p className="mt-3 break-all text-sm text-muted-foreground">
                            DOI: <span className="font-mono">{publication.doi}</span>
                          </p>
                        ) : null}

                        {sourceLinks.length ? (
                          <nav
                            aria-label={`${publication.title} source links`}
                            className="mt-4 flex flex-wrap gap-2"
                          >
                            {sourceLinks.map((link) => (
                              <a
                                className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                                href={link.href}
                                key={`${link.label}-${link.href}`}
                                rel="noopener noreferrer"
                                target="_blank"
                              >
                                {link.label}
                                <span className="sr-only">
                                  {" "}
                                  (opens in a new tab)
                                </span>
                              </a>
                            ))}
                          </nav>
                        ) : null}

                        {ieee || bibtex ? (
                          <details className="mt-5 border-t border-border pt-4">
                            <summary className="cursor-pointer text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">
                              Citation formats
                            </summary>
                            <div className="mt-3 space-y-4">
                              {ieee ? (
                                <div>
                                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                    IEEE
                                  </h4>
                                  <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                                    {ieee}
                                  </p>
                                </div>
                              ) : null}
                              {bibtex ? (
                                <div>
                                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                    BibTeX
                                  </h4>
                                  <pre className="mt-1 overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-muted-surface p-3 text-xs leading-5 text-foreground">
                                    <code>{bibtex}</code>
                                  </pre>
                                </div>
                              ) : null}
                              <CitationTools ieee={ieee} bibtex={bibtex} />
                            </div>
                          </details>
                        ) : (
                          <p className="mt-4 text-sm text-muted-foreground">
                            Citation formats are unavailable because required
                            bibliographic fields are missing.
                          </p>
                        )}
                      </Card>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <JsonLd data={getPublicationsPageStructuredData(publications)} />
    </div>
  );
}
