import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { chromeWebStore, parseUpdateCheck } from './chromeWebStore'

const ID = 'khfjgapjfcdoffmklchibpepboholpbe'

function response(app: string, check = '') {
  return `<?xml version="1.0" encoding="UTF-8"?><gupdate xmlns="http://www.google.com/update2/response" protocol="2.0" server="prod"><daystart elapsed_days="7275"/><app ${app}>${check}</app></gupdate>`
}

const OK = response(
  `appid="${ID}" cohort="1::" status="ok"`,
  '<updatecheck codebase="https://example.com/x.crx" hash_sha256="abc123" size="4096" status="ok" version="65"/>',
)

describe(chromeWebStore.name, () => {
  it('returns the served version and package hash', async () => {
    const fetchRaw = mockFn().resolvesTo(new Response(OK))
    const result = await chromeWebStore.fetch(
      { id: ID },
      { http: mockObject<HttpClient>({ fetchRaw }) },
    )

    expect(result).toEqual({ version: '65', sha256: 'abc123', size: 4096 })
    expect(fetchRaw).toHaveBeenOnlyCalledWith(
      `https://clients2.google.com/service/update2/crx?response=updatecheck&acceptformat=crx3&prodversion=999.0.0.0&x=id%3D${ID}%26uc`,
      { timeout: 30_000 },
    )
  })

  it('throws for an unknown extension', () => {
    expect(() =>
      parseUpdateCheck(
        ID,
        response(`appid="${ID}" status="error-unknownApplication"`),
      ),
    ).toThrow('Chrome Web Store update check failed')
  })

  it('throws when no package is offered', () => {
    expect(() =>
      parseUpdateCheck(
        ID,
        response(
          `appid="${ID}" status="ok"`,
          '<updatecheck status="noupdate"/>',
        ),
      ),
    ).toThrow('Chrome Web Store offers no package')
  })

  it('throws on an HTTP error', async () => {
    const fetchRaw = mockFn().resolvesTo(new Response('', { status: 503 }))
    await expect(
      chromeWebStore.fetch(
        { id: ID },
        { http: mockObject<HttpClient>({ fetchRaw }) },
      ),
    ).toBeRejectedWith('HTTP error: 503')
  })

  it('validates the id', () => {
    expect(
      chromeWebStore.params.safeValidate({ id: 'z'.repeat(32) }).success,
    ).toEqual(false)
  })
})
