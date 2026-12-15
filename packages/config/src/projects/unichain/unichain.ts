import {
  ChainSpecificAddress,
  EthereumAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { DERIVATION, SOA } from '../../common'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getOpStackDaTracking, opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('unichain')
const genesisTimestamp = UnixTime(1730748359)
const chainId = 130
// Unichain and OP Mainnet moved to one shared DisputeGameFactory, AnchorStateRegistry and ETHLockbox
const sharedDisputeGameSince = UnixTime(1797259451) // 2026-12-14T14:44:11Z

export const unichain: ScalingProject = opStackL2({
  ecosystemInfo: {
    id: ProjectId('superchain'),
    isPartOfSuperchain: true,
  },
  addedAt: UnixTime(1739318400), // 2025-02-11T00:00:00Z
  discovery,
  daTracking: [
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      sinceBlock: 21116363,
      untilBlock: 26299498, // batcherHash rotation
      inbox: EthereumAddress('0xFf00000000000000000000000000000000000130'),
      sequencers: [
        EthereumAddress('0x2F60A5184c63ca94f82a27100643DbAbe4F3f7Fd'),
      ],
    },
    getOpStackDaTracking(discovery, {
      sinceBlock: 26299498, // batcherHash rotation
    }),
  ],
  additionalPurposes: ['Exchange'],
  display: {
    name: 'Unichain',
    aliases: ['Uniswap'],
    slug: 'unichain',
    stateValidationImage: 'opfp',
    description:
      'Unichain is a faster, cheaper L2 designed to be the home for DeFi and the home for multichain liquidity.',
    stacks: ['OP Stack'],
    links: {
      websites: ['https://unichain.org/'],
      bridges: ['https://unichain.org/bridge'],
      documentation: ['https://docs.unichain.org/docs'],
      explorers: ['https://uniscan.xyz/', 'https://unichain.blockscout.com/'],
      socialMedia: [
        'https://x.com/unichain',
        'https://discord.com/invite/uniswap',
      ],
      other: ['https://growthepie.com/chains/unichain'],
    },
  },
  interopConfig: {
    name: 'Unichain Canonical',
    durationSplit: {
      lockAndMint: [
        {
          label: 'L1 -> L2',
          transferTypes: [
            'opstack.L1ToL2Transfer',
            'opstack-standardbridge.L1ToL2Transfer',
          ],
        },
        {
          label: 'L2 -> L1',
          transferTypes: [
            'opstack.L2ToL1Transfer',
            'opstack-standardbridge.L2ToL1Transfer',
          ],
        },
      ],
    },
    plugins: [
      {
        chain: 'unichain',
        plugin: 'opstack',
        bridgeType: 'lockAndMint',
      },
      {
        chain: 'unichain',
        plugin: 'opstack-standardbridge',
        bridgeType: 'lockAndMint',
      },
    ],
    type: 'canonical',
  },
  hasSuperchainScUpgrades: true,
  scopeOfAssessment: {
    inScope: [
      SOA.l1Contracts,
      SOA.l2Contracts,
      SOA.gasToken,
      SOA.derivationSpec,
      SOA.sourceCodeToProgramHash,
    ],
    notInScope: [SOA.specToSourceCode, SOA.sequencerPolicy, SOA.nonGasTokens],
  },
  hasProperSecurityCouncil: true,
  nodeSourceLink:
    'https://github.com/ethereum-optimism/optimism/tree/develop/op-node',
  associatedTokens: ['UNI'],
  nonTemplateExcludedTokens: ['USDC'],
  genesisTimestamp,
  stateDerivation: DERIVATION.OPSTACK('UNICHAIN'),
  isNodeAvailable: true,
  nonTemplateTrackedTxs: [
    {
      uses: [
        { type: 'liveness', subtype: 'batchSubmissions' },
        { type: 'l2costs', subtype: 'batchSubmissions' },
      ],
      query: {
        formula: 'transfer',
        from: ChainSpecificAddress.address(
          discovery.getContractValue<ChainSpecificAddress>(
            'SystemConfig',
            'batcherHash',
          ),
        ),
        to: ChainSpecificAddress.address(
          discovery.getContractValue<ChainSpecificAddress>(
            'SystemConfig',
            'sequencerInbox',
          ),
        ),
        sinceTimestamp: genesisTimestamp,
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: EthereumAddress('0x2F12d621a16e2d3285929C9996f478508951dFe4'),
        selector: '0x82ecf2f6',
        functionSignature:
          'function create(uint32 _gameType, bytes32 _rootClaim, bytes _extraData) payable returns (address proxy_)',
        sinceTimestamp: genesisTimestamp,
        untilTimestamp: sharedDisputeGameSince,
      },
    },
    {
      // DisputeGameFactory shared with OP Mainnet: the proposer's games cover both chains,
      // so each chain counts half of its cost.
      _hackCostMultiplier: 0.5,
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: ChainSpecificAddress.address(
          discovery.getContract('DisputeGameFactory').address,
        ),
        selector: '0x82ecf2f6',
        functionSignature:
          'function create(uint32 _gameType, bytes32 _rootClaim, bytes _extraData) payable returns (address proxy_)',
        sharedWith: [ProjectId('optimism')],
        sinceTimestamp: sharedDisputeGameSince,
      },
    },
  ],
  nonTemplateEscrows: [
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0x755610f5Be536Ad7afBAa7c10F3E938Ea3aa1877',
      ),
      tokens: ['wstETH'],
      description:
        'wstETH Vault for custom wstETH Gateway. Fully controlled by Lido governance.',
    }),
  ],
  chainConfig: {
    name: 'unichain',
    chainId,
    coingeckoPlatform: 'unichain',
    explorerUrl: 'https://uniscan.xyz',
    multicallContracts: [
      {
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        batchSize: 150,
        sinceBlock: 1,
        version: '3',
      },
    ],
    sinceTimestamp: genesisTimestamp,
    apis: [
      {
        type: 'rpc',
        url: 'https://mainnet.unichain.org',
        callsPerMinute: 300,
      },
      { type: 'etherscan', chainId },
    ],
  },
  ossificationHistory: discovery.getOssificationHistory(genesisTimestamp),
  milestones: [
    {
      title: 'UNIfication proposal executed',
      url: 'https://www.tally.xyz/gov/uniswap/proposal/93',
      description:
        'Uniswap governance enabled protocol fees, burned 100M UNI, and routed Unichain fees to UNI burn.',
      date: '2025-12-27T00:00:00Z',
      type: 'general',
    },
    {
      title: 'Unichain flashblocks are live',
      url: 'https://blog.uniswap.org/flashblocks-are-live',
      description:
        'Unichain hits 200ms sub-blocks inside Trusted Execution Environments.',
      date: '2025-08-14T00:00:00Z',
      type: 'general',
    },
    {
      title: 'TEE-based block building & fair ordering',
      url: 'https://blog.uniswap.org/rollup-boost-is-live-on-unichain',
      description:
        'Unichain implements block building in TEE with MEV protection and fair ordering.',
      date: '2025-05-01T00:00:00Z',
      type: 'general',
    },
    {
      title: 'Mainnet Launch',
      url: 'https://x.com/unichain/status/1889313993296064770',
      date: '2025-02-12T00:00:00Z',
      type: 'general',
    },
  ],
})
