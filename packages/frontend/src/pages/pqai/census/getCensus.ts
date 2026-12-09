import { ProjectId } from '@l2beat/shared-pure'
import { ps } from '~/server/projects'
import {
  getProjectUrl,
  PROJECT_PAGE_METADATA_FIELDS,
} from '~/utils/project/getProjectUrl'
import census from './census.json'
import exposure from './exposure.json'
import type { CensusSnapshot, ExposureSnapshot } from './types'

/** Rows the page shows; the markdown page lists them all. */
const PAGE_TOP_CONTRACTS = 15
const PAGE_TOP_DELEGATES = 10

/** The census, with each contract's ETHBEAT project resolved to a link. */
export async function getCensus(): Promise<CensusSnapshot> {
  const snapshot = census as CensusSnapshot
  const ids = [
    ...new Set(snapshot.topContracts.flatMap((c) => c.key.project ?? [])),
  ]
  const projects = await ps.getProjects({
    ids: ids.map(ProjectId),
    optional: ['zkCatalogInfo', ...PROJECT_PAGE_METADATA_FIELDS],
  })
  const links = new Map(
    projects.flatMap((p) => {
      const href = p.zkCatalogInfo ? `/zk-catalog/${p.slug}` : getProjectUrl(p)
      return href ? [[p.id as string, { name: p.name, href }]] : []
    }),
  )
  return {
    ...snapshot,
    topContracts: snapshot.topContracts.map((c) => {
      const link = c.key.project ? links.get(c.key.project) : undefined
      return link ? { ...c, projectLink: link } : c
    }),
  }
}

export interface PageCensus extends CensusSnapshot {
  /** Counted over every top contract, not only the ones the page lists. */
  fixedCode: TopContractCount
  committeeContracts: TopContractCount
}

/** A count over the assessed top contracts. */
export interface TopContractCount {
  count: number
  of: number
}

export async function getPageCensus(): Promise<PageCensus> {
  const full = await getCensus()
  return {
    ...full,
    topContracts: full.topContracts.slice(0, PAGE_TOP_CONTRACTS),
    topDelegates: full.topDelegates.slice(0, PAGE_TOP_DELEGATES),
    fixedCode: countFixedCode(full),
    committeeContracts: countCommitteeContracts(full),
  }
}

export function countFixedCode(census: CensusSnapshot): TopContractCount {
  return {
    count: census.topContracts.filter(
      (c) => c.upgradeability.upgradeable === false,
    ).length,
    of: census.topContracts.length,
  }
}

export function countCommitteeContracts(
  census: CensusSnapshot,
): TopContractCount {
  return {
    count: census.topContracts.filter((c) =>
      c.key.holders.includes('committee'),
    ).length,
    of: census.topContracts.length,
  }
}

export function getExposure(): ExposureSnapshot {
  return exposure as ExposureSnapshot
}
