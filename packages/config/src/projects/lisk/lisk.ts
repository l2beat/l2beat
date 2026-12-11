import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { REASON_FOR_BEING_OTHER } from '../../common'
import { BADGES } from '../../common/badges'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getOpStackDaTracking, opStackL2 } from '../../templates/opStack'

const discovery = new ProjectDiscovery('lisk')
const archivedAt = UnixTime(1794250800) // 2026-11-09T19:00:00Z, last successfully indexed TVS hour

export const lisk: ScalingProject = opStackL2({
  ecosystemInfo: {
    id: ProjectId('superchain'),
    isPartOfSuperchain: true,
  },
  addedAt: UnixTime(1731369600), // 2024-11-12T00:00:00Z
  archivedAt,
  discovery,
  daTracking: [getOpStackDaTracking(discovery, { sinceBlock: 19788851 })],
  genesisTimestamp: UnixTime(1714728793),
  associatedTokens: ['LSK'],
  additionalBadges: [BADGES.RaaS.Gelato, BADGES.Other.MigratedFromL1],
  reasonsForBeingOther: [REASON_FOR_BEING_OTHER.NO_PROOFS],
  display: {
    name: 'Lisk',
    warning:
      'The fault proof system is deployed but is not functional. The chain ID is not included in the superchain registry snapshot embedded in the op-program release that the dispute games commit to, causing the dispute game to panic during execution. Security relies entirely on the permissioned proposer and challengers.',
    slug: 'lisk',
    headerWarning:
      'Lisk Chain shut down on November 2, 2026. The Lisk Portal and Lisk Bridge are closed, and Lisk plans a manual claims process for assets left on the chain in January 2027. See the [announcement](https://lisk.com/blog/posts/lisk-chain-has-closed/).',
    description:
      'Lisk is an OP stack rollup on Ethereum that migrated from the L1 blockchain of the same name.',
    links: {
      websites: ['https://lisk.com/'],
      bridges: ['https://bridge.lisk.com/', 'https://portal.lisk.com/'],
      documentation: ['https://docs.lisk.com/'],
      explorers: ['https://blockscout.lisk.com/'],
      repositories: ['https://github.com/LiskHQ/lisk-node'],
      socialMedia: [
        'https://x.com/LiskHQ',
        'https://discord.com/invite/lisk',
        'https://lisk.chat/',
        'https://reddit.com/r/lisk/',
        'https://facebook.com/LiskHQ',
        'https://linkedin.com/company/lisk',
        'https://instagram.com/lisk_blockchain',
        'https://t.me/Lisk_HQ',
        'https://youtube.com/channel/UCuqpGfg_bOQ8Ja4pj811PWg',
      ],
      other: ['https://growthepie.com/chains/lisk'],
    },
  },
  milestones: [
    {
      title: 'Lisk Chain shuts down',
      url: 'https://lisk.com/blog/posts/lisk-chain-has-closed/',
      date: '2026-11-02T00:00:00Z',
      description:
        'The Lisk Portal and Lisk Bridge close, two days after the announced October 31 date.',
      type: 'general',
    },
    {
      title: 'Lisk Chain shutdown announcement',
      url: 'https://web.archive.org/web/20260906072429/https://lisk.com/blog/posts/introducing-the-new-lisk',
      date: '2026-08-25T00:00:00Z',
      description:
        'Lisk announces its chain will shut down on October 31, 2026. Live projects will migrate to Celo.',
      type: 'general',
    },
    {
      title: 'Mainnet Launch',
      url: 'https://lisk.com/blog/posts/lisk-user-mainnet-is-live/',
      date: '2024-11-12T00:00:00Z',
      description: 'Lisk launches its User Mainnet.',
      type: 'general',
    },
  ],
  l1StandardBridgePremintedTokens: ['LSK'],
  nonTemplateExcludedTokens: ['USDC', 'wstETH'],
  // not ready yet, check this PR https://github.com/ethereum-optimism/superchain-registry/pull/234 or the prepared links in `DERIVATION.OPSTACK('LISK')`
  // stateDerivation: DERIVATION.OPSTACK('LISK'),
  isNodeAvailable: true,
  chainConfig: {
    name: 'lisk',
    chainId: 1135,
    coingeckoPlatform: 'lisk',
    sinceTimestamp: UnixTime(1714746983),
    untilTimestamp: archivedAt,
    apis: [
      {
        type: 'rpc',
        url: 'https://rpc.api.lisk.com',
        callsPerMinute: 200,
      },
    ],
  },
  nonTemplateEscrows: [
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0xE3622468Ea7dD804702B56ca2a4f88C0936995e6',
      ),
      name: 'USDC Vault',
      description: 'Custom escrow for USDC bridged to Lisk.',
      tokens: ['USDC'],
    }),
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0xEb99c8c87c5e0C2dCb01E2A1E35AA01f5889F677',
      ),
      name: 'EURC Vault',
      description: 'Custom escrow for EURC bridged to Lisk.',
      tokens: ['EURC'],
    }),
    discovery.getEscrowDetails({
      address: ChainSpecificAddress(
        'eth:0x9348AF23B01F2B517AFE8f29B3183d2Bb7d69Fcf',
      ),
      tokens: ['wstETH'],
      description:
        'wstETH Vault for custom wstETH Gateway. Fully controlled by Lido governance.',
    }),
  ],
})
