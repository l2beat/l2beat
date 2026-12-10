import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { PostQuantumContractKind } from '~/server/features/post-quantum/getPostQuantumProjects'
import { cn } from '~/utils/cn'
import {
  POST_QUANTUM_KIND_COLORS,
  POST_QUANTUM_KIND_COLORS_CLASS,
  POST_QUANTUM_KIND_TEXT_COLORS,
} from '../postQuantumConstants'

/** The count of a project's contracts of one kind, as a pill in the legend's
 *  colour. The column says which kind; the tooltip names the first few. */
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
          'mx-auto flex h-5 w-fit min-w-10 items-center justify-center rounded-full px-2.5 md:h-6',
          POST_QUANTUM_KIND_COLORS_CLASS,
          'font-bold font-mono text-xs md:text-sm',
        )}
        style={{
          background: POST_QUANTUM_KIND_COLORS[kind],
          color: POST_QUANTUM_KIND_TEXT_COLORS[kind],
        }}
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
