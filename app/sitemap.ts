import { BRAND } from "@/lib/luxecircle-data"
import { listProjects } from "@/lib/server/projects"
import type { MetadataRoute } from "next"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = BRAND.siteUrl.replace(/\/$/, "")
  const projects = await listProjects()
  const staticRoutes = ["", "/india", "/sri-lanka", "/listings", "/how-ai-vetting-works", "/investment-thesis", "/contact", "/privacy", "/terms", "/projects/chapora-river"]

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...projects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ]
}
