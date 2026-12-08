import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { PostQuantumContractGroup } from '~/server/features/post-quantum/getPostQuantumPageData'

interface Group extends PostQuantumContractGroup {
  label: string
  upgradeable: boolean
}

/** Counts of contracts with a green check (can be upgraded in place) or a red
 *  cross (cannot). The names are in the tooltip, the first few of them. */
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
            <UpgradeabilityIcon upgradeable={group.upgradeable} />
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

function UpgradeabilityIcon({ upgradeable }: { upgradeable: boolean }) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16">
      <circle
        cx="8"
        cy="8"
        r="8"
        className={upgradeable ? 'fill-positive' : 'fill-negative'}
      />
      <path
        d={upgradeable ? 'M4.5 8.5l2.5 2.5 4.5-5' : 'M5 5l6 6M11 5l-6 6'}
        className="stroke-surface-primary"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
