import type { Metadata } from "next";
import { profileDetails } from "@/data";

export const siteUrl = "https://ranaise.site";
export const siteName = "Ranaise";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

interface PageInfo {
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
}

// Next replaces nested metadata on child routes. Build each complete card together.
export function pageMetadata({ path, title, description, image }: PageInfo): Metadata {
  const url = absoluteUrl(path);
  const preview = image
    ? { ...image, url: absoluteUrl(image.url) }
    : {
        url: absoluteUrl("/opengraph-image"),
        alt: `${profileDetails.name} — backend engineering and applied AI portfolio`,
        width: 1200,
        height: 630,
      };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { "max-image-preview": "large" },
    openGraph: { type: "website", locale: "en_US", siteName, url, title, description, images: [preview] },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}
