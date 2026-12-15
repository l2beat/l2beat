import { assert, formatSeconds, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { fyndParties } from './parties'

const discovery = new ProjectDiscovery('fynd')

const executorSetters = discovery.getContractValue<string[]>(
  'TychoRouterV3',
  'executorSetters',
)
assert(executorSetters.length === 1, 'Review who can add Fynd executors')
const executorSetter = discovery.getMultisigStats(executorSetters[0])
assert(
  discovery.getContractValue<string[]>('TychoRouterV3', 'pausers').length > 0,
  'Review Fynd pause power',
)

const executorDelay = formatSeconds(
  discovery.getContractValue<number>(
    'TychoRouterV3',
    'DELAY_EXECUTOR_ACTIVATION',
  ),
  { fullUnit: true },
)
const feeCalculatorDelay = formatSeconds(
  discovery.getContractValue<number>(
    'TychoRouterV3',
    'DELAY_FEE_CALCULATOR_ACTIVATION',
  ),
  { fullUnit: true },
)

export const fynd: BaseProject = {
  id: ProjectId('fynd'),
  slug: 'fynd',
  name: 'Fynd',
  shortName: undefined,
  addedAt: UnixTime(1796256000), // 2026-12-03
  discoveryInfo: getDiscoveryInfo([discovery]),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      "Fynd is a DEX aggregator by Propeller Heads. Its server finds a route across DEX pools and returns one transaction for an immutable router, which the user's own wallet sends.",
    detailedDescription: readProjectMarkdown('fynd', 'detailedDescription', {
      executorDelay,
      feeCalculatorDelay,
    }),
    links: {
      websites: ['https://fynd.xyz/', 'https://swap.fynd.xyz/'],
      documentation: [
        'https://docs.fynd.xyz/',
        'https://docs.propellerheads.xyz/',
      ],
      repositories: [
        'https://github.com/propeller-heads/fynd',
        'https://github.com/propeller-heads/tycho',
      ],
      socialMedia: [],
    },
    badges: [],
  },
  parties: fyndParties({ executorDelay, executorSetter }),
  defiInfo: {
    category: 'DEX',
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
