import type { MetadataRoute } from "next"
import { publicPaths, site } from "./site"

export default function sitemap(): MetadataRoute.Sitemap {
  return site.indexing
    ? publicPaths.map((path) => ({ url: new URL(path, site.url).href }))
    : []
}
