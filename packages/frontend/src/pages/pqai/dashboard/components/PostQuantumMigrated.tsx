import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type {
  PostQuantumMigratedEntry,
  PostQuantumSummary,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import { formatTimestamp } from '~/utils/dates'

/** Projects that were on the dashboard and have no affected contract left. */
export function PostQuantumMigrated({
  migrated,
  summary,
}: {
  migrated: PostQuantumMigratedEntry[]
  summary: PostQuantumSummary
}) {
  const everAffected = summary.affectedProjects + summary.migratedProjects

  return (
    <PrimaryCard className="flex flex-wrap content-center items-center gap-x-5 gap-y-3">
      <div className="flex items-baseline gap-2">
        <span className="font-bold text-[40px] leading-none">
          {migrated.length}
        </span>
        <span className="font-bold text-xl">of {everAffected}</span>
      </div>
      <div className="flex min-w-60 flex-1 flex-col gap-1">
        <div className="font-semibold text-xs uppercase">Migrated projects</div>
        {migrated.length === 0 ? (
          <p className="text-base">
            No project has replaced its non-post-quantum contract cryptography
            yet. Projects that do will be listed here.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {migrated.map((project) => (
              <li key={project.slug} className="flex items-center gap-2">
                <img
                  src={project.icon}
                  width={20}
                  height={20}
                  alt={`${project.name} logo`}
                />
                {project.href ? (
                  <a className="font-bold underline" href={project.href}>
                    {project.name}
                  </a>
                ) : (
                  <span className="font-bold">{project.name}</span>
                )}
                <span className="text-secondary text-sm">
                  {formatTimestamp(project.migratedAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PrimaryCard>
  )
}
