import { MetadataRoute } from "next"
import { headers } from "next/headers"
import { listPublishedPosts } from "@/lib/blog-store"
import { getProgrammaticSummaries } from "@/lib/programmatic-seo"
import { siteFromHost, sites } from "@/lib/site-config"
import { solutionSlugs } from "@/lib/solutions"
import { audienceSlugs } from "@/lib/audiences-detail"
import { insights } from "@/lib/insights"
import { verifiedCaseStudies } from "@/lib/case-studies"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers()
  const key = siteFromHost(h.get("host"))

  if (key === "aios") {
    const base = sites.aios.url
    const staticPaths = ["", "/services", "/offer", "/demo", "/audit", "/automation", "/blog", "/about", "/contact", "/terms", "/refund"]
    const staticPages: MetadataRoute.Sitemap = staticPaths.map((p) => ({
      url: `${base}${p}`,
      changeFrequency: "weekly",
      priority: p === "" ? 1 : 0.7,
    }))
    const programmatic = await getProgrammaticSummaries()
    const automationPages: MetadataRoute.Sitemap = programmatic.map((page) => ({
      url: `${base}/automation/${page.slug}`,
      ...(page.datePublished ? { lastModified: new Date(page.datePublished) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
    const posts = await listPublishedPosts()
    const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
    return [...staticPages, ...automationPages, ...blogPages]
  }

  // Healthcare
  const base = sites.healthcare.url
  const staticPaths = [
    "",
    "/solutions",
    "/who-we-help",
    "/method",
    "/case-studies",
    "/healthcare-ai-pilot-readiness",
    "/ai-readiness",
    "/tools/de-identify",
    "/insights",
    "/about",
    "/contact",
    "/ayo",
    "/privacy",
    "/terms",
    "/medical-disclaimer",
  ]
  const pages: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }))
  const solutions = solutionSlugs.map((s) => ({ url: `${base}/solutions/${s}`, changeFrequency: "monthly" as const, priority: 0.8 }))
  const audiences = audienceSlugs.map((s) => ({ url: `${base}/who-we-help/${s}`, changeFrequency: "monthly" as const, priority: 0.8 }))
  const insightPages = insights.map((i) => ({ url: `${base}/insights/${i.slug}`, lastModified: new Date(i.date), changeFrequency: "monthly" as const, priority: 0.6 }))
  const cases = verifiedCaseStudies().map((c) => ({ url: `${base}/case-studies/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))
  return [...pages, ...solutions, ...audiences, ...insightPages, ...cases]
}
