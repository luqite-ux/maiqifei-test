import { describe, expect, it } from "vitest"

import { mapProductRow } from "@/lib/products-db"

describe("mapProductRow", () => {
  it("maps perfume notes, galleries, and SKU without losing supplied data", () => {
    const product = mapProductRow({
      id: "product-1",
      slug: "oriental-floral-womens-eau-de-parfum",
      name: "Oriental Floral Women's Eau de Parfum",
      name_en: "Oriental Floral Women's Eau de Parfum",
      description: "Long-lasting oriental floral.",
      description_en: "Long-lasting oriental floral.",
      overview: "A warm floral composition.",
      overview_en: "A warm floral composition.",
      image_url: "https://pub-test.r2.dev/001/1.jpg",
      category: "Inspired Perfume",
      category_slug: "inspired-perfume",
      model: "001",
      features: ["Long-lasting"],
      specs: {
        "Fragrance Family": "Oriental Floral / Woody Floral",
        Gender: "Women",
      },
      extra_data: {
        images: [
          "https://pub-test.r2.dev/001/1.jpg",
          "https://pub-test.r2.dev/001/2.jpg",
        ],
        facets: ["Floral", "Woody"],
        topNotes: ["Bergamot", "Lemon"],
        heartNotes: ["Tuberose", "Jasmine"],
        baseNotes: ["Vanilla", "Amber"],
      },
      sort_order: 1,
    })

    expect(product.sku).toBe("001")
    expect(product.gender).toBe("Women")
    expect(product.images).toEqual([
      "https://pub-test.r2.dev/001/1.jpg",
      "https://pub-test.r2.dev/001/2.jpg",
    ])
    expect(product.topNotes).toEqual(["Bergamot", "Lemon"])
    expect(product.facets).toEqual(["Floral", "Woody"])
  })
})
