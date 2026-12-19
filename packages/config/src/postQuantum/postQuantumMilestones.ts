import type { BaseProject, Milestone } from '../types'

interface WithMilestones {
  milestones?: Milestone[]
  interopConfig?: { milestones?: Milestone[] }
}

/** The milestones marked `postQuantum`, of the project and of its interop
 *  protocol. */
export function getPostQuantumMilestones(project: WithMilestones): Milestone[] {
  return [
    ...(project.milestones ?? []),
    ...(project.interopConfig?.milestones ?? []),
  ].filter((milestone) => milestone.postQuantum !== undefined)
}

/** The discovery update the milestone names as its onchain evidence. */
export function getPostQuantumUpdateId(
  milestone: Pick<Milestone, 'postQuantum'>,
): string | undefined {
  return typeof milestone.postQuantum === 'object'
    ? milestone.postQuantum.updateId
    : undefined
}

/**
 * Marks the discovery updates that the project's `postQuantum` milestones
 * name, so the project's page can tag them.
 *
 * Fails on what would be published without being shown: a marked milestone
 * of a project with no `pq.json`, which /pqai does not list, and an
 * `updateId` that is not a public update of the project.
 */
export function markPostQuantumUpdates<
  T extends WithMilestones &
    Pick<BaseProject, 'id' | 'discoveryUpdates' | 'postQuantum'>,
>(project: T): T {
  const milestones = getPostQuantumMilestones(project)
  const [first] = milestones
  if (first === undefined) return project
  if (project.postQuantum === undefined) {
    throw new Error(
      `${project.id}: milestone "${first.title}" is marked postQuantum, but the project has no pq.json, so /pqai does not list it. Add a pq.json or remove the mark.`,
    )
  }

  const known = new Set(project.discoveryUpdates?.map((update) => update.id))
  const named = new Set<string>()
  for (const milestone of milestones) {
    const updateId = getPostQuantumUpdateId(milestone)
    if (updateId === undefined) continue
    if (!known.has(updateId)) {
      throw new Error(
        `${project.id}: milestone "${milestone.title}" names update ${updateId}, which is not the id of a public entry in the project's diffHistory.md.`,
      )
    }
    named.add(updateId)
  }
  if (named.size === 0) return project

  return {
    ...project,
    discoveryUpdates: project.discoveryUpdates?.map((update) =>
      named.has(update.id) ? { ...update, postQuantum: true as const } : update,
    ),
  }
}
