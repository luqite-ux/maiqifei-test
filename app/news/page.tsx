import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { InquiryCTASection } from "@/components/home/inquiry-cta-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { BotanicalSprig } from "@/components/ui/botanical-svg"
import { getPublishedArticles } from "@/lib/articles-db"

export const revalidate = 60

export const metadata: Metadata = {
  title: "News & Insights",
  description:
    "Fragrance insights and EVA'S TEMPT private-label perfume updates.",
}

export default async function NewsPage() {
  const articles = await getPublishedArticles()

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="bg-[#f2ede4] pb-16 pt-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="eyebrow">News & Insights</span>
            <h1 className="section-heading mt-4">
              Industry Perspectives & Company Updates
            </h1>
          </div>
        </section>
        <section className="bg-[#faf7f2] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {articles.length === 0 ? (
              <div className="mx-auto flex max-w-lg flex-col items-center py-20 text-center">
                <BotanicalSprig
                  strokeColor="#b8975a"
                  size={52}
                  className="mb-8 opacity-30"
                />
                <span className="eyebrow">Coming Soon</span>
                <h2 className="mb-4 mt-4 font-serif text-3xl text-[#1a1208]">
                  Articles Coming Soon
                </h2>
                <p className="mb-8 leading-relaxed text-[#8a7d6b]">
                  We are preparing fragrance trend and private-label market
                  insights. Contact us now to discuss your project.
                </p>
                <Link href="/contact" className="btn-gold">
                  Contact Us
                </Link>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <article
                    key={article.id}
                    className="overflow-hidden border border-[#e0d5c4] bg-white"
                  >
                    {article.coverImage && (
                      <div className="relative aspect-[16/10] bg-[#f2ede4]">
                        <Image
                          src={article.coverImage}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <time className="text-xs text-[#8a7d6b]">
                        {new Date(article.publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </time>
                      <h2 className="mb-3 mt-3 font-serif text-2xl">
                        <Link href={`/news/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>
                      <p className="line-clamp-3 text-sm leading-relaxed text-[#8a7d6b]">
                        {article.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  )
}
