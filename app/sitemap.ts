import type { MetadataRoute } from "next";
import { publicPages } from "../lib/public-routes";
import { absoluteUrl, siteIndexable } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexable) return [];
  return publicPages().map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
