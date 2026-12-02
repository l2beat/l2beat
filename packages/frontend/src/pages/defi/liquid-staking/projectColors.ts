import { generateAccessibleColors } from '~/utils/generateColors'

/** Each protocol's colour by its id, the same wherever the protocols are drawn */
export function getProjectColors(
  projects: readonly { id: string }[],
): Map<string, string> {
  const colors = generateAccessibleColors(projects.length)
  return new Map(
    projects.map((project, i) => [project.id, colors[i] ?? 'var(--secondary)']),
  )
}
