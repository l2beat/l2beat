import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { PostQuantumContractKind } from '~/server/features/post-quantum/getPostQuantumProjects'
import { cn } from '~/utils/cn'

const CELL_STYLES: Record<PostQuantumContractKind, string> = {
  notUpgradeable: 'border-negative/40 bg-negative/15 text-negative',
  upgradeable: 'border-positive/40 bg-positive/15 text-positive',
  safe: 'border-n-sky-500/40 bg-n-sky-500/15 text-n-sky-500 dark:border-n-sky-300/40 dark:bg-n-sky-300/15 dark:text-n-sky-300',
}

/** The count of a project's contracts of one kind, as a compact ETHBEAT badge. */
export function PostQuantumContractsCell({
  group,
  label,
  kind,
}: {
  group: PostQuantumContractGroup
  label: string
  kind: PostQuantumContractKind
}) {
  if (group.count === 0) return null
  // A fix has to redeploy these, and maybe more: the count gets a plus.
  const redeploy = kind === 'notUpgradeable'

  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          'mx-auto inline-flex min-w-9 items-center justify-center rounded border px-2 py-0.5 font-semibold text-label-value-13 tabular-nums',
          CELL_STYLES[kind],
        )}
      >
        {group.count}
        {redeploy && '+'}
        <span className="sr-only"> {label}</span>
      </TooltipTrigger>
      <TooltipContent>
        <span className="font-bold">{label}:</span> {formatNames(group)}
      </TooltipContent>
    </Tooltip>
  )
}

function formatNames(group: PostQuantumContractGroup) {
  const more = group.count - group.names.length
  return group.names.join(', ') + (more > 0 ? ` +${more} more` : '')
}
