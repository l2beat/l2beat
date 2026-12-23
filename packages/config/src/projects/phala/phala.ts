import {
  ChainSpecificAddress,
  EthereumAddress,
  UnixTime,
} from '@l2beat/shared-pure'
import { BADGES } from '../../common/badges'
import { REASON_FOR_BEING_OTHER } from '../../common/reasonsForBeingOther'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getOpStackDaTracking, opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('phala')

// historical OPSuccinctL2OutputOracle, unused since 2026-03 and no longer part
// of the discovered system after the v7 (U19) upgrade
const opSuccinctL2OutputOracle = EthereumAddress(
  '0xb45440830bd8D288bB2B5B01Be303ae60fc855d8',
)

export const phala: ScalingProject = opStackL2({
  addedAt: UnixTime(1734388655), // Dec-16-2024 10:37:35 PM UTC
  discovery,
  daTracking: [getOpStackDaTracking(discovery, { sinceBlock: 21418009 })],
  genesisTimestamp: UnixTime.fromDate(new Date('2024-12-16T22:14:09Z')),
  display: {
    name: 'Phala',
    warning:
      'The fault proof system is deployed but is not functional. The chain ID is not included in the superchain registry snapshot embedded in the op-program release that the dispute games commit to, causing the dispute game to panic during execution. Security relies entirely on the permissioned proposer and challengers.',
    slug: 'phala',
    description: `Phala is a cloud computing protocol which aims at offering developers a secure and efficient platform for deploying and managing AI-ready applications in a trusted environment (TEE).
      Phala rollup on Ethereum leverages the Op-Succinct stack, a combination of OP stack contracts and Zero-Knowledge Proofs (ZK) using the SP1 zkVM.`,
    links: {
      websites: ['https://phala.network/'],
      bridges: ['https://subbridge.io'],
      documentation: ['https://docs.phala.network/'],
      explorers: ['https://explorer.phala.network'],
      repositories: ['https://github.com/Phala-Network/'],
      socialMedia: [
        'https://x.com/PhalaNetwork',
        'https://discord.com/invite/phala-697726436211163147',
        'https://t.me/phalanetwork',
        'https://phala.network/blog',
        'https://linkedin.com/company/phala-network',
      ],
    },
  },
  chainConfig: {
    name: 'phala',
    chainId: 2035,
    explorerUrl: 'https://explorer.phala.network',
    sinceTimestamp: UnixTime.fromDate(new Date('2024-12-16T22:14:09Z')),
    gasTokens: ['ETH'],
    apis: [
      {
        type: 'blockscout',
        url: 'https://explorer.phala.network/api',
      },
      {
        type: 'rpc',
        url: 'https://rpc.phala.network/',
        callsPerMinute: 300,
      },
    ],
  },
  reasonsForBeingOther: [REASON_FOR_BEING_OTHER.NO_PROOFS],
  // nonTemplateProofSystem: {
  //   type: 'Validity',
  //   zkCatalogIds: [ProjectId('sp1hypercube')],
  // },
  nonTemplateTrackedTxs: [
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
        sinceTimestamp: UnixTime(1734388655),
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: opSuccinctL2OutputOracle,
        selector: '0x9ad84880',
        functionSignature:
          'function proposeL2Output(bytes32 _outputRoot, uint256 _l2BlockNumber, uint256 _l1BlockNumber, bytes _proof)',
        sinceTimestamp: UnixTime(1734388655),
        untilTimestamp: UnixTime(1746606971),
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: opSuccinctL2OutputOracle,
        selector: '0x59c3e00a', // non-optimistic mode
        functionSignature:
          'function proposeL2Output(bytes32 _outputRoot, uint256 _l2BlockNumber, uint256 _l1BlockNumber, bytes _proof, address _proverAddress)',
        sinceTimestamp: UnixTime(1746606971),
        untilTimestamp: UnixTime(1757405447),
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: opSuccinctL2OutputOracle,
        selector: '0x9aaab648', // optimistic mode
        functionSignature:
          'function proposeL2Output(bytes32 _outputRoot, uint256 _l2BlockNumber, bytes32 _l1BlockHash, uint256 _l1BlockNumber)',
        sinceTimestamp: UnixTime(1746606971),
        untilTimestamp: UnixTime(1768923887), // switched to PermissionedDisputeGame
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: opSuccinctL2OutputOracle,
        selector: '0xa4ee9d7b', // non-optimistic mode
        functionSignature:
          'function proposeL2Output(bytes32 _configName, bytes32 _outputRoot, uint256 _l2BlockNumber, uint256 _l1BlockNumber, bytes _proof, address _proverAddress)',
        topics: [
          '0xa7aaf2512769da4e444e3de247be2564225c2e7a8f74cfe528e46e17d24868e2', // OutputProposed (for anomaly detection support)
        ],
        sinceTimestamp: UnixTime(1757405447),
        untilTimestamp: UnixTime(1768923887), // switched to PermissionedDisputeGame
      },
    },
    // This state update tracked trxs still work after switching back to op-succinct
    {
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
        sinceTimestamp: UnixTime(1768923887), // switched to PermissionedDisputeGame
        untilTimestamp: UnixTime(1770000023), // last create submission timestamp
      },
    },
    {
      uses: [
        { type: 'liveness', subtype: 'stateUpdates' },
        { type: 'l2costs', subtype: 'stateUpdates' },
      ],
      query: {
        formula: 'functionCall',
        address: opSuccinctL2OutputOracle,
        selector: '0x7a41a035', // non-optimistic mode
        functionSignature:
          'function dgfProposeL2Output(bytes32 _configName, bytes32 _outputRoot, uint256 _l2BlockNumber, uint256 _l1BlockNumber, bytes _proof, address _proverAddress)',
        topics: [
          '0xa7aaf2512769da4e444e3de247be2564225c2e7a8f74cfe528e46e17d24868e2', // OutputProposed (for anomaly detection support)
        ],
        sinceTimestamp: UnixTime(1770000023),
        untilTimestamp: UnixTime(1773378287), // switched back to PermissionedDisputeGame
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
          discovery.getContract('DisputeGameFactory').address,
        ),
        selector: '0x82ecf2f6',
        functionSignature:
          'function create(uint32 _gameType, bytes32 _rootClaim, bytes _extraData) payable returns (address proxy_)',
        sinceTimestamp: UnixTime(1773404147), // switched to PermissionedDisputeGame
      },
    },
  ],
  associatedTokens: ['PHA', 'vPHA'],
  additionalBadges: [BADGES.RaaS.Conduit, BADGES.Stack.OPSuccinct],
  milestones: [
    {
      title: 'Switched back to Validity Proofs',
      url: 'https://etherscan.io/tx/0x45c9051bb25548d87a1498ea18f50c1c396c2c13494fbc60c947d367bb000a47',
      date: '2026-02-02T00:00:00Z',
      description: 'Phala switched back to OPSuccinct (SP1 ZK proofs).',
      type: 'general',
    },
    {
      title: 'Switched to Optimistic Proofs',
      url: 'https://etherscan.io/tx/0x72fd82354124671e3b28d78e70d9eec692ae7f119281ab473aa75f394f1b52ab',
      date: '2026-01-20T00:00:00Z',
      description:
        'Phala switched from OPSuccinct (SP1 ZK proofs) to PermissionedDisputeGame (optimistic fault proofs).',
      type: 'general',
    },
    {
      title: 'Plonky3 vulnerability patch',
      url: 'https://x.com/SuccinctLabs/status/1929773028034204121',
      date: '2025-06-04T00:00:00.00Z',
      description:
        'SP1 verifier is patched to fix critical vulnerability in Plonky3 proof system (SP1 dependency).',
      type: 'incident',
    },
    {
      title: 'Phala Network Launch',
      url: 'https://x.com/PhalaNetwork/status/1877052813383184606',
      date: '2025-01-08T00:00:00Z',
      description: 'Phala Network is live on Ethereum mainnet.',
      type: 'general',
    },
  ],
  isNodeAvailable: true,
  nodeSourceLink: 'https://github.com/succinctlabs/op-succinct/',
})
