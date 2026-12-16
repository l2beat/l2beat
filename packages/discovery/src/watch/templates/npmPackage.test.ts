import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { npmPackage } from './npmPackage'

describe(npmPackage.name, () => {
  it('returns the latest version and its integrity', async () => {
    const fetch = mockFn().resolvesTo({
      name: '@scope/pkg',
      version: '1.2.3',
      dist: { integrity: 'sha512-abc', tarball: 'https://example.com/t.tgz' },
    })
    const result = await npmPackage.fetch(
      { name: '@scope/pkg' },
      { http: mockObject<HttpClient>({ fetch }) },
    )

    expect(result).toEqual({ version: '1.2.3', integrity: 'sha512-abc' })
    expect(fetch).toHaveBeenOnlyCalledWith(
      'https://registry.npmjs.org/%40scope%2Fpkg/latest',
      { headers: { accept: 'application/json' }, timeout: 30_000 },
    )
  })

  it('validates the package name', () => {
    for (const name of ['a b', '.hidden', '@scope/a/b', '../x', 'a?b']) {
      expect(npmPackage.params.safeValidate({ name }).success).toEqual(false)
    }
    for (const name of ['JSONStream', '@Scope/Pkg']) {
      expect(npmPackage.params.safeValidate({ name }).success).toEqual(true)
    }
  })
})
