import type { MetadataRoute } from "next";
import { projectsData } from "@/data";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // A rebuild alone doesn't change a page's content. Omit untracked modification dates.
  const pages = ["/", "/play", "/projects", "/experience", "/about"];
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...projectsData.map(({ id, screenshot }) => ({
      url: absoluteUrl(`/projects/${id}`),
      images: [absoluteUrl(screenshot)],
    })),
  ];
}
