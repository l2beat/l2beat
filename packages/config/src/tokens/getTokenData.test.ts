import {
  assert,
  ChainConverter,
  ChainId,
  EthereumAddress,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import isEqual from 'lodash/isEqual'
import { join } from 'path'
import { chains } from '../processing/chains'
import { createTokenWriter } from './getTokenData'
import type { GeneratedToken } from './types'
import { readGeneratedFile, readTokensFile } from './utils/fsIntegration'
import { ScriptLogger } from './utils/ScriptLogger'

const SOURCE_FILE_PATH = join(__dirname, 'tokens.jsonc')
const OUTPUT_FILE_PATH = join(__dirname, 'generated.json')

describe('tokens script', () => {
  const logger = ScriptLogger.SILENT
  const tokensFile = readTokensFile(SOURCE_FILE_PATH, logger)
  const generatedFile = readGeneratedFile(OUTPUT_FILE_PATH, logger)

  it('normalizes once and checkpoints every change before the next fetch', () => {
    const first = {
      ...generatedFile.tokens[0],
      name: 'First',
      address: EthereumAddress.ZERO,
      excludeFromTotal: undefined,
    }
    const last = {
      ...first,
      address: EthereumAddress('0x0000000000000000000000000000000000000001'),
      name: 'Last',
    }
    const added = {
      ...first,
      address: EthereumAddress('0x0000000000000000000000000000000000000002'),
      name: 'Added',
    }
    const snapshots: string[] = []
    const save = createTokenWriter(
      [last, first],
      new ChainConverter(chains),
      (tokens) => snapshots.push(JSON.stringify(tokens)),
    )

    save(first)
    save({ ...last, bridgedUsing: undefined })
    expect(snapshots).toEqual([JSON.stringify([first, last])])

    const changed = { ...last, excludeFromTotal: true as const }
    save(changed)
    save(added)
    save({ ...added })
    save({ ...changed, excludeFromTotal: undefined })

    expect(snapshots).toEqual([
      JSON.stringify([first, last]),
      JSON.stringify([first, changed]),
      JSON.stringify([added, first, changed]),
      JSON.stringify([added, first, last]),
    ])
  })

  it('every source has corresponding output entry', () => {
    for (const [chain, tokens] of Object.entries(tokensFile)) {
      const chainNumber = chains.find((x) => x.name === chain)?.chainId
      assert(chainNumber, `Unknown chain ${chain}`)
      const chainId = ChainId(chainNumber)

      for (const source of tokens) {
        const output: GeneratedToken | undefined = generatedFile.tokens.find(
          (x: GeneratedToken) =>
            x.chainId === chainId && x.address === source.address,
        )

        assert(
          output,
          `${chain}:${source.symbol} is missing in generated.json. Please run "pnpm tokens"`,
        )

        for (const [key, value] of Object.entries(source)) {
          if (!isEqual(output[key as keyof typeof output], value))
            throw new Error(
              `${chain}:${source.symbol} has different ${key} in generated.json. Please run "pnpm tokens"`,
            )
        }
      }
    }
  })

  it('every output entry has corresponding source', () => {
    for (const output of generatedFile.tokens) {
      const chainName = chains.find((x) => x.chainId === +output.chainId)?.name
      assert(chainName, `Unknown chain ${output.chainId.toString()}`)

      const source = tokensFile[chainName].find(
        (x) => x.address === output.address,
      )

      assert(
        source,
        `${chainName}:${output.symbol} is missing in tokens.json. Please run "pnpm tokens"`,
      )
    }
  })
})
