import { EthereumAddress } from '@l2beat/shared-pure'

import { getMulticall3Config } from '../discovery/provider/multicall/MulticallConfig'
import type { MulticallConfig } from '../discovery/provider/multicall/types'
import type { EtherscanUnsupportedMethods } from '../utils/IEtherscanClient'

type OneOrMany<T> = T | T[]

interface ChainConfig {
  name: string
  chainId: number
  // See: https://github.com/safe-global/safe-core-sdk/blob/9b64da33bc55615349d527909d4b792e05bb9826/packages/protocol-kit/src/utils/eip-3770/config.ts
  shortName: string
  explorer: OneOrMany<
    | {
        type: 'etherscan'
        customUrl?: string
        unsupported?: EtherscanUnsupportedMethods
      }
    | {
        type: 'blockscout' | 'routescan'
        url: string
        unsupported?: EtherscanUnsupportedMethods
      }
    | { type: 'sourcify'; url?: string }
  >
  multicall: MulticallConfig | undefined
  coingeckoPlatform?: string
}

export const chains: ChainConfig[] = [
  {
    name: 'ethereum',
    chainId: 1,
    shortName: 'eth',
    multicall: getMulticall3Config(14353601),
    // Sourcify only for contracts Etherscan has not verified. It also serves
    // partial matches (the bytecode matches but the metadata hash, and so the
    // original source text, does not), which count as verified.
    explorer: [{ type: 'etherscan' }, { type: 'sourcify' }],
    coingeckoPlatform: 'ethereum',
  },
  {
    name: 'arbitrum',
    chainId: 42161,
    shortName: 'arb1',
    multicall: getMulticall3Config(7654707),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'arbitrum-one',
  },
  {
    name: 'nova',
    chainId: 42170,
    shortName: 'arb-nova',
    multicall: getMulticall3Config(1746963),
    explorer: {
      type: 'blockscout',
      url: 'https://arbitrum-nova.blockscout.com/api',
    },
    coingeckoPlatform: 'arbitrum-nova',
  },
  {
    name: 'robinhood',
    chainId: 4663,
    shortName: 'robinhood',
    multicall: getMulticall3Config(406),
    explorer: [
      { type: 'etherscan' },
      { type: 'sourcify' },
      {
        type: 'blockscout',
        url: 'https://robinhoodchain.blockscout.com/api',
      },
    ],
  },
  {
    name: 'optimism',
    chainId: 10,
    shortName: 'oeth',
    multicall: getMulticall3Config(4286263),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'optimistic-ethereum',
  },
  {
    name: 'polygonpos',
    chainId: 137,
    shortName: 'matic',
    multicall: getMulticall3Config(25770160),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'bsc',
    chainId: 56,
    shortName: 'bnb',
    multicall: getMulticall3Config(15921452),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'avalanche',
    chainId: 43114,
    shortName: 'avax',
    multicall: getMulticall3Config(11907934),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'celo',
    chainId: 42220,
    shortName: 'celo',
    multicall: getMulticall3Config(13112599),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'celo',
  },
  {
    name: 'linea',
    chainId: 59144,
    shortName: 'linea',
    multicall: getMulticall3Config(42),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'linea',
  },
  {
    name: 'base',
    chainId: 8453,
    shortName: 'base',
    multicall: getMulticall3Config(5022),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'base',
  },
  {
    name: 'polygonzkevm',
    chainId: 1101,
    shortName: 'zkevm',
    multicall: getMulticall3Config(57746),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'gnosis',
    chainId: 100,
    shortName: 'gno',
    multicall: getMulticall3Config(21022491),
    explorer: [
      { type: 'etherscan' },
      { type: 'blockscout', url: 'https://gnosis.blockscout.com/api' },
    ],
  },
  {
    name: 'zksync2',
    chainId: 324,
    shortName: 'zksync',
    multicall: getMulticall3Config(
      3908235,
      EthereumAddress('0xF9cda624FBC7e059355ce98a31693d299FACd963'),
    ),
    explorer: [
      {
        type: 'etherscan',
        customUrl: 'https://block-explorer-api.mainnet.zksync.io/api',
      },
      // EVM-bytecode contracts (run by the EVM emulator) are often verified
      // only on Sourcify, e.g. the canonical Safe singletons
      { type: 'sourcify' },
    ],
    coingeckoPlatform: 'zksync',
  },
  {
    name: 'sepolia',
    chainId: 11155111,
    shortName: 'sep',
    multicall: getMulticall3Config(751532),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'scroll',
    chainId: 534352,
    shortName: 'scr',
    multicall: getMulticall3Config(14),
    explorer: [
      { type: 'sourcify' },
      { type: 'blockscout', url: 'https://scrollscan.com/api' },
    ],
    coingeckoPlatform: 'scroll',
  },
  {
    name: 'mantle',
    chainId: 5000,
    shortName: 'mantle',
    multicall: getMulticall3Config(304717),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'mantle',
  },
  {
    name: 'metis',
    chainId: 1088,
    shortName: 'metis-andromeda',
    multicall: getMulticall3Config(2338552),
    explorer: {
      type: 'blockscout',
      url: 'https://andromeda-explorer.metis.io/api',
    },
    coingeckoPlatform: 'metis',
  },
  {
    name: 'bobanetwork',
    chainId: 288,
    shortName: 'boba',
    multicall: getMulticall3Config(446859),
    explorer: {
      type: 'routescan',
      url: 'https://api.routescan.io/v2/network/mainnet/evm/288/etherscan/api',
    },
    coingeckoPlatform: 'boba',
  },
  {
    name: 'mode',
    chainId: 34443,
    shortName: 'mode',
    multicall: getMulticall3Config(2465882),
    explorer: {
      type: 'routescan',
      url: 'https://api.routescan.io/v2/network/mainnet/evm/34443/etherscan/api',
    },
    coingeckoPlatform: 'mode',
  },
  {
    name: 'zora',
    chainId: 7777777,
    shortName: 'zora',
    multicall: getMulticall3Config(5882),
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.zora.energy/api',
    },
    coingeckoPlatform: 'zora',
  },
  {
    name: 'mantapacific',
    chainId: 169,
    shortName: 'manta',
    multicall: getMulticall3Config(332890),
    explorer: {
      type: 'blockscout',
      url: 'https://pacific-explorer.manta.network/api',
    },
    coingeckoPlatform: 'manta',
  },
  {
    name: 'blast',
    chainId: 81457,
    shortName: 'blastmainnet',
    multicall: getMulticall3Config(88189),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'blast',
  },
  {
    name: 'kinto',
    chainId: 7887,
    shortName: 'kinto',
    multicall: getMulticall3Config(
      218560,
      EthereumAddress('0x2cc0188fA85FD8Ce748C7Df6066873fdcfaD95e9'),
    ),
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.kinto.xyz/api',
    },
  },
  {
    name: 'unichain',
    chainId: 130,
    shortName: 'unichain',
    multicall: getMulticall3Config(8000000),
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'unichain',
  },
  {
    name: 'hyperevm',
    chainId: 999,
    shortName: 'hyperevm',
    multicall: getMulticall3Config(13051),
    explorer: { type: 'etherscan' },
  },
  {
    name: 'ink',
    chainId: 57073,
    shortName: 'ink',
    multicall: getMulticall3Config(
      1,
      EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
    ),
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.inkonchain.com/api',
    },
    coingeckoPlatform: 'ink',
  },
  {
    name: 'everclear',
    chainId: 25327,
    shortName: 'everclear',
    multicall: undefined,
    explorer: {
      type: 'blockscout',
      url: 'https://scan.everclear.org/api',
    },
  },
  {
    name: 'zircuit',
    chainId: 48900,
    shortName: 'zircuit',
    multicall: undefined,
    explorer: { type: 'sourcify' },
    coingeckoPlatform: 'zircuit',
  },
  {
    name: 'katana',
    chainId: 747474,
    shortName: 'katana',
    multicall: undefined,
    explorer: { type: 'etherscan' },
    coingeckoPlatform: 'katana',
  },
  {
    name: 'facet',
    chainId: 1027303,
    shortName: 'facet',
    multicall: undefined,
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.facet.org/api',
    },
  },
  {
    name: 'gateway',
    chainId: 9075,
    shortName: 'gateway',
    multicall: undefined,
    explorer: {
      type: 'routescan',
      url: 'https://block-explorer-api.era-gateway-mainnet.zksync.dev/api',
    },
  },
  {
    name: 'taiko',
    chainId: 167000,
    shortName: 'taiko',
    multicall: undefined,
    explorer: { type: 'etherscan' },
  },
  {
    name: 'zama',
    chainId: 261131,
    shortName: 'zama',
    multicall: undefined,
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.mainnet.zama.org/api',
    },
  },
  {
    name: 'ethereal',
    chainId: 5064014,
    shortName: 'ethereal',
    multicall: undefined,
    explorer: {
      type: 'sourcify',
      url: 'https://contracts.conduit.xyz',
    },
  },
  {
    name: 'jovay',
    chainId: 5734951,
    shortName: 'jovay',
    multicall: undefined,
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.jovay.io/l2/api',
    },
  },
  {
    name: 'ethscriptions',
    chainId: 61166,
    shortName: 'ethscr',
    multicall: undefined,
    explorer: {
      type: 'blockscout',
      url: 'https://explorer.ethscriptions.com/api',
    },
  },
  {
    name: 'roninnetwork',
    chainId: 2020,
    shortName: 'ronin',
    multicall: getMulticall3Config(1),
    explorer: {
      type: 'blockscout',
      url: 'https://ronin.blockscout.com/api',
    },
    coingeckoPlatform: 'ronin',
  },
  {
    name: 'sxnetwork',
    chainId: 4162,
    shortName: 'sxr',
    multicall: getMulticall3Config(7208281),
    // SX's explorer asks for a login since 2026-11-16. Sourcify does not know
    // this chain, so its contracts need `manualSourcePaths`.
    explorer: { type: 'sourcify' },
  },
  {
    name: 'earnm',
    chainId: 32766,
    shortName: 'earnm',
    multicall: getMulticall3Config(10461),
    explorer: {
      type: 'blockscout',
      url: 'https://earnm-mainnet.explorer.alchemy.com/api',
    },
  },
  {
    name: 'edgechain',
    chainId: 3343,
    shortName: 'edge',
    multicall: getMulticall3Config(2121),
    explorer: { type: 'sourcify' },
  },
] as const satisfies ChainConfig[]
