import type { MetadataRoute } from "next";
import { getAllProjectMetas } from "../lib/content";
import { canonicalUrl } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/projects",
    "/automation",
    "/publications",
    ...getAllProjectMetas().map(({ slug }) => `/projects/${slug}`),
  ];

  return routes.map((route) => ({ url: canonicalUrl(route) }));
}
