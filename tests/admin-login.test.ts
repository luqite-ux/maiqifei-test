import { describe, expect, it } from "vitest"

import {
  SESSION_COOKIE,
  TENANT_COOKIE,
  sanitizeAdminUrl,
} from "@/lib/admin-session"

describe("admin proxy session contract", () => {
  it("uses the shared cookie names", () => {
    expect(SESSION_COOKIE).toBe("hq_admin_session")
    expect(TENANT_COOKIE).toBe("hq_tenant_id")
  })

  it("removes trailing slashes and control characters from the admin URL", () => {
    expect(sanitizeAdminUrl("https://admin.globle-trade.com/\r\n")).toBe(
      "https://admin.globle-trade.com",
    )
  })
})
