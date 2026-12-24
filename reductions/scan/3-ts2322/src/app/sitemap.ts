import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [ "/guides"];
  return pages.map(() => ({ url: new URL( site.url) }));
}
