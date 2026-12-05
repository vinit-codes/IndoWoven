import { buyerResources } from "./buyer-resources";
import { commercialPages } from "./commercial-pages";
import { publishedInsights } from "./insights";
import { briefPath } from "./manufacturing-brief";
import { wallets } from "./wallets";

export function publicPages() {
  return [
    ...[
      "/",
      "/products",
      "/products/compare",
      "/about",
      "/contact",
      "/resources",
      "/materials",
      briefPath,
      ...wallets.map(({ id }) => `/products/${id}`),
      ...commercialPages.map(({ slug }) => `/${slug}`),
      ...buyerResources.map(({ slug }) => `/resources/${slug}`),
      ...(publishedInsights.length ? ["/insights"] : []),
    ].map((path) => ({ path, lastModified: undefined })),
    ...publishedInsights.map(({ slug, updatedAt, publishedAt }) => ({
      path: `/insights/${slug}`,
      lastModified: updatedAt ?? publishedAt,
    })),
  ];
}
