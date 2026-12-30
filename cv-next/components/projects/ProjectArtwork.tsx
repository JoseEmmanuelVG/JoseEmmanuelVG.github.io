"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectArtworkProps = {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
};

export default function ProjectArtwork({
  src,
  alt,
  sizes,
  className = "",
}: ProjectArtworkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[16/9] overflow-hidden bg-muted-surface ${className}`}
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          aria-label="Project artwork not available"
          className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground"
          role="img"
        >
          <svg
            aria-hidden="true"
            className="size-10"
            fill="none"
            viewBox="0 0 40 40"
          >
            <rect
              height="26"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.5"
              width="32"
              x="4"
              y="7"
            />
            <path
              d="M5 26l9-8 7 6 5-4 9 8M15 14h.01"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
          <span className="text-xs font-medium">Project preview</span>
        </div>
      )}
    </div>
  );
}
