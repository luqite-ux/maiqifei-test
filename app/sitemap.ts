import type { MetadataRoute } from "next"

import { getPublishedArticles } from "@/lib/articles-db"
import { fetchProductsData } from "@/lib/products-db"

const baseUrl = "https://maiqifei-test.vercel.app"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ products }, articles] = await Promise.all([
    fetchProductsData(),
    getPublishedArticles(),
  ])
  const staticPaths = [
    "",
    "/products",
    "/private-label",
    "/oem-odm",
    "/about",
    "/contact",
    "/news",
  ]

  return [
    ...staticPaths.map((pathname, index) => ({
      url: `${baseUrl}${pathname}`,
      lastModified: new Date(),
      changeFrequency: (index < 2 ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: index === 0 ? 1 : index === 1 ? 0.9 : 0.7,
    })),
    ...products.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ]
}
