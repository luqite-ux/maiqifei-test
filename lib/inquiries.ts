export type InquiryInput = {
  type: string
  name: string
  email: string
  phone?: string
  company?: string
  country?: string
  productName?: string
  sku?: string
  estimatedQuantity?: string
  targetMarket?: string
  message: string
  captchaToken: string
  captchaAnswer: string
  captchaScope: string
}

export function validateInquiry(
  input: InquiryInput,
): { ok: true } | { ok: false; message: string } {
  if (!input.name.trim() || !input.email.trim() || !input.message.trim()) {
    return {
      ok: false,
      message: "Name, business email, and message are required.",
    }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return { ok: false, message: "Please enter a valid business email." }
  }
  return { ok: true }
}

export function buildInquiryPayload(input: InquiryInput, tenantId: string) {
  const context = [
    input.country && `Country / Region: ${input.country}`,
    input.productName && `Product: ${input.productName}`,
    input.sku && `SKU: ${input.sku}`,
    input.estimatedQuantity &&
      `Estimated Quantity: ${input.estimatedQuantity}`,
    input.targetMarket && `Target Market: ${input.targetMarket}`,
  ].filter(Boolean)
  const subject = [
    input.type,
    input.productName,
    input.sku && `SKU ${input.sku}`,
  ]
    .filter(Boolean)
    .join(" · ")

  return {
    tenant_id: tenantId,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || null,
    company: input.company?.trim() || null,
    subject,
    message: `${context.join("\n")}${context.length ? "\n\n" : ""}${input.message.trim()}`,
    status: "unread",
  }
}

export async function submitInquiry(
  input: InquiryInput,
): Promise<{ ok: true; id: string } | { ok: false; message: string }> {
  const validation = validateInquiry(input)
  if (!validation.ok) return validation

  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  })
  const result = (await response.json().catch(() => null)) as
    | { ok: true; id: string }
    | { ok: false; message: string }
    | null

  if (!response.ok || !result?.ok) {
    return {
      ok: false,
      message:
        result && "message" in result
          ? result.message
          : "We could not send your inquiry. Please try again.",
    }
  }
  return result
}
