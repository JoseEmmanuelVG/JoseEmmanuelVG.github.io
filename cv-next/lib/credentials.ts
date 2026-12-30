import { existsSync, readFileSync, realpathSync } from "node:fs";
import {
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import {
  CREDENTIAL_DOMAINS,
  CREDENTIAL_TYPES,
} from "./credential-types";
import type {
  Credential,
  CredentialDomain,
  CredentialType,
} from "./credential-types";

const credentialsFile = resolve(
  process.cwd(),
  "content/certifications/credentials.json",
);
const issuedDatePattern = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/;
const allowedTypes = new Set<string>(CREDENTIAL_TYPES);
const allowedDomains = new Set<string>(CREDENTIAL_DOMAINS);

function isCredentialType(value: string): value is CredentialType {
  return allowedTypes.has(value);
}

function isCredentialDomain(value: string): value is CredentialDomain {
  return allowedDomains.has(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(
  record: Record<string, unknown>,
  field: string,
  id: string,
) {
  const value = record[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Credential "${id}" requires a non-empty ${field}.`);
  }
  return value.trim();
}

function optionalString(
  record: Record<string, unknown>,
  field: string,
  id: string,
) {
  const value = record[field];
  if (value === undefined) return undefined;
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Credential "${id}" has an invalid ${field}.`);
  }
  return value.trim();
}

function stringArray(
  record: Record<string, unknown>,
  field: string,
  id: string,
): string[] {
  const value = record[field];
  if (!Array.isArray(value)) {
    throw new Error(`Credential "${id}" requires a valid ${field} array.`);
  }
  const entries: unknown[] = value;
  if (
    !entries.every(
      (entry): entry is string =>
        typeof entry === "string" && entry.trim() !== "",
    )
  ) {
    throw new Error(`Credential "${id}" requires a valid ${field} array.`);
  }
  return entries.map((entry) => entry.trim());
}

function isValidIssuedDate(value: string) {
  const match = issuedDatePattern.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = match[3] ? Number(match[3]) : undefined;
  if (year < 1 || month < 1 || month > 12) return false;
  if (day === undefined) return true;

  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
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
  ][month - 1];
  return day >= 1 && day <= daysInMonth;
}

function assertSafePublicPath(
  value: string,
  id: string,
  field: string,
  publicRoot: string,
) {
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.includes("?") ||
    value.includes("#")
  ) {
    throw new Error(`Credential "${id}" has an unsafe ${field} path.`);
  }

  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(value);
  } catch {
    throw new Error(`Credential "${id}" has an invalid ${field} encoding.`);
  }

  const segments = decodedPath.split("/");
  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw new Error(`Credential "${id}" has a traversing ${field} path.`);
  }

  const filePath = resolve(publicRoot, `.${decodedPath}`);
  const relativePath = relative(publicRoot, filePath);
  if (
    relativePath === "" ||
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    isAbsolute(relativePath)
  ) {
    throw new Error(`Credential "${id}" has a ${field} path outside public/.`);
  }
  return filePath;
}

