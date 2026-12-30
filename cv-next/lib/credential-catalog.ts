import type { Credential } from "./credential-types";

export type CredentialFilters = {
  query: string;
  provider: string;
  domain: string;
  type: string;
  year: string;
};

export type CredentialSort = "featured" | "newest" | "oldest" | "title";
export type CredentialGrouping = "none" | "provider" | "year";
export type CredentialView = "gallery" | "compact";

export type CredentialGroup = {
  key: string;
  title: string;
  credentials: Credential[];
};

export function credentialYear(issued?: string) {
  return issued?.slice(0, 4) ?? "unknown";
}

function compareTitle(first: Credential, second: Credential) {
  return (
    first.title.localeCompare(second.title, "en", { sensitivity: "base" }) ||
    first.id.localeCompare(second.id)
  );
}

function compareNewest(first: Credential, second: Credential) {
  if (!first.issued) return second.issued ? 1 : 0;
  if (!second.issued) return -1;
  return second.issued.localeCompare(first.issued) || compareTitle(first, second);
}

function compareOldest(first: Credential, second: Credential) {
  if (!first.issued) return second.issued ? 1 : 0;
  if (!second.issued) return -1;
  return first.issued.localeCompare(second.issued) || compareTitle(first, second);
}

export function filterCredentials(
  credentials: Credential[],
  filters: CredentialFilters,
) {
  const query = filters.query.trim().toLocaleLowerCase();

  return credentials.filter((credential) => {
    if (filters.provider !== "all" && credential.provider !== filters.provider) {
      return false;
    }
    if (
      filters.domain !== "all" &&
      !credential.domains.some((domain) => domain === filters.domain)
    ) {
      return false;
    }
    if (
      filters.type === "unspecified" &&
      credential.credentialType !== undefined
    ) {
      return false;
    }
    if (
      filters.type !== "all" &&
      filters.type !== "unspecified" &&
      credential.credentialType !== filters.type
    ) {
      return false;
    }
    if (
      filters.year !== "all" &&
      credentialYear(credential.issued) !== filters.year
    ) {
      return false;
    }
    if (!query) return true;

    const searchable = [
      credential.title,
      credential.issuer,
      credential.provider,
      credential.ecosystem,
      credential.description,
      ...credential.domains,
      ...credential.tags,
      ...(credential.skills ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();

    return searchable.includes(query);
  });
}

export function sortCredentials(
  credentials: Credential[],
  sort: CredentialSort,
) {
  const sorted = [...credentials];
  switch (sort) {
    case "featured":
      return sorted.sort(
        (first, second) =>
          Number(second.featured) - Number(first.featured) ||
          compareNewest(first, second),
      );
    case "newest":
      return sorted.sort(compareNewest);
    case "oldest":
      return sorted.sort(compareOldest);
    case "title":
      return sorted.sort(compareTitle);
  }
}

export function groupCredentials(
  credentials: Credential[],
  grouping: CredentialGrouping,
): CredentialGroup[] {
  if (grouping === "none") {
    return credentials.length
      ? [{ key: "all", title: "", credentials }]
      : [];
  }

  const groups = new Map<string, Credential[]>();
  for (const credential of credentials) {
    const key =
      grouping === "provider"
        ? credential.provider
        : credentialYear(credential.issued);
    groups.set(key, [...(groups.get(key) ?? []), credential]);
  }

  return Array.from(groups, ([key, groupCredentials]) => ({
    key,
    title: key === "unknown" ? "Date not available" : key,
    credentials: groupCredentials,
  }));
}
