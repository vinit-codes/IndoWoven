import type { Metadata } from "next";
import { collectionImage, type WalletImage } from "./wallets";

export const siteUrl = new URL("https://www.indowoven.in/");
export const logoPath = "/images/indowoven-logo.png";
const contactPhone = "+918102294842";
export const contact = {
  email: "vineethkundu8@gmail.com",
  phone: contactPhone,
  phoneLabel: "+91 8102294842",
  whatsapp: `https://wa.me/${contactPhone.slice(1)}`,
};

export const siteIndexable =
  process.env.SITE_INDEXABLE !== "0" && process.env.VERCEL_ENV !== "preview";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image: WalletImage & { width?: number; height?: number } = collectionImage,
  type: "website" | "article" = "website",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    robots: { index: siteIndexable, follow: siteIndexable },
    openGraph: {
      type,
      url: absoluteUrl(path),
      title,
      description,
      siteName: "IndoWoven",
      locale: "en_IN",
      images: [
        {
          url: image.src,
          alt: image.alt,
          width: image.width,
          height: image.height,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}
