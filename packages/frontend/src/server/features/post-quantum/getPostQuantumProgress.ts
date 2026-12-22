import { getPostQuantumUpdateId, type Milestone } from '@l2beat/config'
import type { PostQuantumProject } from './getPostQuantumProjects'

/** Where a reviewed project stands today. */
export type PostQuantumStatus = 'vulnerable' | 'migrated' | 'unconfirmed'

/**
 * `vulnerable` while an affected contract or signer is listed. `migrated`
 * once none is, the review dated the migration and the precompile scan
 * covered every contract. `unconfirmed` in between: nothing is listed, but
 * the scan may have missed a contract, so the project is not shown as
 * migrated.
 */
export function getPostQuantumStatus(
  project: Pick<
    PostQuantumProject,
    'contracts' | 'migratedAt' | 'hasIncompletePrecompileScan'
  >,
): PostQuantumStatus {
  if (project.contracts.length > 0) return 'vulnerable'
  return project.migratedAt !== undefined &&
    !project.hasIncompletePrecompileScan
    ? 'migrated'
    : 'unconfirmed'
}

export interface PostQuantumProgressSource {
  project: PostQuantumProject
  /** The project's milestones marked `postQuantum`. */
  milestones: Milestone[]
  /** Whether the project's page lists its discovery updates. */
  hasUpdates: boolean
}

/** What backs a step: the discovery update on the project's page that shows
 *  it onchain, or else the milestone's own link. */
export interface PostQuantumEvidence {
  type: 'update' | 'source'
  /** A path on this site for an update, a full URL for a source. */
  href: string
}

/** One step of one project: a project with several has an entry for each. */
export interface PostQuantumProgressEntry
  extends Pick<PostQuantumProject, 'slug' | 'name' | 'icon' | 'href'> {
  /** The project's state today, not what the step alone achieved. */
  status: PostQuantumStatus
  /** The milestone's date, as it is written in config (ISO 8601). */
  date: string
  title: string
  /** Markdown, like every milestone description. */
  description?: string
  evidence: PostQuantumEvidence
}

/** Every marked milestone of every reviewed project, newest first. */
export function getPostQuantumProgress(
  sources: PostQuantumProgressSource[],
): PostQuantumProgressEntry[] {
  return sources
    .flatMap(({ project, milestones, hasUpdates }) =>
      milestones.map(
        (milestone): PostQuantumProgressEntry => ({
          slug: project.slug,
          name: project.name,
          icon: project.icon,
          href: project.href,
          status: getPostQuantumStatus(project),
          date: milestone.date,
          title: milestone.title,
          description: milestone.description,
          evidence: getEvidence(milestone, project.href, hasUpdates),
        }),
      ),
    )
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime() ||
        a.name.localeCompare(b.name),
    )
}

/** Links the update only where the reader will find it: the project has a
 *  page, and that page lists its updates. */
function getEvidence(
  milestone: Milestone,
  projectHref: string | undefined,
  hasUpdates: boolean,
): PostQuantumEvidence {
  const updateId = getPostQuantumUpdateId(milestone)
  return updateId !== undefined && projectHref !== undefined && hasUpdates
    ? {
        type: 'update',
        href: `${projectHref}?update=${encodeURIComponent(updateId)}`,
      }
    : { type: 'source', href: milestone.url }
}
