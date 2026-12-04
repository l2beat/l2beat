import type { HttpClient } from '@l2beat/shared'
import { EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { CombiningEtherscanClient } from './CombiningEtherscanClient'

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
