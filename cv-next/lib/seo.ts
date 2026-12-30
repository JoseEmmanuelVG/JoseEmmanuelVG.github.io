import {
  existsSync,
  realpathSync,
  statSync,
} from "node:fs";
import {
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import type { Metadata } from "next";
import { professionalProfile } from "../content/profile";

export const SITE_URL = "https://joseemmanuelvg.github.io";
export const SITE_NAME = "JEVG";
export const SITE_TITLE = `JEVG | ${professionalProfile.portfolioLabel}`;
const PUBLIC_DIR = resolve(process.cwd(), "public");
const SOCIAL_IMAGE_PATH = "/images/social/og-portfolio.png";

export function canonicalUrl(pathname: string) {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (normalizedPath === "/") return SITE_URL;
  return new URL(normalizedPath, `${SITE_URL}/`).toString();
}

export const PERSON_ID = canonicalUrl("/#person");
export const WEBSITE_ID = canonicalUrl("/#website");

export type PublicImage = {
  url: string;
  alt: string;
};

export function resolveOptionalPublicImage(
  src: string | undefined,
  alt: string,
): PublicImage | undefined {
  if (!src) return undefined;
  if (
    !src.startsWith("/") ||
    src.startsWith("//") ||
    src.includes("\\") ||
    src.includes("?") ||
    src.includes("#")
  ) {
    throw new Error(`Unsafe public image path: ${src}`);
  }

  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(src);
  } catch {
    throw new Error(`Invalid encoding in public image path: ${src}`);
  }
  if (
    decodedPath.split("/").some((segment) => segment === "." || segment === "..")
  ) {
    throw new Error(`Traversing public image path: ${src}`);
  }

  const filePath = resolve(PUBLIC_DIR, `.${decodedPath}`);
  const relativePath = relative(PUBLIC_DIR, filePath);
  if (
    relativePath === "" ||
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    isAbsolute(relativePath)
  ) {
    throw new Error(`Public image path is outside public/: ${src}`);
  }
  if (!existsSync(filePath)) return undefined;

  const publicRoot = realpathSync(PUBLIC_DIR);
  const resolvedFile = realpathSync(filePath);
  const resolvedRelativePath = relative(publicRoot, resolvedFile);
  if (
    resolvedRelativePath === ".." ||
    resolvedRelativePath.startsWith(`..${sep}`) ||
    isAbsolute(resolvedRelativePath)
  ) {
    throw new Error(`Public image resolves outside public/: ${src}`);
  }
  if (!statSync(resolvedFile).isFile()) {
    throw new Error(`Public image path is not a file: ${src}`);
  }

  return { url: canonicalUrl(src), alt };
}

function getSocialImage() {
  return resolveOptionalPublicImage(
    SOCIAL_IMAGE_PATH,
    "JEVG professional and research portfolio",
  );
}

function getPageImage(imagePath?: string, imageAlt?: string) {
  const pageImage = imagePath
    ? resolveOptionalPublicImage(
        imagePath,
        imageAlt ?? `${professionalProfile.name} project image`,
      )
    : undefined;
  return pageImage ?? getSocialImage();
}

export function createPageMetadata({
  title,
  description,
  pathname,
  canonicalPathname,
  openGraphType = "website",
  imagePath,
  imageAlt,
  robots = { index: true, follow: true },
}: {
  title: string;
  description: string;
  pathname: string;
  canonicalPathname?: string;
  openGraphType?: "website" | "article";
  imagePath?: string;
  imageAlt?: string;
  robots?: Metadata["robots"];
}): Metadata {
  const url = canonicalUrl(canonicalPathname ?? pathname);
  const displayTitle = `${title} | ${SITE_NAME}`;
  const image = getPageImage(imagePath, imageAlt);

  return {
    title,
    description,
    alternates: { canonical: url },
    robots,
    openGraph: {
      type: openGraphType,
      url,
      siteName: SITE_NAME,
      title: displayTitle,
      description,
      locale: "en_US",
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: displayTitle,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}

export function getSiteMetadata(): Metadata {
  const description = professionalProfile.professionalDescription;
  const image = getSocialImage();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_TITLE,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    alternates: { canonical: canonicalUrl("/") },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: canonicalUrl("/"),
      siteName: SITE_NAME,
      title: SITE_TITLE,
      description,
      locale: "en_US",
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: SITE_TITLE,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}
