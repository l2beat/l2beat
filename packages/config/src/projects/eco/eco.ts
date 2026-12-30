import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import {
  generateDiscoveryDrivenContracts,
  generateDiscoveryDrivenPermissions,
} from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const discovery = new ProjectDiscovery('eco')

assert(
  discovery
    .getContracts()
    .every((contract) => contract.values?.$immutable === true),
  'An Eco contract is upgradeable: update the description and detailedDescription.md',
)
assert(
  discovery.getAddressFromValue('LayerZeroProver', 'delegate') ===
    discovery.getContract('LayerZeroProver').address,
  'The LayerZero settings of the prover can change: update detailedDescription.md',
)

const memberBridges = discovery
  .getContractValue<string[]>('AggregatorProver', 'getMembers')
  .map((prover) => discovery.getContractValue<string>(prover, 'PROOF_TYPE'))
  .join(', ')

export const eco: BaseProject = {
  id: ProjectId('eco'),
  slug: 'eco',
  name: 'Eco',
  shortName: undefined,
  addedAt: UnixTime(1798037631),
  discoveryInfo: getDiscoveryInfo([discovery]),
  interopConfig: {
    description:
      "Intent framework that locks a user's tokens on the source chain until a crosschain message confirms that a solver delivered on the destination chain. Eco's contracts have no owner and cannot be upgraded.",
    detailedDescription: readProjectMarkdown('eco', 'detailedDescription', {
      memberBridges,
    }),
    intent: {
      color: '#65A30D',
      intentModel: {
        value: 'Intent framework',
        description:
          'Users lock tokens on the source chain and name what they want on the destination chain. A solver delivers it with its own tokens and gets the locked ones afterwards.',
      },
      userRecovery: {
        value: 'Timeout refund',
        description:
          'If no delivery is confirmed, anyone can send the locked tokens back to the creator of the intent after a deadline, usually 7 days.',
      },
      solverAccess: {
        value: 'Permissionless',
        description:
          "Anyone can deliver an intent onchain, but quoting in Eco's API needs a registration. As of December 2026, one solver delivers nearly all the value.",
      },
      settlement: {
        value: 'Any one of several bridges',
        description: `A message from any one of several bridges (on Ethereum: ${memberBridges}) confirms the delivery and releases the locked tokens. Not every bridge covers every destination chain.`,
      },
    },
    plugins: [
      {
        plugin: 'eco',
        bridgeType: 'nonMinting',
      },
    ],
    type: 'intent',
    permissions: generateDiscoveryDrivenPermissions([discovery]),
    contracts: {
      addresses: generateDiscoveryDrivenContracts([discovery]),
      risks: [],
    },
  },
}
