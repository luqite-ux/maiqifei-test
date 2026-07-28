export const SESSION_COOKIE = "hq_admin_session"
export const TENANT_COOKIE = "hq_tenant_id"

export function sanitizeAdminUrl(value: string | undefined): string {
  return (value ?? "").trim().replace(/[\r\n]/g, "").replace(/\/$/, "")
}
