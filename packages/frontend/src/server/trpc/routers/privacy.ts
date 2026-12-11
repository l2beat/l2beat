import {
  getPrivacyApprovedList,
  PrivacyApprovedListParams,
} from '~/server/features/privacy/approved-list/getPrivacyApprovedList'
import { getBn254DayFlows } from '~/server/features/privacy/bn254-flows/getBn254DayFlows'
import {
  Bn254FlowsPageParams,
  getBn254FlowsPage,
} from '~/server/features/privacy/bn254-flows/getBn254FlowsPage'
import { getLiveBn254Tracker } from '~/server/features/privacy/bn254-flows/getLiveBn254Tracker'
import {
  getPrivacyAnonymitySetChart,
  PrivacyAnonymitySetChartParams,
} from '~/server/features/privacy/getPrivacyAnonymitySetChart'
import {
  getPrivacyFlowsChart,
  PrivacyFlowsChartParams,
} from '~/server/features/privacy/getPrivacyFlowsChart'
import { procedure, router } from '../trpc'

export const privacyRouter = router({
  anonymitySetChart: procedure
    .input(PrivacyAnonymitySetChartParams)
    .query(({ input }) => getPrivacyAnonymitySetChart(input)),
  approvedList: procedure
    .input(PrivacyApprovedListParams)
    .query(({ input }) => getPrivacyApprovedList(input)),
  flowsChart: procedure
    .input(PrivacyFlowsChartParams)
    .query(({ input }) => getPrivacyFlowsChart(input)),
  bn254DayFlows: procedure.query(() => getBn254DayFlows()),
  bn254FlowsPage: procedure
    .input(Bn254FlowsPageParams)
    .query(({ input }) => getBn254FlowsPage(input)),
  liveBn254Tracker: procedure.query(() => getLiveBn254Tracker()),
})
