"use client";

import { useState } from "react";

type CitationToolsProps = {
  ieee?: string;
  bibtex?: string;
};

export default function CitationTools({ ieee, bibtex }: CitationToolsProps) {
  const [status, setStatus] = useState<{
    kind: "success" | "error";
    message: string;
  }>();

  async function copyCitation(format: "IEEE" | "BibTeX", citation: string) {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(citation);
      setStatus({ kind: "success", message: `${format} citation copied.` });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? `Unable to copy the ${format} citation: ${error.message}`
            : `Unable to copy the ${format} citation.`,
      });
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {ieee ? (
        <button
          className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          onClick={() => copyCitation("IEEE", ieee)}
          type="button"
        >
          Copy IEEE
        </button>
      ) : null}
      {bibtex ? (
        <button
          className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          onClick={() => copyCitation("BibTeX", bibtex)}
          type="button"
        >
          Copy BibTeX
        </button>
      ) : null}
      {status ? (
        <p
          aria-live={status.kind === "error" ? "assertive" : "polite"}
          className={
            status.kind === "error"
              ? "text-sm text-rose-700"
              : "text-sm text-muted-foreground"
          }
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      ) : null}
    </div>
  );
}
