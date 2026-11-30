import type { HttpClient } from '@l2beat/shared'
import { EthereumAddress } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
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

      it('ranks an unrecorded or unknown explorer last', async () => {
        for (const explorer of [undefined, 'blockscout:https://gone']) {
          const { client, httpClient } = setup({
            [PRIMARY]: 'Primary',
            [FALLBACK]: 'Fallback',
          })

          const source = await client.getContractSourceRankedAbove(
            ADDRESS,
            explorer,
          )

          expect(source?.name).toEqual('Primary')
          expect(httpClient.fetchRaw).toHaveBeenCalledTimes(1)
        }
      })

      describe('with a preferred explorer that does not answer', () => {
        let time: InstalledClock

        beforeEach(() => {
          time = install()
        })

        afterEach(() => {
          time.uninstall()
        })

        it('stops waiting for it', async () => {
          const { client } = setup({ [FALLBACK]: 'Fallback' })

          const result = client.getContractSourceRankedAbove(
            ADDRESS,
            `sourcify:${FALLBACK}`,
          )
          await time.tickAsync(10_000)

          expect(await result).toEqual(undefined)
        })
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

// Each explorer answers with the name of a verified contract or an HTTP
// status. An explorer missing from the answers never responds.
function setup(answers: Record<string, string | number>) {
  const httpClient = mockObject<HttpClient>({
    fetchRaw: mockFn().executes(async (url: string) => {
      const answer = Object.entries(answers).find(([prefix]) =>
        url.startsWith(prefix),
      )?.[1]
      if (answer === undefined) {
        return new Promise(() => {})
      }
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
