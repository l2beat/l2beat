import type { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import {
  assert,
  type InMemoryCache,
  LIQUID_STAKING_RISKS,
  UnixTime,
} from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { OpenApi } from '../../OpenApi'
import { GenericErrorResponse } from '../../types'
import {
  findProject,
  projectNotFoundDescription,
} from '../../utils/findProject'
import { DEFI_PROJECT_SELECT, getDefiProjectsData } from './getDefiProjectsData'
import { LIQUID_STAKING_METRICS } from './liquidStaking'
import { DefiProjectSchema } from './types'

export const DEFI_TAG_DESCRIPTION =
  'Endpoints for the risk assessments of DeFi protocols, with their latest metrics. Liquid staking protocols only, for now, including those research has not reviewed yet, as the website lists them.'

export function addDefiRoutes(
  openapi: OpenApi,
  ps: ProjectService,
  db: Database,
  cache: InMemoryCache,
) {
  const listProjects = () =>
    cache.get(
      {
        key: ['defi', 'projects'],
        ttl: 5 * UnixTime.MINUTE,
        staleWhileRevalidate: 5 * UnixTime.MINUTE,
      },
      () => getDefiProjectsData(ps, db),
    )

  openapi.get(
    '/v1/defi/projects',
    {
      operationId: 'listDefiProjects',
      summary: 'List DeFi protocols',
      description: DEFI_DESCRIPTION,
      tags: ['defi'],
      result: v.array(DefiProjectSchema),
    },
    async (_, res) => {
      res.json(await listProjects())
    },
  )

  openapi.get(
    '/v1/defi/project/:projectId',
    {
      operationId: 'getDefiProject',
      summary: 'Get a DeFi protocol',
      description: DEFI_DESCRIPTION,
      tags: ['defi'],
      params: v.object({
        projectId: v.string(),
      }),
      result: DefiProjectSchema,
      errors: {
        404: GenericErrorResponse,
      },
      errorDescriptions: { 404: projectNotFoundDescription('DeFi data') },
    },
    async (req, res) => {
      const { project, notFoundMessage } = await findProject(
        ps,
        req.params.projectId,
        { select: DEFI_PROJECT_SELECT, dataName: 'DeFi data' },
      )
      if (!project) {
        res.status(404).json({ message: notFoundMessage })
        return
      }
      const data = (await listProjects()).find((p) => p.id === project.id)
      assert(data, 'Project missing from the DeFi projects list')
      res.json(data)
    },
  )
}

const DEFI_DESCRIPTION = [
  'The risks and metrics the ETHBEAT website shows for DeFi protocols. Each protocol has the risks and metrics of its `category`, so a new category can bring different ones. Read them by `key`.',
  'A protocol of the "Liquid Staking" category has these risks:',
  LIQUID_STAKING_RISKS.map(
    ({ key, title, tooltip }) => `- \`${key}\` (${title}): ${tooltip}`,
  ).join('\n'),
  'and these metrics:',
  LIQUID_STAKING_METRICS.map(
    ({ key, name, unit, description }) =>
      `- \`${key}\` (${name}, ${unit}): ${description}`,
  ).join('\n'),
  'A metric without a recent value is null, which the website shows as no data.',
].join('\n\n')
