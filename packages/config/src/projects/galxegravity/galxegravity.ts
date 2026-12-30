import { EthereumAddress, UnixTime } from '@l2beat/shared-pure'
import { REASON_FOR_BEING_OTHER } from '../../common'
import { BADGES } from '../../common/badges'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { orbitStackL2 } from '../../templates/orbitStack'

const discovery = new ProjectDiscovery('galxegravity')

export const galxegravity: ScalingProject = orbitStackL2({
  addedAt: UnixTime(1719415787), // 2024-06-26T15:29:47Z
  archivedAt: UnixTime(1793777507), // 2026-11-04T07:31:47Z, last batcher tx — Alpha Mainnet sunset per 2026-07-22 announcement, operations concluded 2026-11-01; successor is Gravity L1
  discovery,
  additionalBadges: [BADGES.RaaS.Conduit],
  associatedTokens: ['G'],
  reasonsForBeingOther: [
    REASON_FOR_BEING_OTHER.CLOSED_PROOFS,
    REASON_FOR_BEING_OTHER.SMALL_DAC,
  ],
  display: {
    name: 'Gravity',
    aliases: ['Galxe'],
    slug: 'galxegravity',
    headerWarning:
      'Gravity Alpha Mainnet was [sunset on November 1, 2026](https://x.com/GravityChain/status/2098079560138977516) and operations migrated to the Gravity L1. The L2 bridge and staking are closed; users who still hold assets on the L2 should follow the migration guidance from the Gravity team.',
    description:
      'Gravity is an Optimium built on the Orbit stack. It features onchain questing and has its own gas token - G. Other Galxe products are aiming to integrate with the L2 and a future migration to an L1 of the same name is planned.',
    links: {
      websites: ['https://gravity.xyz'],
      bridges: ['https://bridge.gravity.xyz/'],
      documentation: ['https://docs.gravity.xyz/'],
      explorers: ['https://gscan.xyz/', 'https://explorer.gravity.xyz/'],
      repositories: ['https://github.com/Galxe'],
      socialMedia: [
        'https://x.com/GravityChain',
        'https://discord.com/invite/Gravity-Chain',
        'https://t.me/GravityChain',
      ],
    },
  },
  isNodeAvailable: true,
  bridge: discovery.getContract('Bridge'),
  rollupProxy: discovery.getContract('RollupProxy'),
  sequencerInbox: discovery.getContract('SequencerInbox'),
  activityConfig: {
    type: 'block',
    adjustCount: { type: 'SubtractOne' },
    startBlock: 1,
  },
  chainConfig: {
    name: 'galxegravity',
    coingeckoPlatform: 'gravity-alpha',
    chainId: 1625,
    explorerUrl: 'https://gscan.xyz',
    sinceTimestamp: UnixTime(1716054191), // block 1 TS
    untilTimestamp: UnixTime(1793777507), // 2026-11-04T07:31:47Z
    multicallContracts: [
      {
        sinceBlock: 52682,
        batchSize: 150,
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        version: '3',
      },
    ],
    gasTokens: ['G'],
    apis: [
      { type: 'rpc', url: 'https://rpc.gravity.xyz', callsPerMinute: 600 },
      { type: 'blockscout', url: 'https://explorer.gravity.xyz/api' },
      { type: 'blockscoutV2', url: 'https://explorer.gravity.xyz/api/v2' },
    ],
  },
  milestones: [
    {
      title: 'Gravity starts using Blobstream',
      url: 'https://etherscan.io/tx/0x89bb6d5ad4aee106eb3057f96b1c3dc685bc40dc798d267f429c486b114fbd25',
      date: '2025-04-28T00:00:00Z',
      description:
        'Upgraded ChallengeManager contract to the version that uses Celestia with Blobstream bridge.',
      type: 'general',
    },
    {
      title: 'Gravity stops using Celestia',
      url: 'https://etherscan.io/tx/0x55fefaa9e30fdcbd6dbaeba2d032922e707f83504a47edaf4da7523ec2d09e58',
      date: '2025-11-18T00:00:00Z',
      description:
        'Gravity stops using Celestia and switches to ArbOS v32 with a DAC for data availability.',
      type: 'general',
    },
  ],
})
