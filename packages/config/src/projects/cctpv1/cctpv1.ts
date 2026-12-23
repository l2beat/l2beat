import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { BaseProject } from '../../types'
import {
  CCTP_DETAILED_DESCRIPTION,
  CIRCLE_DISCOVERY_SECTIONS,
} from '../shared-circle/shared'

export const cctpv1: BaseProject = {
  id: ProjectId('cctpv1'),
  slug: 'cctpv1',
  name: 'CCTP v1',
  shortName: undefined,
  aliases: ['Circle', 'Cross-Chain Transfer Protocol'],
  addedAt: UnixTime(1769523398),
  statuses: {
    yellowWarning:
      'Circle has deprecated CCTP v1 in favor of v2. Since December 1, 2026, new transfers are disabled on every chain except Noble. See the [deprecation timeline](https://developers.circle.com/cctp/migration-from-v1-to-v2).',
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  interopConfig: {
    description:
      'CCTP v1 is the first version of the Cross-Chain Transfer Protocol by Circle. Mainly used for USDC burn-mint transfers, it coexists with the v2 protocol and can also be used for arbitrary message passing.',
    detailedDescription: CCTP_DETAILED_DESCRIPTION,
    plugins: [
      {
        plugin: 'cctp-v1',
        bridgeType: 'burnAndMint',
      },
    ],
    type: 'multichain',
    ...CIRCLE_DISCOVERY_SECTIONS,
  },
}
