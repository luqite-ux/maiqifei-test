import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { describe, it } from 'vitest'
import { createSupabaseCaptchaStore } from '../lib/inquiry-captcha.ts'

describe('inquiry CAPTCHA', () => {
  it('uses atomic issue and consume RPCs', async () => {
    const calls: string[] = []
    const store = createSupabaseCaptchaStore({
      supabaseUrl: 'https://example.supabase.co',
      serviceRoleKey: 'service-role-key',
      fetch: (async (url: string | URL | Request) => {
        calls.push(String(url))
        return new Response('true', { status: 200, headers: { 'content-type': 'application/json' } })
      }) as typeof fetch,
    })
    const base = { tenantId: '00000000-0000-4000-8000-000000000000', siteScopeHash: 's', formScopeHash: 'f', challengeHash: 'c', tokenHash: 't' }
    await store.issue({ ...base, expiresAt: Date.now() + 1000 })
    await store.consume(base)
    assert.ok(calls.some((url) => url.includes('issue_inquiry_captcha_challenge')))
    assert.ok(calls.some((url) => url.includes('consume_inquiry_captcha_challenge')))
  })

  it('verifies and consumes CAPTCHA before the inquiry insert', async () => {
    const source = await readFile(new URL('../app/api/inquiries/route.ts', import.meta.url), 'utf8')
    assert.ok(source.indexOf('verifyCaptchaSubmission') < source.indexOf('.insert('))
    assert.match(source, /createSupabaseCaptchaContextFromEnv/)
  })
})
