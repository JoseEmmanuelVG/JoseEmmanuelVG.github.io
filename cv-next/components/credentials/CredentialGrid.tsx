import { CredentialCard } from "./CredentialCard";
import {
  groupCredentials,
  type CredentialGrouping,
  type CredentialView,
} from "../../lib/credential-catalog";
import type { Credential } from "../../lib/credential-types";

export function CredentialGrid({
  credentials,
  grouping,
  view,
}: {
  credentials: Credential[];
  grouping: CredentialGrouping;
  view: CredentialView;
}) {
  const groups = groupCredentials(credentials, grouping);

  return (
    <div className="space-y-8">
      {groups.map((group) => {
        const headingId = `credential-group-${group.key
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <section
            key={group.key}
            aria-labelledby={headingId}
            className="space-y-4"
          >
            <h2
              id={headingId}
              className="text-section-heading font-semibold text-foreground"
            >
              {group.title || "Credentials"}
            </h2>
            <ul
              className={
                view === "gallery"
                  ? "grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  : "grid grid-cols-1 gap-3"
              }
            >
              {group.credentials.map((credential) => (
                <li key={credential.id} className="min-w-0">
                  <CredentialCard credential={credential} view={view} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
