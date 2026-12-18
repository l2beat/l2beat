import { EthereumAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import type { BaseProject } from '../../types'

export const avalanche: BaseProject = {
  id: ProjectId('avalanche'),
  // Keep the protocol ID used by historical interop aggregates. The chain's
  // own page uses its chain ID, avalanche.
  slug: 'avalanche-bridge',
  name: 'Avalanche',
  shortName: undefined,
  aliases: ['AVAX'],
  addedAt: UnixTime(1662628329),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    // TODO: one description. The page shows interopConfig.description; this
    // one says more and is shown nowhere.
    description:
      'Avalanche Bridge is an externally validated bridge. It uses a set of Wardens using secure SGX Enclave to sign transfers. On Ethereum side it uses periodically rotated EOA address for an Escrow. In the announcement, 3 out of 4 Warden signatures are required, however the exact number is impossible to verify for an external observer.',
    links: {},
    badges: [],
  },
  interopConfig: {
    name: 'Avalanche Bridge',
    description:
      'Canonical EOA-bridge between Ethereum and Avalanche without any onchain validation logic.',
    durationSplit: {
      lockAndMint: [
        {
          label: 'Deposit',
          transferTypes: ['avalanche.DepositTransfer'],
        },
        {
          label: 'Withdrawal',
          transferTypes: ['avalanche.WithdrawalTransfer'],
        },
      ],
    },
    plugins: [
      {
        plugin: 'avalanche',
        bridgeType: 'lockAndMint',
      },
    ],
    type: 'canonical',
  },
  chainConfig: {
    name: 'avalanche',
    chainId: 43114,
    explorerUrl: 'https://snowtrace.io',
    multicallContracts: [
      {
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        batchSize: 150,
        sinceBlock: 11907934,
        version: '3',
      },
    ],
    apis: [
      {
        type: 'rpc',
        url: 'https://avalanche.drpc.org',
      },
    ],
  },
}
