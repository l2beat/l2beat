import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { PostQuantumContractKind } from '~/server/features/post-quantum/getPostQuantumProjects'
import { POST_QUANTUM_KIND_COLORS } from '../postQuantumConstants'

/** The count of a project's affected contracts of one kind, in ETHBEAT's
 *  primary table typography with a matching category dot and contract tooltip. */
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

  return (
    <Tooltip>
      <TooltipTrigger className="mx-auto inline-flex items-center gap-1.5 font-medium text-label-value-14 text-primary tabular-nums">
        <span
          aria-hidden
          className="size-2 shrink-0 rounded-[2px]"
          style={{ background: POST_QUANTUM_KIND_COLORS[kind] }}
        />
        <span className="underline decoration-divider decoration-dotted underline-offset-4">
          {group.count}
        </span>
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
