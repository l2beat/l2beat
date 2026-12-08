import { EthereumAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { REASON_FOR_BEING_OTHER } from '../../common'
import { BADGES } from '../../common/badges'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('thebinaryholdings')

export const thebinaryholdings: ScalingProject = opStackL2({
  ecosystemInfo: {
    id: ProjectId('superchain'),
    isPartOfSuperchain: false,
  },
  addedAt: UnixTime(1726668186), // 2024-09-18T14:03:06Z
  archivedAt: UnixTime(1737676800), // 2025-01-24T00:00:00.000Z,
  discovery,
  daTracking: [
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      sinceBlock: 20175709, // first batch of the original batcher
      untilBlock: 21394748, // batcher rotation, last old-batcher batch @ 21308840
      inbox: EthereumAddress('0xFF00000000000000000000000000000000000624'),
      sequencers: [
        EthereumAddress('0x7f9D9c1BCE1062E1077845eA39a0303429600a06'),
      ],
    },
    {
      type: 'ethereum',
      daLayer: ProjectId('ethereum'),
      sinceBlock: 21394748, // first batch of the rotated batcher
      untilBlock: 22594787, // last batch, chain dormant since
      inbox: EthereumAddress('0xFF00000000000000000000000000000000000624'),
      sequencers: [
        EthereumAddress('0x68d5BBf3a01ECbB47CE38Cf64a7d6C0eA618040f'),
      ],
    },
  ],
  additionalBadges: [BADGES.RaaS.Zeeve],
  associatedTokens: ['BNRY'],
  reasonsForBeingOther: [REASON_FOR_BEING_OTHER.NO_PROOFS],
  display: {
    name: 'The Binary Holdings',
    slug: 'thebinaryholdings',
    shortName: 'Binary',
    description:
      'The Binary Holdings is a web3 infrastructure that integrates into telecommunication and banking apps to increase user engagement, retention, and ARPU (Average Revenue Per User) - while rewarding users for their engagement. It uses its own token (BNRY) for gas.',
    links: {
      websites: ['https://thebinaryholdings.com/'],
      documentation: ['https://docs.thebinaryholdings.com/'],
      explorers: ['https://explorer.thebinaryholdings.com'],
      socialMedia: [
        'https://twitter.com/thebinaryhldgs',
        'https://t.me/tbhofficialchat',
        'https://discord.gg/wCXJmTBGr2',
      ],
    },
  },
  chainConfig: {
    name: 'thebinaryholdings',
    chainId: 624,
    gasTokens: ['BNRY'],
    apis: [
      {
        type: 'rpc',
        url: 'https://rpc.zero.thebinaryholdings.com',
        callsPerMinute: 600,
      },
    ],
  },
  genesisTimestamp: UnixTime(1719397465),
  isNodeAvailable: 'UnderReview',
  milestones: [],
  nonTemplateOptimismPortalEscrowTokens: ['BNRY'],
})
