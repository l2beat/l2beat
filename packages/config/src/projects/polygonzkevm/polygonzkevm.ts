import {
  ChainSpecificAddress,
  EthereumAddress,
  UnixTime,
} from '@l2beat/shared-pure'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { agglayer } from '../../templates/agglayer'

const discovery = new ProjectDiscovery('polygonzkevm')
const bridge = discovery.getContract('AgglayerBridge')

const chainId = 1101
// Last L2 block 33391890: the sequencer stopped after Polygon's announced sunset
const archivedAt = UnixTime(1783094144) // 2026-07-03T15:55:44Z

export const polygonzkevm: ScalingProject = agglayer({
  capability: 'universal',
  addedAt: UnixTime(1679651674), // 2023-03-24T09:54:34Z
  archivedAt,
  display: {
    name: 'Polygon zkEVM',
    slug: 'polygonzkevm',
    description: 'Polygon zkEVM is an EVM-compatible L2 built by Polygon Labs.',
    links: {
      websites: ['https://polygon.technology/polygon-zkevm'],
      bridges: ['https://portal.polygon.technology/bridge'],
      documentation: ['https://docs.polygon.technology/zkEVM/'],
      explorers: ['https://zkevm.polygonscan.com/'],
      repositories: [
        'https://github.com/0xPolygon/zkevm-node',
        'https://github.com/0xPolygon/',
      ],
      socialMedia: [
        'https://x.com/0xPolygon',
        'https://t.me/polygonofficial',
        'https://reddit.com/r/0xPolygon/',
        'https://discord.com/invite/0xPolygonCommunity',
        'https://discord.com/invite/0xpolygonRnD',
        'https://polygon.technology/blog',
      ],
      other: [
        'https://rollup.codes/polygon-zkevm',
        'https://growthepie.com/chains/polygon-zkevm',
      ],
    },
  },
  discovery,
  associatedTokens: ['POL', 'MATIC'],
  nonTemplateTrackedTxs: [
    {
      uses: [
        {
          type: 'liveness',
          subtype: 'stateUpdates',
        },
        {
          type: 'l2costs',
          subtype: 'stateUpdates',
        },
      ],
      query: {
        formula: 'functionCall',
        address: EthereumAddress('0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2'),
        selector: '0x1489ed10',
        functionSignature:
          'function verifyBatchesTrustedAggregator(uint32,uint64,uint64,uint64,bytes32,bytes32,address,bytes32[24])',
        sinceTimestamp: UnixTime(1707822059),
        untilTimestamp: UnixTime(1764753203),
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'batchSubmissions' },
        { type: 'l2costs', subtype: 'batchSubmissions' },
      ],
      query: {
        formula: 'functionCall',
        address: EthereumAddress('0x519E42c24163192Dca44CD3fBDCEBF6be9130987'),
        selector: '0xb910e0f9',
        functionSignature:
          'function sequenceBatches(tuple(bytes transactions, bytes32 forcedGlobalExitRoot, uint64 forcedTimestamp, bytes32 forcedBlockHashL1)[] batches, uint32 l1InfoTreeLeafCount, uint64 maxSequenceTimestamp, bytes32 expectedFinalAccInputHash, address l2Coinbase)',
        sinceTimestamp: UnixTime(1736943371),
        untilTimestamp: UnixTime(1764753203),
      },
    },
  ],
  nonTemplateEscrows: [
    discovery.getEscrowDetails({
      address: bridge.address,
      tokens: '*',
      sharedEscrow: {
        type: 'AggLayer',
        nativeAsset: 'etherPreminted',
        premintedAmount: '200000000000000000000000000',
      },
    }),
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0x70E70e58ed7B1Cec0D8ef7464072ED8A52d755eB',
      ),
      tokens: ['USDC'],
      description:
        'Custom Bridge escrow for USDC bridged to PolygonZkEVM allowing for a custom L2 tokens contract.',
    }),
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0xf0CDE1E7F0FAD79771cd526b1Eb0A12F69582C01',
      ),
      tokens: ['wstETH'],
      description:
        'Custom Bridge escrow for wstETH bridged to PolygonZkEVM allowing for a custom L2 tokens contract.',
    }),
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0x4A27aC91c5cD3768F140ECabDe3FC2B2d92eDb98',
      ),
      tokens: ['DAI', 'sDAI'],
      description:
        'Custom Bridge escrow for DAI bridged to PolygonZkEVM allowing for a custom L2 tokens contract.',
    }),
  ],
  chainConfig: {
    name: 'polygonzkevm',
    chainId,
    explorerUrl: 'https://zkevm.polygonscan.com',
    coingeckoPlatform: 'polygon-zkevm',
    sinceTimestamp: UnixTime(1679679015),
    untilTimestamp: archivedAt,
    multicallContracts: [
      {
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        batchSize: 150,
        sinceBlock: 57746,
        version: '3',
      },
    ],
    apis: [
      {
        type: 'rpc',
        url: 'https://zkevm-rpc.com',
        callsPerMinute: 3000,
      },
      { type: 'etherscan', chainId },
      { type: 'blockscoutV2', url: 'https://zkevm.blockscout.com/api/v2' },
    ],
  },
  milestones: [
    {
      title: 'Polygon zkEVM sunsets',
      url: 'https://forum.polygon.technology/t/polygon-zkevm-mainnet-beta-sunset-claim-your-funds/21856',
      date: '2026-07-03T00:00:00Z',
      description:
        'The sequencer stops; wallet funds move to Ethereum, DeFi funds do not.',
      type: 'general',
    },
    {
      title: 'Migration to Pessimistic Proofs',
      url: 'https://etherscan.io/tx/0xd8eb9f7bf7594d047e0c8b254b3893eb05daf692b1688adaacd21af144efe2a5#eventlog',
      date: '2025-12-03',
      description:
        'Polygon zkEVM stops validating the full L2 state and moves to bridge accounting proofs.',
      type: 'general',
    },
    {
      title: 'Polygon zkEVM Etrog upgrade',
      url: 'https://docs.polygon.technology/tools/zkevm/architecture/protocol/etrog-upgrade',
      date: '2024-02-13',
      description: 'Polygon zkEVM is upgraded to the Polygon Etrog version.',
      type: 'general',
    },
    {
      title: 'Polygon zkEVM Mainnet Beta is Live',
      url: 'https://polygon.technology/blog/polygon-zkevm-mainnet-beta-is-live?utm_source=twitter&utm_medium=social&utm_campaign=zkevm-launch&utm_term=mainnet-beta-live&utm_content=blog',
      date: '2023-03-27T00:00:00Z',
      description: 'Polygon zkEVM public beta launched.',
      type: 'general',
    },
  ],
})
