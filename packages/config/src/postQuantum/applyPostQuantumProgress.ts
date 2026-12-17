import type { BaseProject, ProjectPostQuantumStep } from '../types'

type ProjectWithHistory = Pick<
  BaseProject,
  'id' | 'milestones' | 'interopConfig' | 'discoveryUpdates' | 'postQuantum'
>

/**
 * Lists the milestones flagged `postQuantum` in the project's `postQuantum`
 * data, and flags the discovery updates they name with `updateId`. Fails on an
 * `updateId` the project does not have, so no milestone links to nothing.
 */
export function applyPostQuantumProgress<T extends ProjectWithHistory>(
  project: T,
): T {
  const milestones = [
    ...(project.milestones ?? []),
    ...(project.interopConfig?.milestones ?? []),
  ]
  const known = new Set(project.discoveryUpdates?.map((update) => update.id))
  for (const { title, updateId } of milestones) {
    if (updateId !== undefined && !known.has(updateId)) {
      throw new Error(
        `${project.id}: milestone "${title}" names update ${updateId}, which is not a public entry of diffHistory.md`,
      )
    }
  }

  const progress = milestones
    .filter((milestone) => milestone.postQuantum)
    .map(
      ({
        title,
        date,
        description,
        url,
        updateId,
      }): ProjectPostQuantumStep => ({
        title,
        date,
        ...(description !== undefined && { description }),
        url,
        ...(updateId !== undefined && { updateId }),
      }),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  if (progress.length === 0) return project
  if (project.postQuantum === undefined) {
    throw new Error(
      `${project.id}: a milestone is flagged postQuantum, but the project has no pq.json, so the dashboard does not list it`,
    )
  }

  const updateIds = new Set(progress.map((step) => step.updateId))
  return {
    ...project,
    ...(project.discoveryUpdates && {
      discoveryUpdates: project.discoveryUpdates.map((update) =>
        updateIds.has(update.id)
          ? { ...update, postQuantum: true as const }
          : update,
      ),
    }),
    postQuantum: { ...project.postQuantum, progress },
  }
}