function assertUrl(value: string, id: string, field: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Credential "${id}" has an invalid ${field} URL.`);
  }
  if (
    url.protocol !== "https:" ||
    !url.hostname ||
    url.username ||
    url.password ||
    url.hostname === "localhost" ||
    url.hostname.endsWith(".example") ||
    ["example.com", "example.net", "example.org"].includes(url.hostname)
  ) {
    throw new Error(`Credential "${id}" has a disallowed ${field} URL.`);
  }
}

function optionalTextArray(
  record: Record<string, unknown>,
  field: string,
  id: string,
) {
  if (record[field] === undefined) return undefined;
  return stringArray(record, field, id);
}

function parseCredential(
  value: unknown,
  index: number,
  publicRoot: string,
): Credential {
  if (!isRecord(value)) {
    throw new Error(`Credential at index ${index} must be an object.`);
  }

  const indexLabel = `index-${index}`;
  const id = requiredString(value, "id", indexLabel);
  const title = requiredString(value, "title", id);
  const provider = requiredString(value, "provider", id);
  const domains = stringArray(value, "domains", id);
  const tags = stringArray(value, "tags", id);
  const credentialDomains = domains.map((domain) => {
    if (!isCredentialDomain(domain)) {
      throw new Error(`Credential "${id}" has an unknown domain "${domain}".`);
    }
    return domain;
  });
  const featured = value.featured;

  if (typeof featured !== "boolean") {
    throw new Error(`Credential "${id}" requires a boolean featured value.`);
  }
  if (new Set(credentialDomains).size !== credentialDomains.length) {
    throw new Error(`Credential "${id}" repeats a domain.`);
  }

  const credentialTypeValue = optionalString(value, "credentialType", id);
  let credentialType: CredentialType | undefined;
  if (credentialTypeValue !== undefined) {
    if (!isCredentialType(credentialTypeValue)) {
      throw new Error(
        `Credential "${id}" has an unknown credential type "${credentialTypeValue}".`,
      );
    }
    credentialType = credentialTypeValue;
  }

  const issued = optionalString(value, "issued", id);
  if (issued && !isValidIssuedDate(issued)) {
    throw new Error(`Credential "${id}" has an invalid issued date "${issued}".`);
  }

  const credentialId = optionalString(value, "credentialId", id);
  const examCode = optionalString(value, "examCode", id);
  const issuer = optionalString(value, "issuer", id);
  const ecosystem = optionalString(value, "ecosystem", id);
  const description = optionalString(value, "description", id);
  const imageSrc = optionalString(value, "imageSrc", id);
  const plannedImageSrc = optionalString(value, "plannedImageSrc", id);
  const verificationUrl = optionalString(value, "verificationUrl", id);
  const documentUrl = optionalString(value, "documentUrl", id);
  const notes = optionalString(value, "notes", id);
  const skills = optionalTextArray(value, "skills", id);

  if (verificationUrl) assertUrl(verificationUrl, id, "verificationUrl");
  if (documentUrl) assertUrl(documentUrl, id, "documentUrl");

  if (imageSrc?.startsWith("https://")) {
    assertUrl(imageSrc, id, "imageSrc");
  } else if (imageSrc) {
    const localImagePath = assertSafePublicPath(
      imageSrc,
      id,
      "imageSrc",
      publicRoot,
    );
    if (!existsSync(localImagePath)) {
      throw new Error(
        `Credential "${id}" imageSrc does not exist in public/: ${imageSrc}`,
      );
    }
    const resolvedRoot = realpathSync(publicRoot);
    const resolvedImage = realpathSync(localImagePath);
    const resolvedRelative = relative(resolvedRoot, resolvedImage);
    if (
      resolvedRelative === ".." ||
      resolvedRelative.startsWith(`..${sep}`) ||
      isAbsolute(resolvedRelative)
    ) {
      throw new Error(`Credential "${id}" imageSrc resolves outside public/.`);
    }
  }

  let resolvedImageSrc = imageSrc;
  if (plannedImageSrc) {
    const plannedPath = assertSafePublicPath(
      plannedImageSrc,
      id,
      "plannedImageSrc",
      publicRoot,
    );
    if (!resolvedImageSrc && existsSync(plannedPath)) {
      const resolvedRoot = realpathSync(publicRoot);
      const resolvedPlanned = realpathSync(plannedPath);
      const resolvedRelative = relative(resolvedRoot, resolvedPlanned);
      if (
        resolvedRelative === ".." ||
        resolvedRelative.startsWith(`..${sep}`) ||
        isAbsolute(resolvedRelative)
      ) {
        throw new Error(
          `Credential "${id}" plannedImageSrc resolves outside public/.`,
        );
      }
      resolvedImageSrc = plannedImageSrc;
    }
  }

  return {
    id,
    title,
    provider,
    domains: credentialDomains,
    tags,
    featured,
    ...(issuer ? { issuer } : {}),
    ...(ecosystem ? { ecosystem } : {}),
    ...(issued ? { issued } : {}),
    ...(credentialId ? { credentialId } : {}),
    ...(examCode ? { examCode } : {}),
    ...(credentialType ? { credentialType } : {}),
    ...(description ? { description } : {}),
    ...(skills ? { skills } : {}),
    ...(resolvedImageSrc ? { imageSrc: resolvedImageSrc } : {}),
    ...(plannedImageSrc ? { plannedImageSrc } : {}),
    ...(verificationUrl ? { verificationUrl } : {}),
    ...(documentUrl ? { documentUrl } : {}),
    ...(notes ? { notes } : {}),
  };
}

function validateUniqueCredentials(credentials: Credential[]) {
  const ids = new Set<string>();
  const credentialIds = new Set<string>();
  const duplicateKeys = new Set<string>();

  for (const credential of credentials) {
    if (ids.has(credential.id)) {
      throw new Error(`Duplicate credential id "${credential.id}".`);
    }
    ids.add(credential.id);

    if (credential.credentialId) {
      const normalizedId = credential.credentialId.trim().toLowerCase();
      if (credentialIds.has(normalizedId)) {
        throw new Error(`Duplicate credentialId "${credential.credentialId}".`);
      }
      credentialIds.add(normalizedId);
    }

    const duplicateKey = [
      credential.provider.trim().toLowerCase(),
      credential.title.trim().toLowerCase(),
      credential.issued ?? "date-unavailable",
    ].join("|");
    if (duplicateKeys.has(duplicateKey)) {
      throw new Error(
        `Duplicate credential record "${credential.title}" from ${credential.provider}.`,
      );
    }
    duplicateKeys.add(duplicateKey);
  }
}

export function getCredentials(): Credential[] {
  const parsed: unknown = JSON.parse(readFileSync(credentialsFile, "utf8"));
  return normalizeCredentialCatalog(parsed);
}

export function normalizeCredentialCatalog(
  parsed: unknown,
  appRoot = process.cwd(),
): Credential[] {
  if (!Array.isArray(parsed)) {
    throw new Error("The credential catalog must be a JSON array.");
  }

  const publicRoot = resolve(appRoot, "public");
  const credentials = parsed.map((value, index) =>
    parseCredential(value, index, publicRoot),
  );
  validateUniqueCredentials(credentials);
  return credentials;
}
