import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'

interface Group extends PostQuantumContractGroup {
  label: string
  upgradeable: boolean
}

/** Counts of contracts by what a fix takes, with a badge in the legend's colour.
 *  The names are in the tooltip, the first few of them. */
export function PostQuantumContractsCell({
  groups,
  empty,
}: {
  groups: Group[]
  /** Shown when every group is empty. */
  empty?: string
}) {
  const shown = groups.filter((group) => group.count > 0)
  if (shown.length === 0) {
    return empty ? <span className="text-secondary">{empty}</span> : null
  }

  return (
    <Tooltip>
      <TooltipTrigger className="flex items-center gap-3">
        {shown.map((group) => (
          <span key={group.label} className="flex items-center gap-1.5">
            <RedeploysBadge upgradeable={group.upgradeable} />
            <span className="font-bold">{group.count}</span>
            <span className="sr-only">{group.label}</span>
          </span>
        ))}
      </TooltipTrigger>
      <TooltipContent>
        <div className="flex flex-col gap-2">
          {shown.map((group) => (
            <div key={group.label}>
              <span className="font-bold">{group.label}:</span>{' '}
              {formatNames(group)}
            </div>
          ))}
        </div>
      </TooltipContent>
    </Tooltip>
  )
}

function formatNames(group: PostQuantumContractGroup) {
  const more = group.count - group.names.length
  return group.names.join(', ') + (more > 0 ? ` +${more} more` : '')
}

/** A badge in the legend's colour with the redeploys a fix needs: 0 or ≥1.
 *  No check or cross: neither kind is the better one as such. */
function RedeploysBadge({ upgradeable }: { upgradeable: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 font-bold text-primary-invert text-xs',
        upgradeable ? 'bg-positive' : 'bg-negative',
      )}
    >
      {upgradeable ? '0' : '≥1'}
    </span>
  )
}
