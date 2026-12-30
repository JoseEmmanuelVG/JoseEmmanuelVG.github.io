import { publicationGroups } from "../../content/publications";

export default function ProjectPublications({
  relatedPublications,
}: {
  relatedPublications?: string[];
}) {
  if (!relatedPublications?.length) return null;

  const groupsById = new Map(
    publicationGroups.map((group) => [group.id, group]),
  );
  const groups = relatedPublications.map((id) => {
    const group = groupsById.get(id);
    if (!group) {
      throw new Error(`Unknown related publication group "${id}".`);
    }
    return group;
  });

  return (
    <section
      aria-labelledby="related-publications-title"
      className="space-y-5 rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <h2
        className="text-section-heading font-semibold text-foreground"
        id="related-publications-title"
      >
        Related publications
      </h2>

      {groups.map((group) => (
        <div className="space-y-4" key={group.id}>
          <h3 className="text-lg font-semibold text-foreground">
            {group.projectTitle}
          </h3>
          <ul className="space-y-4">
            {group.pubs.map((publication) => {
              const links = [
                ...(publication.doiUrl
                  ? [{ label: "DOI", href: publication.doiUrl }]
                  : []),
                ...(publication.pdfUrl
                  ? [{ label: "PDF", href: publication.pdfUrl }]
                  : []),
                ...(publication.links ?? []),
              ];
              const uniqueLinks = Array.from(
                new Map(links.map((link) => [link.href, link])).values(),
              );

              return (
                <li
                  className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                  key={`${publication.kind}-${publication.date}-${publication.title}`}
                >
                  <p className="text-xs font-medium text-muted-foreground">
                    {publication.kind}
                  </p>
                  <p className="mt-1 font-medium leading-6 text-foreground">
                    {publication.title}
                  </p>
                  {publication.venueNote ? (
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {publication.venueNote}
                    </p>
                  ) : null}
                  {publication.issn ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      ISSN {publication.issn}
                    </p>
                  ) : null}
                  {publication.contributors.length ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Contributors:
                      </span>{" "}
                      {publication.contributors
                        .map((contributor) =>
                          contributor.role
                            ? `${contributor.name} — ${contributor.role}`
                            : contributor.name,
                        )
                        .join("; ")}
                    </p>
                  ) : null}
                  <ul
                    aria-label={`Links for ${publication.title}`}
                    className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"
                  >
                    {uniqueLinks.map((link) => (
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
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
