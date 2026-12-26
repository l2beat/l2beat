import { UnixTime } from '@l2beat/shared-pure'
import { API_MIGRATION_GUIDE_PATH } from '~/consts/publicApi'
import { RENAME_ANNOUNCEMENT_PATH } from '~/consts/siteName'
import { getCollection } from '~/content/getCollection'
import { env } from '~/env'
import {
  GARDEN_PATH,
  INTEGRATE_CROPS_PATH,
  SUBMIT_PROTOCOL_PATH,
} from '~/pages/garden/paths'
import { GAS_FEES_PATH, OVERPAY_PATH } from '~/pages/gas-fees/paths'
import { getChainProjects } from './features/chains/getChainProjects'
import { isListedDefiProject } from './features/defi/isListedDefiProject'
import { ps } from './projects'

type PagePath = `/${string}`

export interface Page {
  path: PagePath
  /**
   * Only for pages with a real publication date. Project pages change for many
   * reasons that leave no record (config edits, daily TVS and activity), so
   * dating them by discovery updates would under-report and get the field
   * ignored by crawlers.
   */
  lastModified?: UnixTime
}

export const STATIC_PAGE_PATHS = [
  '/',
  '/layer2s/summary',
  '/layer2s/activity',
  '/layer2s/risk',
  '/layer2s/risk/state-validation',
  '/layer2s/risk/data-availability',
  '/layer2s/risk/sequencing',
  '/layer2s/tvs',
  '/layer2s/liveness',
  '/layer2s/costs',
  '/layer2s/archived',
  '/interop/summary',
  '/interop/non-minting',
  '/interop/lock-and-mint',
  '/interop/burn-and-mint',
  '/interop/token-frameworks',
  '/interop/intent-bridges',
  '/privacy/summary',
  '/audits/summary',
  '/privacy/archived',
  '/privacy/bn254-flows',
  '/projects/ethereum',
  '/zk-catalog',
  '/governance',
  '/governance/ethereum-connect',
  '/native-rollups',
  '/faq',
  '/about-us',
  RENAME_ANNOUNCEMENT_PATH,
  '/brand-kit',
  '/changelog',
  '/donate',
  '/glossary',
  '/multisig-report',
  '/terms-of-service',
  API_MIGRATION_GUIDE_PATH,
  '/stages',
  '/publications',
] as const satisfies PagePath[]

export async function getPages(): Promise<Page[]> {
  const paths: PagePath[] = [...STATIC_PAGE_PATHS, '/layer2s/compare']
  if (env.CLIENT_SIDE_DEFI_ENABLED) {
    paths.push('/defi/liquid-staking')
  }
  if (env.CLIENT_SIDE_TOKENS_PAGE) {
    paths.push('/tokens')
  }
  if (env.CLIENT_SIDE_BLOBS_PAGE) {
    paths.push('/blobs')
  }
  if (env.CLIENT_SIDE_GAS_FEES_PAGE) {
    paths.push(GAS_FEES_PATH, OVERPAY_PATH)
  }
  if (env.CLIENT_SIDE_OSSIFICATION_ENABLED) {
    paths.push('/ossification')
  }
  if (env.CLIENT_SIDE_POST_QUANTUM_ENABLED) {
    paths.push('/pqai', '/pqai/frame-transactions', '/pqai/leansphincs')
  }
  paths.push('/mandate')
  if (env.CLIENT_SIDE_GARDEN_ENABLED) {
    paths.push(GARDEN_PATH, SUBMIT_PROTOCOL_PATH, INTEGRATE_CROPS_PATH)
  }
  return [...paths.map((path) => ({ path })), ...(await getDynamicPages())]
}

async function getDynamicPages(): Promise<Page[]> {
  const [
    l2Projects,
    zkCatalogProjects,
    privacyProjects,
    defiProjects,
    auditedProjects,
    interopProtocols,
    chainProjects,
  ] = await Promise.all([
    ps.getProjects({
      where: ['scalingInfo'],
      whereNot: ['archivedAt'],
      optional: ['tvsConfig'],
    }),
    ps.getProjects({ select: ['zkCatalogInfo'] }),
    ps.getProjects({ where: ['privacyInfo'], whereNot: ['archivedAt'] }),
    env.CLIENT_SIDE_DEFI_ENABLED
      ? ps
          .getProjects({ select: ['defiInfo'], optional: ['liquidStaking'] })
          .then((projects) => projects.filter(isListedDefiProject))
      : Promise.resolve([]),
    ps.getProjects({ where: ['auditCoverage'] }),
    // Protocols that are also scaling projects redirect to the scaling page.
    ps.getProjects({ where: ['interopConfig'], whereNot: ['scalingInfo'] }),
    getChainProjects(),
  ])

  const pages: Page[] = [
    ...l2Projects.map(projectPage('/layer2s/projects')),
    ...l2Projects
      .filter((project) => project.tvsConfig)
      .map(projectPage('/layer2s/projects', '/tvs-breakdown')),
    ...zkCatalogProjects.map(projectPage('/zk-catalog')),
    ...privacyProjects.map(projectPage('/privacy/projects')),
    ...defiProjects.map(projectPage('/defi/projects')),
    ...auditedProjects.map(projectPage('/audits/projects')),
    ...interopProtocols.map(projectPage('/interop/protocols')),
    ...chainProjects.map(projectPage('/projects')),
  ]

  const publications = [
    ...getCollection('governance-publications'),
    ...getCollection('monthly-updates'),
  ]
  for (const entry of publications) {
    pages.push({
      path: `/publications/${entry.id}`,
      lastModified: UnixTime.fromDate(entry.data.publishedOn),
    })
  }

  return pages
}

function projectPage(prefix: PagePath, suffix = '') {
  return (project: { slug: string }): Page => ({
    path: `${prefix}/${project.slug}${suffix}`,
  })
}
