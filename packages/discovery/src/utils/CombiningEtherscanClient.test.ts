import type { HttpClient } from '@l2beat/shared'
import { EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import {
  CombiningEtherscanClient,
  describeFailure,
} from './CombiningEtherscanClient'

const PRIMARY = 'https://primary.example'
const FALLBACK = 'https://fallback.example'
const ADDRESS = EthereumAddress.random()

describe(CombiningEtherscanClient.name, () => {
  describe(CombiningEtherscanClient.prototype.getContractSource.name, () => {
    it('records the explorer that returned the verified source', async () => {
      const { client } = setup({ [PRIMARY]: 404, [FALLBACK]: 'Fallback' })

      const source = await client.getContractSource(ADDRESS)

      expect(source.name).toEqual('Fallback')
      expect(source.explorer).toEqual(`sourcify:${FALLBACK}`)
    })

    // Why: when every explorer failed, the log said only that none could
    // fetch, so nobody could tell an outage from a wrong key
    it('names the contract and how each explorer failed when all fail', async () => {
      const { client } = setup({ [PRIMARY]: 400, [FALLBACK]: 403 })

      await expect(client.getContractSource(ADDRESS)).toBeRejectedWith(
        `No client could fetch contract source of ${ADDRESS}: sourcify: HTTP 400, sourcify: HTTP 403`,
      )
    })

    // Why: an outage of the first explorer read as "unverified" because the
    // fallback did not know the contract
    it('throws when the first explorer fails and the fallback has no verified source', async () => {
      const { client } = setup({ [PRIMARY]: 400, [FALLBACK]: 404 })

      await expect(client.getContractSource(ADDRESS)).toBeRejectedWith(
        `No client could fetch contract source of ${ADDRESS}: sourcify: HTTP 400`,
      )
    })

    it('returns the verified source of the fallback when the first explorer fails', async () => {
      const { client } = setup({ [PRIMARY]: 400, [FALLBACK]: 'Fallback' })

      const source = await client.getContractSource(ADDRESS)

      expect(source.isVerified).toEqual(true)
      expect(source.name).toEqual('Fallback')
      expect(source.explorer).toEqual(`sourcify:${FALLBACK}`)
    })

    it('returns an unverified source when the first explorer has none and the fallback fails', async () => {
      const { client } = setup({ [PRIMARY]: 404, [FALLBACK]: 400 })

      const source = await client.getContractSource(ADDRESS)

      expect(source.isVerified).toEqual(false)
    })

    it('returns an unverified source when no explorer has a verified one', async () => {
      const { client } = setup({ [PRIMARY]: 404, [FALLBACK]: 404 })

      const source = await client.getContractSource(ADDRESS)

      expect(source.isVerified).toEqual(false)
    })
  })

  describe(describeFailure.name, () => {
    class ExplorerError extends Error {}
    const coded = (message: string, code: string) =>
      Object.assign(new Error(message), { code })

    it('gives the status, the network code or the kind of error', () => {
      expect(
        describeFailure(new Error('HTTP error', { cause: { status: 429 } })),
      ).toEqual('HTTP 429')
      // As fetchWithTimeout throws it: the cause of the failed fetch
      expect(
        describeFailure(coded('connect ECONNREFUSED ::1:443', 'ECONNREFUSED')),
      ).toEqual('ECONNREFUSED')
      expect(
        describeFailure(
          new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } }),
        ),
      ).toEqual('ENOTFOUND')
      expect(
        describeFailure(
          new AggregateError(
            [coded('a', 'ETIMEDOUT'), coded('b', 'ENETUNREACH')],
            'a; b',
          ),
        ),
      ).toEqual('ETIMEDOUT')
      expect(describeFailure(new ExplorerError('Max rate'))).toEqual(
        'ExplorerError',
      )
      expect(describeFailure(new TypeError('Invalid response'))).toEqual(
        'TypeError',
      )
      expect(describeFailure('down')).toEqual('unknown error')
    })

    it('leaves out everything that can hold a key', () => {
      const url = 'https://explorer.example/api?apikey=SECRET123'
      const worded = new Error(`GET ${url}`, { cause: { code: url, url } })
      const named = Object.assign(new ExplorerError('refused'), { name: url })

      expect(describeFailure(worded)).toEqual('Error')
      expect(describeFailure(coded('refused', 'SECRET123'))).toEqual('Error')
      expect(describeFailure(named)).toEqual('Error')
    })
  })

  describe(
    CombiningEtherscanClient.prototype.getContractSourceRankedAbove.name,
    () => {
      it('asks only the explorers ranked above the recorded one', async () => {
        const { client, httpClient } = setup({
          [PRIMARY]: 'Primary',
          [FALLBACK]: 'Fallback',
        })

        const source = await client.getContractSourceRankedAbove(
          ADDRESS,
          `sourcify:${FALLBACK}`,
        )

        expect(source?.name).toEqual('Primary')
        expect(source?.explorer).toEqual(`sourcify:${PRIMARY}`)
        expect(httpClient.fetchRaw).toHaveBeenCalledTimes(1)
      })

      it('asks nothing when the top explorer is recorded', async () => {
        const { client, httpClient } = setup({
          [PRIMARY]: 'Primary',
          [FALLBACK]: 'Fallback',
        })

        const source = await client.getContractSourceRankedAbove(
          ADDRESS,
          `sourcify:${PRIMARY}`,
        )

        expect(source).toEqual(undefined)
        expect(httpClient.fetchRaw).not.toHaveBeenCalled()
      })

      it('ranks an unrecorded explorer last', async () => {
        const { client, httpClient } = setup({
          [PRIMARY]: 404,
          [FALLBACK]: 'Fallback',
        })

        const source = await client.getContractSourceRankedAbove(
          ADDRESS,
          undefined,
        )

        expect(source).toEqual(undefined)
        expect(httpClient.fetchRaw).toHaveBeenCalledTimes(1)
      })

      it('ranks an explorer no longer configured below every configured one', async () => {
        const { client } = setup({ [PRIMARY]: 404, [FALLBACK]: 'Fallback' })

        const source = await client.getContractSourceRankedAbove(
          ADDRESS,
          'blockscout:https://removed.example',
        )

        expect(source?.name).toEqual('Fallback')
        expect(source?.explorer).toEqual(`sourcify:${FALLBACK}`)
      })

      it('asks a preferred explorer once, without retrying', async () => {
        const { client, httpClient } = setup({
          [PRIMARY]: 429,
          [FALLBACK]: 'Fallback',
        })

        const source = await client.getContractSourceRankedAbove(
          ADDRESS,
          `sourcify:${FALLBACK}`,
        )

        expect(source).toEqual(undefined)
        expect(httpClient.fetchRaw).toHaveBeenCalledTimes(1)
      })

      it('returns nothing when the preferred explorers fail or lack a verified source', async () => {
        for (const primary of [404, 400]) {
          const { client } = setup({
            [PRIMARY]: primary,
            [FALLBACK]: 'Fallback',
          })

          const source = await client.getContractSourceRankedAbove(
            ADDRESS,
            `sourcify:${FALLBACK}`,
          )

          expect(source).toEqual(undefined)
        }
      })
    },
  )
})

// Each explorer answers with the name of a verified contract or an HTTP status.
function setup(answers: Record<string, string | number>) {
  const httpClient = mockObject<HttpClient>({
    fetchRaw: mockFn().executes(async (url: string) => {
      const [, answer] = Object.entries(answers).find(([prefix]) =>
        url.startsWith(prefix),
      ) ?? [url, 404]
      if (typeof answer === 'number') {
        return { status: answer, ok: false, json: async () => ({}) }
      }
      return { status: 200, ok: true, json: async () => sourcify(answer) }
    }),
  })
  const client = new CombiningEtherscanClient(httpClient, [
    { type: 'sourcify', chainId: 1, url: PRIMARY },
    { type: 'sourcify', chainId: 1, url: FALLBACK },
  ])
  return { client, httpClient }
}

function sourcify(name: string) {
  return {
    abi: [],
    compilation: {
      language: 'Solidity',
      compiler: 'solc',
      compilerVersion: '0.8.28+commit.7893614a',
      compilerSettings: {},
      name,
      fullyQualifiedName: `src/${name}.sol:${name}`,
    },
    creationBytecode: { transformationValues: null },
    sources: { [`src/${name}.sol`]: { content: `contract ${name} {}` } },
    deployment: { transactionHash: null },
  }
}
