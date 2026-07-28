import bcrypt from "bcryptjs"
import { randomBytes } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"

import { SESSION_COOKIE, TENANT_COOKIE } from "@/lib/admin-session"
import { createAdminClient } from "@/lib/supabase/server"

const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()

function loginRedirect(request: NextRequest, error: string) {
  const url = new URL("/admin/login", request.url)
  url.searchParams.set("error", error)
  return NextResponse.redirect(url, 303)
}

export async function POST(request: NextRequest) {
  if (!tenantId) return loginRedirect(request, "Tenant is not configured.")
  const form = await request.formData()
  const email = String(form.get("email") ?? "").trim().toLowerCase()
  const password = String(form.get("password") ?? "")
  if (!email || !password) {
    return loginRedirect(request, "Email and password are required.")
  }

  const client = createAdminClient()
  const { data: user, error } = await client
    .from("admin_users")
    .select("id,email,password_hash,is_active,tenant_id")
    .eq("email", email)
    .eq("tenant_id", tenantId)
    .maybeSingle()
  if (error || !user || !user.is_active) {
    return loginRedirect(request, "Invalid email or password.")
  }
  if (!(await bcrypt.compare(password, user.password_hash))) {
    return loginRedirect(request, "Invalid email or password.")
  }

  const token = randomBytes(32).toString("hex")
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  const { error: sessionError } = await client
    .from("admin_user_sessions")
    .insert({
      admin_user_id: user.id,
      token,
      expires_at: expiresAt.toISOString(),
      ip: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null,
      user_agent: request.headers.get("user-agent"),
    })
  if (sessionError) {
    return loginRedirect(request, "Could not start a session.")
  }

  const response = NextResponse.redirect(new URL("/admin", request.url), 303)
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  }
  response.cookies.set(SESSION_COOKIE, token, cookieOptions)
  response.cookies.set(TENANT_COOKIE, tenantId, cookieOptions)
  return response
}
