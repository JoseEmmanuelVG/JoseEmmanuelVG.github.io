"use client";

import { useMemo, useState } from "react";
import Badge from "../Badge";
import {
  credentialYear,
  filterCredentials,
  sortCredentials,
  type CredentialFilters as CredentialFilterState,
  type CredentialGrouping,
  type CredentialSort,
  type CredentialView,
} from "../../lib/credential-catalog";
import {
  CREDENTIAL_DOMAINS,
  CREDENTIAL_TYPES,
} from "../../lib/credential-types";
import type { Credential } from "../../lib/credential-types";
import { CredentialGrid } from "./CredentialGrid";

const initialFilters: CredentialFilterState = {
  query: "",
  provider: "all",
  domain: "all",
  type: "all",
  year: "all",
};

const controlClassName =
  "min-h-11 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

function yearLabel(year: string) {
  return year === "unknown" ? "Date not available" : year;
}

export function CredentialFilters({
  credentials,
}: {
  credentials: Credential[];
}) {
  const [filters, setFilters] =
    useState<CredentialFilterState>(initialFilters);
  const [sort, setSort] = useState<CredentialSort>("featured");
  const [grouping, setGrouping] = useState<CredentialGrouping>("none");
  const [view, setView] = useState<CredentialView>("gallery");

  const providers = useMemo(
    () =>
      Array.from(new Set(credentials.map((credential) => credential.provider)))
        .sort((first, second) => first.localeCompare(second, "en")),
    [credentials],
  );
  const years = useMemo(() => {
    const availableYears = Array.from(
      new Set(credentials.map((credential) => credentialYear(credential.issued))),
    );
    return availableYears.sort((first, second) => {
      if (first === "unknown") return 1;
      if (second === "unknown") return -1;
      return second.localeCompare(first);
    });
  }, [credentials]);

  const filteredCredentials = useMemo(
    () => filterCredentials(credentials, filters),
    [credentials, filters],
  );
  const sortedCredentials = useMemo(
    () => sortCredentials(filteredCredentials, sort),
    [filteredCredentials, sort],
  );
  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) =>
      key === "query" ? value.trim() !== "" : value !== "all",
  );

  function clearFilters() {
    setFilters(initialFilters);
  }

  return (
    <div className="space-y-6">
      <section
        aria-label="Credential filters"
        className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="credential-search"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Search credentials
            </label>
            <input
              id="credential-search"
              type="search"
              value={filters.query}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  query: event.target.value,
                }))
              }
              placeholder="Title, issuer, domain, or skills"
              className={controlClassName}
            />
          </div>

          <div>
            <label
              htmlFor="credential-provider"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Provider
            </label>
            <select
              id="credential-provider"
              value={filters.provider}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  provider: event.target.value,
                }))
              }
              className={controlClassName}
            >
              <option value="all">All providers</option>
              {providers.map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="credential-domain"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Domain
            </label>
            <select
              id="credential-domain"
              value={filters.domain}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  domain: event.target.value,
                }))
              }
              className={controlClassName}
            >
              <option value="all">All domains</option>
              {CREDENTIAL_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="credential-type"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Credential type
            </label>
            <select
              id="credential-type"
              value={filters.type}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  type: event.target.value,
                }))
              }
              className={controlClassName}
            >
              <option value="all">All types</option>
              {CREDENTIAL_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
              {credentials.some((credential) => !credential.credentialType) ? (
                <option value="unspecified">Type not specified</option>
              ) : null}
            </select>
          </div>

          <div>
            <label
              htmlFor="credential-year"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Year
            </label>
            <select
              id="credential-year"
              value={filters.year}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  year: event.target.value,
                }))
              }
              className={controlClassName}
            >
              <option value="all">All years</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {yearLabel(year)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="credential-sort"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Sort by
            </label>
            <select
              id="credential-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as CredentialSort)
              }
              className={controlClassName}
            >
              <option value="featured">Featured first</option>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="credential-grouping"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Group by
            </label>
            <select
              id="credential-grouping"
              value={grouping}
              onChange={(event) =>
                setGrouping(event.target.value as CredentialGrouping)
              }
              className={controlClassName}
            >
              <option value="none">None</option>
              <option value="provider">Provider</option>
              <option value="year">Year</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-foreground">
              View
            </span>
            <div className="flex gap-2" role="group" aria-label="Credential view">
              <button
                type="button"
                aria-pressed={view === "gallery"}
                onClick={() => setView("gallery")}
                className={`min-h-11 rounded-full border border-border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  view === "gallery"
                    ? "bg-foreground text-background"
                    : "bg-surface text-foreground hover:bg-muted-surface"
                }`}
              >
                Gallery
              </button>
              <button
                type="button"
                aria-pressed={view === "compact"}
                onClick={() => setView("compact")}
                className={`min-h-11 rounded-full border border-border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  view === "compact"
                    ? "bg-foreground text-background"
                    : "bg-surface text-foreground hover:bg-muted-surface"
                }`}
              >
                Compact
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear filters
          </button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          Showing {sortedCredentials.length} of {credentials.length} credentials
        </p>
        <Badge variant="muted">
          {new Set(sortedCredentials.flatMap((credential) => credential.domains)).size}{" "}
          matching domains
        </Badge>
      </div>

      {sortedCredentials.length ? (
        <CredentialGrid
          credentials={sortedCredentials}
          grouping={grouping}
          view={view}
        />
      ) : (
        <section
          aria-labelledby="credential-empty-title"
          className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center"
        >
          <h2
            id="credential-empty-title"
            className="text-lg font-semibold text-foreground"
          >
            No credentials match these filters
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Try changing your search or clearing one or more filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="mt-4 min-h-11 rounded-lg border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear filters
          </button>
        </section>
      )}
    </div>
  );
}
