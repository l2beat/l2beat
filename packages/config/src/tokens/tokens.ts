/*

                         === IMPORTANT REQUIREMENTS ===
                        Please read before adding tokens

ETHBEAT cannot and will not track every possible token. Adding a large number of
obscure coins will only introduce noise and unnecessary work while not providing
visible benefits.

You can check the detailed steps on how to add new tokens in the tvl.md file in the repository.
*/

import {
  AssetId,
  assert,
  type LegacyToken,
  UnixTime,
} from '@l2beat/shared-pure'
import type { ChainConfig } from '../types'
import generated from './generated.json'
import { GeneratedToken } from './types'

export function getTokenList(chains: ChainConfig[]): LegacyToken[] {
  return getGeneratedTokenList(chains)
}

export function getGeneratedTokenList(chains: ChainConfig[]): LegacyToken[] {
  const chainsById = new Map<number, ChainConfig>()
  for (const chain of chains) {
    if (chain.chainId !== undefined && !chainsById.has(chain.chainId)) {
      chainsById.set(chain.chainId, chain)
    }
  }
  return generated.tokens.map((t) =>
    toToken(GeneratedToken.parse(t), chainsById),
  )
}

function toToken(
  generated: GeneratedToken,
  chainsById: Map<number, ChainConfig>,
): LegacyToken {
  const chain = chainsById.get(+generated.chainId)
  assert(chain, `Chain not found for ${generated.symbol}`)
  assert(
    chain.sinceTimestamp,
    `Token added for chain without sinceTimestamp ${chain.name}`,
  )

  const sinceTimestamp = UnixTime(
    Math.max(
      generated.deploymentTimestamp,
      chain.sinceTimestamp,
      generated.coingeckoListingTimestamp,
    ),
  )

  return {
    id: AssetId.create(chain.name, generated.address),
    ...generated,
    chainName: chain.name,
    url:
      generated.address && chain.explorerUrl
        ? `${chain.explorerUrl}/address/${generated.address}`
        : undefined,
    sinceTimestamp,
  }
}
