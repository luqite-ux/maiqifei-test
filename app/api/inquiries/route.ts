import { NextResponse } from "next/server"

import {
  buildInquiryPayload,
  type InquiryInput,
  validateInquiry,
} from "@/lib/inquiries"
import { createAdminClient } from "@/lib/supabase/server"
import { createSupabaseCaptchaContextFromEnv, verifyCaptchaSubmission } from "@/lib/inquiry-captcha"

export async function POST(request: Request) {
  let input: InquiryInput
  try {
    input = (await request.json()) as InquiryInput
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid inquiry request." },
      { status: 400 },
    )
  }

  const captchaSecret = process.env.CAPTCHA_SECRET?.trim()
  if (!captchaSecret) return NextResponse.json({ ok:false, message:"Verification service is temporarily unavailable." }, { status:503 })
  let captcha
  try {
    captcha = await verifyCaptchaSubmission({ secret: captchaSecret, ...createSupabaseCaptchaContextFromEnv(), scope: input.captchaScope ?? '', token: input.captchaToken ?? '', answer: input.captchaAnswer ?? '' })
  } catch {
    return NextResponse.json({ ok:false, message:"Verification service is temporarily unavailable." }, { status:503 })
  }
  if (!captcha.ok) return NextResponse.json({ ok:false, message:"The verification code is incorrect or expired. Please try again." }, { status:400 })

  const validation = validateInquiry(input)
  if (!validation.ok) {
    return NextResponse.json(validation, { status: 400 })
  }

  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!tenantId) {
    return NextResponse.json(
      {
        ok: false,
        message: "Inquiry service is temporarily unavailable. Please try again.",
      },
      { status: 503 },
    )
  }

  try {
    const { data, error } = await createAdminClient()
      .from("inquiries")
      .insert(buildInquiryPayload(input, tenantId))
      .select("id")
      .single()

    if (error || !data) {
      console.error("Inquiry insert failed", error?.code)
      return NextResponse.json(
        { ok: false, message: "We could not send your inquiry. Please try again." },
        { status: 500 },
      )
    }

    return NextResponse.json({ ok: true, id: data.id }, { status: 201 })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Inquiry service is temporarily unavailable. Please try again.",
      },
      { status: 503 },
    )
  }
}
