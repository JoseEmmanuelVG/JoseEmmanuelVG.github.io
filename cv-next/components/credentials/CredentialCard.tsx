"use client";

import { useState } from "react";
import Image from "next/image";
import Badge from "../Badge";
import Card from "../Card";
import type { Credential } from "../../lib/credential-types";
import type { CredentialView } from "../../lib/credential-catalog";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatIssuedDate(issued?: string) {
  if (!issued) return undefined;
  const [year, month, day] = issued.split("-");
  const monthName = monthNames[Number(month) - 1];
  return day
    ? `${monthName} ${Number(day)}, ${year}`
    : `${monthName} ${year}`;
}

function CredentialArtwork({
  credential,
  view,
  failed,
  onError,
}: {
  credential: Credential;
  view: CredentialView;
  failed: boolean;
  onError: () => void;
}) {
  const containerClassName =
    view === "compact"
      ? "relative size-20 shrink-0 overflow-hidden rounded-xl border border-border bg-muted-surface"
      : "relative aspect-[8/5] w-full overflow-hidden rounded-xl border border-border bg-muted-surface";

  return (
    <div className={containerClassName}>
      {credential.imageSrc && !failed ? (
        <Image
          src={credential.imageSrc}
          alt={`Credential artwork for ${credential.title}`}
          width={480}
          height={300}
          sizes={view === "compact" ? "80px" : "(max-width: 640px) 100vw, 33vw"}
          onError={onError}
          className="size-full object-contain p-2"
        />
      ) : (
        <div
          role="img"
          aria-label={`${credential.provider} credential artwork unavailable`}
          className="flex size-full flex-col items-center justify-center gap-2 p-3 text-center text-muted-foreground"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-8"
          >
            <path d="M6 3.75h8l4 4v12.5H6z" />
            <path d="M14 3.75v4h4M9 12h6M9 15h6" />
          </svg>
          <span className="text-xs font-medium">{credential.provider}</span>
          <span className="text-[11px]">Artwork not available</span>
        </div>
      )}
    </div>
  );
}

export function CredentialCard({
  credential,
  view,
}: {
  credential: Credential;
  view: CredentialView;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const issuedDate = formatIssuedDate(credential.issued);
  const hasDetails = Boolean(
    credential.credentialId ||
      credential.examCode ||
      credential.skills?.length,
  );
  const contentClassName =
    view === "compact"
      ? "flex min-w-0 flex-1 flex-col justify-center"
      : "mt-4 flex min-w-0 flex-1 flex-col";

  return (
    <Card className="h-full">
      <div
        className={
          view === "compact" ? "flex items-start gap-4" : "flex h-full flex-col"
        }
      >
        <CredentialArtwork
          credential={credential}
          view={view}
          failed={imageFailed}
          onError={() => setImageFailed(true)}
        />

        <div className={contentClassName}>
          <div className="flex flex-wrap items-center gap-2">
            {credential.featured ? (
              <Badge variant="accent">Featured</Badge>
            ) : null}
            <Badge>{credential.credentialType ?? "Type not specified"}</Badge>
          </div>

          <h3 className="mt-3 text-base font-semibold leading-6 text-foreground">
            {credential.title}
          </h3>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            {credential.issuer ?? "Issuer details pending confirmation"}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Provider: {credential.provider}
            {credential.ecosystem ? ` · ${credential.ecosystem}` : ""}
          </p>

          {issuedDate ? (
            <p className="mt-2 text-sm font-medium text-foreground">
              <time dateTime={credential.issued}>Issued {issuedDate}</time>
            </p>
          ) : null}

          {credential.domains.length ? (
            <ul
              aria-label="Domains"
              className="mt-3 flex flex-wrap gap-2"
            >
              {credential.domains.map((domain) => (
                <li key={domain}>
                  <Badge variant="muted">{domain}</Badge>
                </li>
              ))}
            </ul>
          ) : null}

          {credential.description ? (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {credential.description}
            </p>
          ) : null}

          {credential.notes ? (
            <p
              role="note"
              className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm leading-5 text-amber-950"
            >
              {credential.notes}
            </p>
          ) : null}

          {credential.verificationUrl || credential.documentUrl ? (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {credential.verificationUrl ? (
                <li>
                  <a
                    href={credential.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    Verify credential
                    <span className="sr-only">
                      : {credential.title} (opens in a new tab)
                    </span>
                  </a>
                </li>
              ) : null}
              {credential.documentUrl ? (
                <li>
                  <a
                    href={credential.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    View certificate
                    <span className="sr-only">
                      : {credential.title} (opens in a new tab)
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}

          {hasDetails ? (
            <details className="mt-4 border-t border-border pt-3">
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring">
                Credential details
              </summary>
              <dl className="space-y-3 pb-2 text-sm">
                {credential.credentialId ? (
                  <div>
                    <dt className="font-medium text-muted-foreground">
                      Credential ID
                    </dt>
                    <dd className="mt-1 break-all font-mono text-foreground">
                      {credential.credentialId}
                    </dd>
                  </div>
                ) : null}
                {credential.examCode ? (
                  <div>
                    <dt className="font-medium text-muted-foreground">
                      Exam code
                    </dt>
                    <dd className="mt-1 font-mono text-foreground">
                      {credential.examCode}
                    </dd>
                  </div>
                ) : null}
                {credential.skills?.length ? (
                  <div>
                    <dt className="font-medium text-muted-foreground">
                      Skills
                    </dt>
                    <dd className="mt-1 text-foreground">
                      {credential.skills.join(", ")}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </details>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
