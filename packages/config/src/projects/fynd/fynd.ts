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
assert(
  discovery.getContractValue<number>(
    'FeeCalculator',
    'getRouterPositiveSlippageBps',
  ) === discovery.getContractValue<number>('FeeCalculator', 'MAX_BPS'),
  'Review who gets the output above the Fynd quote',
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
    description: `Fynd finds a swap route across exchanges. Your wallet signs the transaction supplied by its server. A ${executorSetter} multisig can add new executors to the router after ${executorDelay}.`,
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
