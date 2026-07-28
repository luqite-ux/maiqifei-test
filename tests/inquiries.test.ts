import { describe, expect, it } from "vitest"

import { buildInquiryPayload, validateInquiry } from "@/lib/inquiries"

const validInquiry = {
  type: "Request a Sample",
  name: "Ava Buyer",
  email: "ava@example.com",
  phone: "+1 555 0100",
  company: "Ava Fragrance LLC",
  country: "United States",
  productName: "Oriental Floral Women's Eau de Parfum",
  sku: "001",
  estimatedQuantity: "2,000 bottles",
  targetMarket: "North America",
  message: "Please share the sample process.",
}

describe("inquiry validation", () => {
  it("rejects missing required business contact fields", () => {
    expect(
      validateInquiry({ ...validInquiry, email: " ", message: "" }),
    ).toEqual({
      ok: false,
      message: "Name, business email, and message are required.",
    })
  })

  it("preserves product context in the database payload", () => {
    const payload = buildInquiryPayload(validInquiry, "tenant-123")

    expect(payload.tenant_id).toBe("tenant-123")
    expect(payload.subject).toBe(
      "Request a Sample · Oriental Floral Women's Eau de Parfum · SKU 001",
    )
    expect(payload.message).toContain("Estimated Quantity: 2,000 bottles")
    expect(payload.message).toContain("Please share the sample process.")
  })
})
