import { getSupabaseClient, getTenantId } from "@/lib/supabase"

export type ArticleRow = {
  id: string
  slug: string
  title: string
  title_en?: string | null
  excerpt?: string | null
  excerpt_en?: string | null
  content?: string | null
  content_en?: string | null
  featured_image?: string | null
  cover_image?: string | null
  published_at?: string | null
  created_at: string
}

export type ArticleDetail = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string | null
  publishedAt: string
}

export type ArticleSummary = Omit<ArticleDetail, "content">

export function mapArticleRow(row: ArticleRow): ArticleDetail {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title_en || row.title,
    excerpt: row.excerpt_en || row.excerpt || "",
    content: row.content_en || row.content || "",
    coverImage: row.featured_image || row.cover_image || null,
    publishedAt: row.published_at || row.created_at,
  }
}

const articleSelection =
  "id,slug,title,title_en,excerpt,excerpt_en,content,content_en,featured_image,published_at,created_at"

export async function getPublishedArticles(): Promise<ArticleSummary[]> {
  const client = getSupabaseClient()
  const tenantId = getTenantId()
  if (!client || !tenantId) return []

  const { data, error } = await client
    .from("articles")
    .select(articleSelection)
    .eq("tenant_id", tenantId)
    .eq("is_published", true)
    .order("published_at", { ascending: false })
  if (error || !data) {
    console.error("[articles] Supabase query failed", error?.message)
    return []
  }
  return data.map(mapArticleRow)
}

export async function getArticleBySlug(
  slug: string,
): Promise<ArticleDetail | null> {
  const client = getSupabaseClient()
  const tenantId = getTenantId()
  if (!client || !tenantId) return null

  const { data, error } = await client
    .from("articles")
    .select(articleSelection)
    .eq("tenant_id", tenantId)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle()
  if (error) {
    console.error("[article] Supabase query failed", error.message)
    return null
  }
  return data ? mapArticleRow(data) : null
}
