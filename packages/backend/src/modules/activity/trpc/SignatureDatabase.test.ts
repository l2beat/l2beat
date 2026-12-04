import { expect, mockFn } from 'earl'
import { SignatureDatabase } from './SignatureDatabase'

describe(SignatureDatabase.name, () => {
  // Why: databases learn new signatures, so a selector with none today is
  // looked up again tomorrow, but not on every page load.
  it('looks a selector up again a day later', async () => {
    let now = 0
    const fetch = mockFn<(selector: string) => Promise<string[]>>()
      .resolvesToOnce([])
      .resolvesToOnce(['execute(address,uint256,bytes)'])
    const database = new SignatureDatabase(fetch, () => now)

    expect(await database.lookup('0xb61d27f6')).toEqual([])
    now = 60_000
    expect(await database.lookup('0xb61d27f6')).toEqual([])
    now = 25 * 60 * 60 * 1000
    expect(await database.lookup('0xb61d27f6')).toEqual([
      'execute(address,uint256,bytes)',
    ])
    expect(fetch).toHaveBeenCalledTimes(2)
  })
})
