import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { DERIVATION, REASON_FOR_BEING_OTHER } from '../../common'
import { BADGES } from '../../common/badges'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getOpStackDaTracking, opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('bob')
const chainStart = UnixTime(1712861989)

export const bob: ScalingProject = opStackL2({
  ecosystemInfo: {
    id: ProjectId('superchain'),
    isPartOfSuperchain: true,
  },
  addedAt: UnixTime(1714521600), // 2024-05-01T00:00:00Z
  discovery,
  daTracking: [
    getOpStackDaTracking(discovery, { sinceBlock: 19634330 }),
    // Kailua proposals from the proposer, which carry their intermediate output
    // commitments: one KailuaTreasury per game type, until the guardian moved the
    // respected game type back to the PermissionedDisputeGame (2026-09-16).
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x0fbc22b052f4745bc9f80760d2d47e4993f36746',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 22940885,
      untilBlock: 22987605,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x72284bbb177b13db6f7b703846eedfb24914b764',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 22991167,
      untilBlock: 23266673,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x0e4152204995877df34bd26d6dab78baf9393ae2',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 23277312,
      untilBlock: 23924561,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x220c56bcb401001e5d218604c143d38da107fc4a',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 23929991,
      untilBlock: 23940152,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x6f27a23fc28c18eb2c268bfe1d575e051ad94420',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 23943854,
      untilBlock: 24531025,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0xe99af5f4c60e06beb3827f4ffdd06e88c55fb895',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 24537231,
      untilBlock: 24576453,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x9b3e1661bccaf907893b71e4016c01513ae9263c',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 24585400,
      untilBlock: 25021343,
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      inbox: '0x9937033cc967eed9d753e31c77d2f146d002ae53',
      sequencers: ['0x7cb1022d30b9860c36b243e7b181a1d46f618c69'],
      sinceBlock: 25029159,
      untilBlock: 25986618,
    },
  ],
  additionalBadges: [BADGES.RaaS.Conduit],
  additionalPurposes: ['Bitcoin DApps'],
  isPartOfSuperchain: true,
  reasonsForBeingOther: [REASON_FOR_BEING_OTHER.NO_PROOFS],
  display: {
    name: 'BOB',
    headerWarning:
      'BOB is winding down and is planned to halt on March 20, 2027. See the [announcement](https://www.gobob.xyz/en/blog/doubling-down-on-bob-gateway) and the [migration guide](https://www.gobob.xyz/en/blog/asset-migration-guide). Assets that came through the native bridge can be claimed on Ethereum for 12 months after the halt. Assets bridged any other way must leave before it.',
    warning:
      'The fault proof system is deployed but is not functional. The dispute game commits to an op-program release that predates the Jovian hardfork active on the chain, so it cannot derive current blocks and no dispute can be resolved correctly by execution. Security relies entirely on the permissioned proposer and challengers.',
    aliases: ['Build on Bitcoin'],
    slug: 'bob',
    description:
      "BOB (Build on Bitcoin) is an OP Stack rollup that aims to natively support the Bitcoin stack. The current implementation supports a variety of canonical and external bridging for BTC-related assets and a tBTC-v2 LightRelay smart contract for verifying Bitcoin transaction proofs through their blocks' headers on the L2.",
    links: {
      websites: ['https://gobob.xyz'],
      bridges: ['https://app.gobob.xyz'],
      documentation: ['https://docs.gobob.xyz'],
      explorers: ['https://explorer.gobob.xyz?'],
      repositories: ['https://github.com/bob-collective'],
      socialMedia: [
        'https://twitter.com/build_on_bob',
        'https://discord.com/invite/gobob',
        'https://t.me/gobobxyz',
        'https://youtube.com/@BuildOnBitcoin',
      ],
    },
  },
  nonTemplateEscrows: [
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0x091dF5E1284E49fA682407096aD34cfD42B95B72',
      ),
      tokens: ['wstETH'],
    }),
  ],
  genesisTimestamp: UnixTime(1712861989),
  nonTemplateExcludedTokens: ['SolvBTC', 'SolvBTC.BBN'],
  isNodeAvailable: true,
  nodeSourceLink:
    'https://github.com/ethereum-optimism/optimism/tree/develop/op-node',
  stateDerivation: DERIVATION.OPSTACK('BOB'),
  milestones: [
    {
      title: 'Withdrawals fall back to the permissioned game',
      url: 'https://etherscan.io/tx/0x6f54452af0caf09baf9e3c24b167cc850901088082dff2a244a5c39b1dee3bc7',
      date: '2026-09-16T00:00:00.00Z',
      description:
        'Guardian moves the respected game type back to the PermissionedDisputeGame; Kailua proposals stop.',
      type: 'general',
    },
    {
      title: 'Kona derivation bug',
      url: 'https://github.com/op-rs/kona/issues/3108',
      date: '2025-12-05T00:00:00Z',
      description:
        'To fix a bug in the Kona derivation, the proof system is updated and a state root manually resolved.',
      type: 'incident',
    },
    {
      title: 'Proof System Intervention',
      url: 'https://app.blocksec.com/explorer/tx/eth/0xa065f636adfc7cdf08007ee81303028fa4daf291279a75a5ae1d3a975acce806?line=7',
      date: '2025-07-24T00:00:00Z',
      description:
        'A state root proposal is manually resolved after changing the finalization config.',
      type: 'incident',
    },
    {
      title: 'OP Kailua Upgrade',
      url: 'https://x.com/build_on_bob/status/1948369793796689925',
      date: '2025-07-17T00:00:00Z',
      description:
        'BOB returns to the rollup section by using a hybrid zk fault proof system.',
      type: 'general',
    },
    {
      title: 'Phase 1: Optimistic BOB',
      url: 'https://x.com/build_on_bob/status/1763642185101004914',
      date: '2024-05-01T00:00:00Z',
      description: 'BOB bootstrapping as an Optimistic Rollup on Ethereum.',
      type: 'general',
    },
  ],
  associatedTokens: ['BOB'],
  chainConfig: {
    name: 'bob',
    chainId: 60808,
    coingeckoPlatform: 'bob-network',
    explorerUrl: 'https://explorer.gobob.xyz',
    sinceTimestamp: chainStart,
    apis: [
      { type: 'rpc', url: 'https://rpc.gobob.xyz/', callsPerMinute: 300 },
      { type: 'blockscout', url: 'https://explorer.gobob.xyz/api' },
    ],
  },
  ossificationHistory: discovery.getOssificationHistory(chainStart),
})
