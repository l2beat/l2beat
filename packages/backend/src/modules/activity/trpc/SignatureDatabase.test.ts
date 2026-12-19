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

  // Why: the backend runs for weeks and kept every selector it ever looked
  // up, expired ones too.
  it('forgets the oldest lookup once it holds a thousand', async () => {
    const fetch = mockFn<(selector: string) => Promise<string[]>>().resolvesTo(
      [],
    )
    const database = new SignatureDatabase(fetch, () => 0)
    for (let i = 0; i <= 1_000; i++) {
      await database.lookup(`0x${i.toString(16).padStart(8, '0')}`)
    }

    await database.lookup('0x000003e8')
    expect(fetch).toHaveBeenCalledTimes(1_001)
    await database.lookup('0x00000000')
    expect(fetch).toHaveBeenCalledTimes(1_002)
  })
})
