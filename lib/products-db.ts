import { STATIC_PRODUCTS } from "@/lib/content/products-static"
import { getSupabaseClient, getTenantId } from "@/lib/supabase"

export type ProductRow = {
  id: string
  slug: string
  name: string
  name_en?: string | null
  description?: string | null
  description_en?: string | null
  overview?: string | null
  overview_en?: string | null
  image_url?: string | null
  category?: string | null
  category_slug?: string | null
  model?: string | null
  features?: unknown
  specs?: unknown
  extra_data?: unknown
  sort_order?: number | null
}

export type PublicProduct = {
  id: string
  sku: string
  slug: string
  name: string
  description: string
  overview: string
  image: string
  images: string[]
  category: string
  fragranceFamily: string
  gender: "Women" | "Men" | "Unisex"
  concentration: string | null
  capacity: string | null
  topNotes: string[]
  heartNotes: string[]
  baseNotes: string[]
  topDescription: string
  heartDescription: string
  baseDescription: string
  characteristics: string[]
  facets: string[]
  sortOrder: number
}

function objectValue(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : []
}

function text(value: unknown): string {
  return typeof value === "string" ? value : ""
}

function nullableText(value: unknown): string | null {
  const result = text(value).trim()
  return result || null
}

export function mapProductRow(row: ProductRow): PublicProduct {
  const extra = objectValue(row.extra_data)
  const specs = objectValue(row.specs)
  const gallery = strings(extra.images)
  const image = row.image_url || gallery[0] || ""
  const genderValue = text(extra.gender || specs.Gender)
  const gender =
    genderValue === "Women" || genderValue === "Men"
      ? genderValue
      : "Unisex"

  return {
    id: row.id,
    sku: row.model || text(extra.sku),
    slug: row.slug,
    name: row.name_en || row.name,
    description: row.description_en || row.description || "",
    overview: row.overview_en || row.overview || "",
    image,
    images: gallery.length > 0 ? gallery : image ? [image] : [],
    category: row.category || "Inspired Perfume",
    fragranceFamily: text(
      extra.fragranceFamily || specs["Fragrance Family"],
    ),
    gender,
    concentration: nullableText(extra.concentration || specs.Concentration),
    capacity: nullableText(extra.capacity || specs.Capacity),
    topNotes: strings(extra.topNotes || specs["Top Notes"]),
    heartNotes: strings(extra.heartNotes || specs["Heart Notes"]),
    baseNotes: strings(extra.baseNotes || specs["Base Notes"]),
    topDescription: text(extra.topDescription),
    heartDescription: text(extra.heartDescription),
    baseDescription: text(extra.baseDescription),
    characteristics: strings(row.features),
    facets: strings(extra.facets),
    sortOrder: row.sort_order ?? 0,
  }
}

export async function fetchProductsData(): Promise<{
  products: PublicProduct[]
  source: "supabase" | "fallback"
}> {
  const client = getSupabaseClient()
  const tenantId = getTenantId()
  if (!client || !tenantId) {
    return { products: STATIC_PRODUCTS, source: "fallback" }
  }

  const { data, error } = await client
    .from("products")
    .select(
      "id,slug,name,name_en,description,description_en,overview,overview_en,image_url,category,category_slug,model,features,specs,extra_data,sort_order",
    )
    .eq("tenant_id", tenantId)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })

  if (error || !data) {
    console.error("[products] Supabase query failed", error?.message)
    return { products: STATIC_PRODUCTS, source: "fallback" }
  }

  return { products: data.map(mapProductRow), source: "supabase" }
}

export async function getProductBySlug(
  slug: string,
): Promise<PublicProduct | null> {
  const client = getSupabaseClient()
  const tenantId = getTenantId()
  if (!client || !tenantId) {
    return STATIC_PRODUCTS.find((product) => product.slug === slug) ?? null
  }

  const { data, error } = await client
    .from("products")
    .select(
      "id,slug,name,name_en,description,description_en,overview,overview_en,image_url,category,category_slug,model,features,specs,extra_data,sort_order",
    )
    .eq("tenant_id", tenantId)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle()

  if (error) {
    console.error("[product] Supabase query failed", error.message)
    return STATIC_PRODUCTS.find((product) => product.slug === slug) ?? null
  }
  return data ? mapProductRow(data) : null
}
