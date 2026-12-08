import type { MetadataRoute } from "next";
import { contentPages, publicRoutes, SITE_LAST_UPDATED } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => {
    const page = contentPages.find((p) => `/${p.slug}` === path);
    return {
      url: absoluteUrl(path),
      lastModified: page ? page.updated : SITE_LAST_UPDATED,
    };
  });
}
