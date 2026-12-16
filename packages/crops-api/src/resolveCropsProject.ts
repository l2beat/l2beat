import type { Project, ProjectGarden, ResolvedCrops } from '@l2beat/config'
import { measureOssificationBand } from '@l2beat/shared'
import {
  type CropsApiProject,
  type CropsApiSummary,
  type CropsAttestationsMeta,
  SITE_ORIGIN,
} from './api'

/** Only the fields the API needs, so tests can supply plain fixtures. */
export interface CropsSourceProject {
  id: string
  slug: string
  name: string
  garden: ProjectGarden
  ossificationHistory?:
    | Project<'ossificationHistory'>['ossificationHistory']
    | undefined
}

/** Resolved as of `generatedAt`, so a file and its timestamp agree. */
export function resolveCropsProject(
  project: CropsSourceProject,
  meta: CropsAttestationsMeta,
  generatedAt: number,
): CropsApiProject {
  const { path, verdicts } = project.garden
  const { crops, listing } =
    verdicts[measureOssificationBand(project.ossificationHistory, generatedAt)]
  const attested = meta.current?.projectIds.includes(project.id)
  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    href: path ? `${SITE_ORIGIN}${path}` : null,
    crops,
    inGarden: listing === 'listed',
    attestation:
      meta.current && attested
        ? {
            uid: meta.current.uid,
            revision: meta.current.revision,
            reviewedAt: meta.current.reviewedAt,
            explorerUrl: meta.current.explorerUrl,
          }
        : null,
  }
}

export function toCropsSummary(crops: ResolvedCrops): CropsApiSummary {
  const summarise = (key: keyof ResolvedCrops) => ({
    sentiment: crops[key].sentiment,
    status: crops[key].status,
  })
  return {
    censorshipResistance: summarise('censorshipResistance'),
    openSource: summarise('openSource'),
    privacy: summarise('privacy'),
    security: summarise('security'),
  }
}
