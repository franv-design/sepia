import type { MetadataRoute } from "next"
import { site } from "./site"

export default function robots(): MetadataRoute.Robots {
  // Allow crawlers to read noindex, including on laboratory pages.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.indexing ? site.url + "/sitemap.xml" : undefined,
  }
}
