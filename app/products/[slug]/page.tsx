import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { InquiryCTASection } from "@/components/home/inquiry-cta-section"
import { ProductCard } from "@/components/product-card"
import { ProductGallery } from "@/components/product-gallery"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { GoldDivider } from "@/components/ui/gold-divider"
import { COMPANY_WHATSAPP_LINK } from "@/lib/constants"
import {
  fetchProductsData,
  getProductBySlug,
  type PublicProduct,
} from "@/lib/products-db"

export const revalidate = 60
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return {}
  return {
    title: product.name,
    description: `${product.description} Available for private-label adaptation, samples, and OEM/ODM development.`,
  }
}

function relatedProducts(
  current: PublicProduct,
  products: PublicProduct[],
): PublicProduct[] {
  return products
    .filter(
      (product) =>
        product.id !== current.id &&
        (product.gender === current.gender ||
          product.facets.some((facet) => current.facets.includes(facet))),
    )
    .slice(0, 3)
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const [product, catalog] = await Promise.all([
    getProductBySlug(slug),
    fetchProductsData(),
  ])
  if (!product) notFound()
  const related = relatedProducts(product, catalog.products)

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="border-b border-[#e0d5c4] bg-[#f2ede4] pb-4 pt-24">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto max-w-7xl px-4 text-xs text-[#8a7d6b] sm:px-6 lg:px-8"
          >
            <Link href="/">Home</Link> / <Link href="/products">Perfume</Link>{" "}
            / <span className="text-[#1a1208]">{product.name}</span>
          </nav>
        </div>

        <section
          className="bg-[#faf7f2] py-16"
          aria-labelledby="product-name"
        >
          <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />

            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="border border-[#b8975a]/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#b8975a]">
                  {product.fragranceFamily}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#8a7d6b]">
                  {product.gender}
                </span>
              </div>
              <h1
                id="product-name"
                className="mb-2 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-tight text-[#1a1208]"
              >
                {product.name}
              </h1>
              <p className="mb-5 text-xs tracking-widest text-[#8a7d6b]">
                SKU: {product.sku}
              </p>
              <p className="mb-7 leading-relaxed text-[#2d2010]/70">
                {product.description}
              </p>

              {(product.concentration || product.capacity) && (
                <div className="mb-8 flex gap-12">
                  {product.concentration && (
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#8a7d6b]">
                        Concentration
                      </span>
                      <span>{product.concentration}</span>
                    </div>
                  )}
                  {product.capacity && (
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#8a7d6b]">
                        Capacity
                      </span>
                      <span>{product.capacity}</span>
                    </div>
                  )}
                </div>
              )}

              <GoldDivider className="mb-8 opacity-40" />
              <div className="mb-8 space-y-5">
                {[
                  ["Top Notes", product.topNotes, product.topDescription],
                  ["Heart Notes", product.heartNotes, product.heartDescription],
                  ["Base Notes", product.baseNotes, product.baseDescription],
                ].map(([label, notes, description]) => (
                  <div key={label as string}>
                    <h2 className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-[#b8975a]">
                      {label as string}
                    </h2>
                    <div className="mb-2 flex flex-wrap gap-2">
                      {(notes as string[]).map((note) => (
                        <span
                          key={note}
                          className="border border-[#e0d5c4] bg-[#f2ede4] px-3 py-1 text-xs"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#2d2010]/65">
                      {description as string}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mb-10">
                <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-[#8a7d6b]">
                  Characteristics
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-[#2d2010]/70">
                  {product.characteristics.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  href={`/contact?type=Private+Label+Project&sku=${product.sku}&product=${encodeURIComponent(product.name)}`}
                  className="btn-gold text-center"
                >
                  Customize This Fragrance
                </Link>
                <Link
                  href={`/contact?type=Request+a+Sample&sku=${product.sku}&product=${encodeURIComponent(product.name)}`}
                  className="btn-outline-gold text-center"
                >
                  Request a Sample
                </Link>
                <Link
                  href={`/contact?type=Get+a+Quote&sku=${product.sku}&product=${encodeURIComponent(product.name)}`}
                  className="border border-[#e0d5c4] py-3 text-center text-xs font-semibold uppercase tracking-widest text-[#8a7d6b]"
                >
                  Get a Quote
                </Link>
                <a
                  href={`${COMPANY_WHATSAPP_LINK}?text=${encodeURIComponent(`Hi, I am interested in ${product.name} (${product.sku}).`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#25D366]/40 py-3 text-center text-xs font-semibold uppercase tracking-widest text-[#25D366]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section
            className="bg-[#f2ede4] py-16"
            aria-labelledby="related-heading"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2
                id="related-heading"
                className="mb-10 font-serif text-3xl text-[#1a1208]"
              >
                Related Perfumes
              </h2>
              <div className="grid gap-6 sm:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          </section>
        )}
        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  )
}
