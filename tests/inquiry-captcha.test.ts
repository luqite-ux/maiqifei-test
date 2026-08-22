import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { describe, it } from 'node:test'
import { createCaptcha, verifyCaptcha } from '../lib/inquiry-captcha.ts'

describe('inquiry CAPTCHA', () => {
  it('accepts the generated answer and rejects invalid challenges', () => {
    const secret = 'maiqifei-test-secret-at-least-32-characters'
    const challenge = createCaptcha(secret, 1_000)
    assert.ok(challenge.testAnswer)
    assert.deepEqual(verifyCaptcha({ secret, token: challenge.token, answer: challenge.testAnswer, now: 1_001 }), { ok: true })
    assert.deepEqual(verifyCaptcha({ secret, token: challenge.token, answer: 'ZZZZ', now: 1_001 }), { ok: false, code: 'invalid' })
    assert.deepEqual(verifyCaptcha({ secret, token: challenge.token, answer: challenge.testAnswer, now: 301_001 }), { ok: false, code: 'expired' })
  })

  it('verifies CAPTCHA before the inquiry insert', async () => {
    const source = await readFile(new URL('../app/api/inquiries/route.ts', import.meta.url), 'utf8')
    assert.ok(source.indexOf('verifyCaptcha') < source.indexOf('.insert('))
  })
})
