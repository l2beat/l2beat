import type { Milestone } from '@l2beat/config'

/**
 * Every protocol's milestones for a chart of several protocols, each marked
 * with its protocol's icon.
 */
export function getProtocolMilestones(
  projects: {
    id: string
    name: string
    shortName?: string
    icon: string
    milestones?: Milestone[]
  }[],
): Milestone[] {
  return projects.flatMap((project) =>
    (project.milestones ?? []).map(
      (milestone): Milestone => ({
        ...milestone,
        type: 'project',
        project: {
          id: project.id,
          name: project.shortName ?? project.name,
          icon: project.icon,
        },
      }),
    ),
  )
}

/** A protocol's milestones show while its line does; the others always. */
export function getShownMilestones(
  milestones: Milestone[],
  shownKeys: string[],
): Milestone[] {
  return milestones.filter(
    (milestone) =>
      milestone.type !== 'project' || shownKeys.includes(milestone.project.id),
  )
}
