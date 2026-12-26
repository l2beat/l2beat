import type { AbstractTokenRecord } from '@l2beat/database'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import type { TokenDbClient } from '@l2beat/token-backend'
import { expect, mockFn } from 'earl'
import { TokenMapLoader } from './TokenMap'

const ADDRESS_A = '0x1111111111111111111111111111111111111111'
const ADDRESS_B = '0x2222222222222222222222222222222222222222'

// Why: matching runs every 10 s and the token database changes a few times a
// day, but a stale map leaves transfers matched to the wrong token.
// How: a fake token database whose version changes with its content.
describe(TokenMapLoader.name, () => {
  it('downloads the tokens once while nothing changes', async () => {
    const tokenDb = fakeTokenDb({ [ADDRESS_A]: 'A' })
    const loader = new TokenMapLoader(tokenDb.client)

    const first = await loader.load()
    const second = await loader.load()

    expect(symbols(first)).toEqual({ [ADDRESS_A]: 'A' })
    expect(second === first).toEqual(true)
    expect(tokenDb.download).toHaveBeenCalledTimes(1)
  })

  it('sees tokens added, edited and deleted between runs', async () => {
    const tokenDb = fakeTokenDb({ [ADDRESS_A]: 'A' })
    const loader = new TokenMapLoader(tokenDb.client)
    await loader.load()

    const changes: Tokens[] = [
      { [ADDRESS_A]: 'A', [ADDRESS_B]: 'B' },
      { [ADDRESS_A]: 'EDITED', [ADDRESS_B]: 'B' },
      { [ADDRESS_B]: 'B' },
    ]
    for (const tokens of changes) {
      tokenDb.change(tokens)
      expect(symbols(await loader.load())).toEqual(tokens)
    }
    expect(tokenDb.download).toHaveBeenCalledTimes(4)
  })

  it('drops an edit that was undone around the download', async () => {
    const tokenDb = fakeTokenDb({ [ADDRESS_A]: 'A' })
    const loader = new TokenMapLoader(tokenDb.client)
    tokenDb.version.executesOnce(async () => {
      const version = JSON.stringify({ [ADDRESS_A]: 'A' })
      tokenDb.change({ [ADDRESS_A]: 'MISTAKE' })
      return version
    })

    expect(symbols(await loader.load())).toEqual({ [ADDRESS_A]: 'MISTAKE' })
    tokenDb.change({ [ADDRESS_A]: 'A' })

    expect(symbols(await loader.load())).toEqual({ [ADDRESS_A]: 'A' })
  })

  it('fails the run when the version is unavailable, then recovers', async () => {
    const tokenDb = fakeTokenDb({ [ADDRESS_A]: 'A' })
    const loader = new TokenMapLoader(tokenDb.client)
    await loader.load()

    tokenDb.version.rejectsWithOnce(new Error('down'))
    await expect(loader.load()).toBeRejectedWith(
      'Token DB unavailable for matching',
    )

    expect(symbols(await loader.load())).toEqual({ [ADDRESS_A]: 'A' })
  })

  it('retries a download that failed after a change', async () => {
    const tokenDb = fakeTokenDb({ [ADDRESS_A]: 'A' })
    const loader = new TokenMapLoader(tokenDb.client)
    await loader.load()

    tokenDb.change({ [ADDRESS_A]: 'EDITED' })
    tokenDb.download.rejectsWithOnce(new Error('dropped connection'))
    await expect(loader.load()).toBeRejectedWith(
      'Token DB unavailable for matching',
    )

    expect(symbols(await loader.load())).toEqual({ [ADDRESS_A]: 'EDITED' })
  })
})

type Tokens = Record<string, string>

function fakeTokenDb(initial: Tokens) {
  let tokens = initial
  const version = mockFn(async () => JSON.stringify(tokens))
  const download = mockFn(async () => ({
    version: JSON.stringify(tokens),
    abstractTokens: Object.entries(tokens).map(([address, symbol]) => ({
      symbol,
      deployedTokens: [{ chain: 'ethereum', address }],
    })),
  }))
  return {
    version,
    download,
    change: (next: Tokens) => {
      tokens = next
    },
    client: {
      abstractTokens: {
        getAllWithDeployedTokensVersion: { query: version },
        getAllWithDeployedTokens: { query: download },
      },
    } as unknown as TokenDbClient,
  }
}

function symbols(
  tokenMap: ReadonlyMap<ChainSpecificAddress, AbstractTokenRecord>,
): Tokens {
  return Object.fromEntries(
    [...tokenMap].map(([key, token]) => [
      ChainSpecificAddress.address(key).toLowerCase(),
      token.symbol,
    ]),
  )
}
