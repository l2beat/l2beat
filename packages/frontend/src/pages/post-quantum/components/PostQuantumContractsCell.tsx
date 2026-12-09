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

/** Counts of contracts by what a fix takes, with an icon in the legend's colour.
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
            <RedeploysIcon upgradeable={group.upgradeable} />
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

/** A hexagon in the legend's colour with the redeploys a fix needs, 0 or 1+,
 *  faded so it reads as an icon and not as a second figure. No check or
 *  cross: neither kind is the better one as such. */
function RedeploysIcon({ upgradeable }: { upgradeable: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(
        'size-8 shrink-0 md:size-9',
        upgradeable ? 'fill-positive' : 'fill-negative',
      )}
    >
      <path d="M12 1.5l9 5.25v10.5L12 22.5l-9-5.25V6.75z" />
      <text
        x="12"
        y={upgradeable ? 16.6 : 16.2}
        textAnchor="middle"
        fontSize={upgradeable ? 13 : 11.5}
        fontWeight="700"
        className="fill-surface-primary font-mono opacity-55"
      >
        {upgradeable ? '0' : '1+'}
      </text>
    </svg>
  )
}
