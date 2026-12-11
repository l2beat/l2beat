import { generateAccessibleColors } from '~/utils/generateColors'

/** Each protocol's colour by its id, the same wherever the protocols are drawn */
export function getProjectColors(
  projects: readonly { id: string }[],
): (id: string) => string {
  const colors = generateAccessibleColors(projects.length)
  const byId = new Map(projects.map((project, i) => [project.id, colors[i]]))
  return (id) => byId.get(id) ?? 'var(--secondary)'
}
