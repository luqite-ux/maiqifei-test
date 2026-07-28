import { describe, expect, it } from "vitest"

import { mapArticleRow } from "@/lib/articles-db"

describe("mapArticleRow", () => {
  it("prefers English fields and preserves published HTML", () => {
    expect(
      mapArticleRow({
        id: "article-1",
        slug: "fragrance-development",
        title: "Chinese title",
        title_en: "Fragrance Development",
        excerpt: "Chinese excerpt",
        excerpt_en: "How private label fragrance development works.",
        content: "<p>Chinese content</p>",
        content_en: "<p>English content</p>",
        cover_image: "https://pub-test.r2.dev/articles/cover.jpg",
        published_at: "2026-07-28T00:00:00Z",
        created_at: "2026-07-27T00:00:00Z",
      }),
    ).toMatchObject({
      title: "Fragrance Development",
      excerpt: "How private label fragrance development works.",
      content: "<p>English content</p>",
      coverImage: "https://pub-test.r2.dev/articles/cover.jpg",
      publishedAt: "2026-07-28T00:00:00Z",
    })
  })
})
