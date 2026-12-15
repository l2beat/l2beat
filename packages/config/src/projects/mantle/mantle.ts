import {
  ChainSpecificAddress,
  EthereumAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { BADGES } from '../../common/badges'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getOpStackDaTracking, opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('mantle')
const genesisTimestamp = UnixTime(1688314886)

export const mantle: ScalingProject = opStackL2({
  addedAt: UnixTime(1680782525), // 2023-04-06T12:02:05Z
  discovery,
  genesisTimestamp,
  display: {
    name: 'Mantle',
    aliases: ['BitDAO'],
    slug: 'mantle',
    description:
      'Mantle is a modular general-purpose Ethereum rollup. Transaction data is posted to Ethereum blobs and state transitions are validated onchain via OP Succinct ZK validity proofs (SP1). Its design philosophy aims to offer users a less costly and more user-friendly experience, provide developers with a simpler and more flexible development environment, and deliver a comprehensive set of infrastructure for the next wave of mass-adopted dApps.',
    links: {
      websites: ['https://mantle.xyz/'],
      bridges: ['https://bridge.mantle.xyz'],
      documentation: ['https://docs-v2.mantle.xyz/'],
      explorers: ['https://explorer.mantle.xyz/'],
      repositories: ['https://github.com/mantlenetworkio'],
      socialMedia: [
        'https://discord.gg/0xMantle',
        'https://x.com/Mantle_Official',
        'https://medium.com/0xmantle',
        'https://t.me/mantlenetwork',
      ],
      other: ['https://growthepie.com/chains/mantle'],
    },
  },
  nonTemplateExcludedTokens: ['SolvBTC', 'SolvBTC.BBN', 'FBTC'],
  nonTemplateOptimismPortalEscrowTokens: ['MNT'],
  chainConfig: {
    name: 'mantle',
    chainId: 5000,
    explorerUrl: 'https://explorer.mantle.xyz',
    sinceTimestamp: genesisTimestamp,
    gasTokens: ['MNT'],
    multicallContracts: [
      {
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        batchSize: 150,
        sinceBlock: 304717,
        version: '3',
      },
    ],
    coingeckoPlatform: 'mantle',
    apis: [
      {
        type: 'rpc',
        url: 'https://rpc.mantle.xyz',
        callsPerMinute: 300,
      },
      { type: 'etherscan', chainId: 5000 },
      {
        type: 'blockscout',
        url: 'https://explorer.mantle.xyz/api',
      },
    ],
  },
  activityConfig: {
    type: 'block',
    startBlock: 1,
    // first Mantle v2 (Tectonic) block with the L1-info deposit tx
    adjustCount: { type: 'SubtractOneSinceBlock', blockNumber: 61171947 },
  },
  ossificationHistory: discovery.getOssificationHistory(genesisTimestamp, {
    // OPSuccinctL2OutputOracle verifier set to the SP1VerifierGateway 0x3B60 (tx
    // 0xa29314393be594bcb4caad62ff4a282f108031aa8c58ff649bbfe82453903365). Before,
    // from 1767768479, it called the immutable SP1Verifier v5.0.0 0x0459 directly,
    // so no shared-sp1 change reached it. The Groth16 gateway it used from
    // 1758005207 is not critical.
    'shared-sp1': UnixTime(1777434335),
  }),
  nonTemplateProofSystem: {
    type: 'Validity',
    zkCatalogIds: [ProjectId('sp1hypercube')],
  },

  nonTemplateTrackedTxs: [
    {
      uses: [
        { type: 'liveness', subtype: 'batchSubmissions' },
        { type: 'l2costs', subtype: 'batchSubmissions' },
      ],
      query: {
        formula: 'transfer',
        from: EthereumAddress('0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749'),
        to: EthereumAddress('0xFFEEDDCcBbAA0000000000000000000000000000'),
        sinceTimestamp: UnixTime(1688314886),
        untilTimestamp: UnixTime(1796872547), // batcherHash rotation
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'batchSubmissions' },
        { type: 'l2costs', subtype: 'batchSubmissions' },
      ],
      query: {
        formula: 'transfer',
        from: ChainSpecificAddress.address(
          ChainSpecificAddress(
            discovery.getContractValue('SystemConfig', 'batcherHash'),
          ),
        ),
        to: ChainSpecificAddress.address(
          ChainSpecificAddress(
            discovery.getContractValue('SystemConfig', 'sequencerInbox'),
          ),
        ),
        sinceTimestamp: UnixTime(1796872547), // batcherHash rotation
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: ChainSpecificAddress.address(
          discovery.getContract('OPSuccinctL2OutputOracle').address,
        ),
        selector: '0x9aaab648', // optimistic mode (since genesis now disabled, optimistic mode toggle can reactivate it)
        functionSignature:
          'function proposeL2Output(bytes32 _outputRoot, uint256 _l2BlockNumber, bytes32 _l1BlockHash, uint256 _l1BlockNumber)',
        sinceTimestamp: UnixTime(1688314886),
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: ChainSpecificAddress.address(
          discovery.getContract('OPSuccinctL2OutputOracle').address,
        ),
        selector: '0x9ad84880', // non-optimistic mode
        functionSignature:
          'function proposeL2Output(bytes32 _outputRoot, uint256 _l2BlockNumber, uint256 _l1BlockNumber, bytes _proof)',
        sinceTimestamp: UnixTime(1758008591),
      },
    },
  ],
  daTracking: [
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      sinceBlock: 19434945,
      untilBlock: 26597044, // batcherHash rotation
      inbox: EthereumAddress('0xFFEEDDCcBbAA0000000000000000000000000000'),
      sequencers: [
        EthereumAddress('0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749'),
      ],
    },
    getOpStackDaTracking(discovery, {
      sinceBlock: 26597044, // batcherHash rotation
    }),
  ],
  associatedTokens: ['MNT'],
  additionalBadges: [BADGES.Stack.OPSuccinct],
  milestones: [
    {
      title: 'Arsia upgrade: full Ethereum DA',
      url: 'https://etherscan.io/tx/0xa9f65671c6b80206db6f058626a8702cf9171dc5d5ab7e382bf124d2b0e1e55a',
      date: '2026-04-16T00:00:00.00Z',
      description:
        'EigenDA code path removed; DA is Ethereum only. Mantle reclassified as a rollup.',
      type: 'general',
    },
    {
      title: 'Upgrade to OP Succinct',
      url: 'https://x.com/Mantle_Official/status/1967936628678430965',
      date: '2025-09-16T00:00:00.00Z',
      description:
        'Mantle upgrades to OP Succinct, integrating ZK proofs for state validation.',
      type: 'general',
    },
    {
      title: 'Move to EigenDA',
      url: 'https://github.com/mantlenetworkio/mantle-v2/releases/tag/v1.1.1',
      date: '2025-03-19T00:00:00.00Z',
      description:
        'Mantle deactivates MantleDA and data availability migrates to EigenDA.',
      type: 'general',
    },
    {
      title: 'Mainnet Launch',
      url: 'https://www.mantle.xyz/blog/announcements/mantle-network-mainnet-alpha',
      date: '2023-07-14T00:00:00.00Z',
      description: 'Mantle is live on mainnet.',
      type: 'general',
    },
    {
      title: 'Mainnet v2 Tectonic Upgrade',
      url: 'https://www.mantle.xyz/blog/announcements/mantle-completes-mainnet-v2-tectonic-upgrade',
      date: '2024-03-15T00:00:00.00Z',
      description: 'Mantle completes Mainnet v2 Tectonic Upgrade.',
      type: 'general',
    },
    {
      title: 'MNT token migration begins',
      url: 'https://www.mantle.xyz/blog/announcements/bit-to-mnt-user-guide',
      date: '2023-07-11T00:00:00.00Z',
      description: 'Users can exchange their BIT tokens to MNT tokens.',
      type: 'general',
    },
  ],
  isNodeAvailable: true,
  nodeSourceLink: 'https://github.com/succinctlabs/op-succinct/',
})
