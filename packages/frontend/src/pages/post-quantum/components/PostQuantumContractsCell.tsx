import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'

/** The count of a project's contracts of one kind, as a pill in the legend's
 *  colour. The column says which kind; the tooltip names the first few. */
export function PostQuantumContractsCell({
  group,
  label,
  redeploy,
}: {
  group: PostQuantumContractGroup
  label: string
  /** A fix has to redeploy these, and maybe more: the count gets a plus. */
  redeploy: boolean
}) {
  if (group.count === 0) return null

  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          'mx-auto flex h-5 w-fit min-w-10 items-center justify-center rounded-full px-2.5 md:h-6',
          'font-bold font-mono text-surface-primary text-xs md:text-sm',
          redeploy ? 'bg-negative' : 'bg-positive',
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
