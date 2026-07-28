import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { InquiryCTASection } from "@/components/home/inquiry-cta-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getArticleBySlug } from "@/lib/articles-db"

export const revalidate = 60
export const dynamicParams = true

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  return article
    ? { title: article.title, description: article.excerpt }
    : {}
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <article className="bg-[#faf7f2] pb-24 pt-32">
          <header className="mx-auto mb-12 max-w-3xl px-4 sm:px-6">
            <nav className="mb-8 text-xs text-[#8a7d6b]">
              <Link href="/">Home</Link> / <Link href="/news">News</Link>
            </nav>
            <time className="text-xs uppercase tracking-widest text-[#b8975a]">
              {new Date(article.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mb-5 mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-tight text-[#1a1208]">
              {article.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#8a7d6b]">
              {article.excerpt}
            </p>
          </header>
          <div
            className="article-prose mx-auto max-w-3xl px-4 sm:px-6"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  )
}
