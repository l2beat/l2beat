import type { PostQuantumActionKind } from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type {
  PostQuantumContractGroup,
  PostQuantumEntry,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  POST_QUANTUM_INCOMPLETE_SCAN_NOTE,
  POST_QUANTUM_KIND_COLORS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_TIER_TOOLTIPS,
} from '../postQuantumConstants'

type NonSignerKind = Exclude<PostQuantumActionKind, 'signerMigration'>

function formatInlineLabel(kind: NonSignerKind, displayCount: number): string {
  if (kind === 'userMigration') {
    return `${displayCount} ${displayCount === 1 ? 'user migration' : 'user migrations'}`
  }
  if (kind === 'unknown') {
    return `${displayCount} unreviewed`
  }
  return `${displayCount} ${displayCount === 1 ? 'protocol upgrade' : 'protocol upgrades'}`
}

function ContractBucketTrigger({
  group,
  kind,
  inline,
}: {
  group: PostQuantumContractGroup
  kind: PostQuantumActionKind
  inline?: boolean
}) {
  const label = POST_QUANTUM_KIND_LABELS[kind]
  // Protocol upgrades list upgrade paths, which several contracts can share
  const upgradePaths =
    kind === 'protocolUpgrade' && group.itemsTotal < group.count
      ? group.itemsTotal
      : undefined
  const more = group.itemsTotal - group.items.length

  return (
    <Tooltip>
      <TooltipTrigger className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-label-value-14 text-primary tabular-nums">
        <span
          aria-hidden
          className="size-2 shrink-0 rounded-[2px]"
          style={{ background: POST_QUANTUM_KIND_COLORS[kind] }}
        />
        <span className="underline decoration-divider decoration-dotted underline-offset-4">
          {inline && kind !== 'signerMigration'
            ? formatInlineLabel(kind, group.count)
            : group.count}
        </span>
        {!inline && <span className="sr-only"> {label}</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-[340px]">
        <div className="font-bold">
          {label}
          {upgradePaths !== undefined
            ? `: ${group.count} contracts (${upgradePaths} ${upgradePaths === 1 ? 'upgrade path' : 'upgrade paths'})`
            : ` (${group.count})`}
        </div>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-paragraph-12">
          {/* By place: several contracts of a project can share a name */}
          {group.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
          {more > 0 && <li className="text-secondary">+{more} more</li>}
        </ul>
      </TooltipContent>
    </Tooltip>
  )
}

/** Compact single-column breakdown of a project's non-signer contract work,
 *  rendering only non-zero buckets so no sparse columns appear in the table. */
export function PostQuantumContractsBreakdownCell({
  entry,
}: {
  entry: PostQuantumEntry
}) {
  const buckets: { kind: NonSignerKind; group: PostQuantumContractGroup }[] = []
  if (entry.userMigration.count > 0) {
    buckets.push({ kind: 'userMigration', group: entry.userMigration })
  }
  if (entry.unknown.count > 0) {
    buckets.push({ kind: 'unknown', group: entry.unknown })
  }
  if (entry.protocolUpgrade.count > 0) {
    buckets.push({ kind: 'protocolUpgrade', group: entry.protocolUpgrade })
  }

  if (buckets.length === 0) {
    return (
      <Tooltip>
        <TooltipTrigger className="text-label-value-13 text-primary underline decoration-divider decoration-dotted underline-offset-4">
          {entry.hasIncompletePrecompileScan ? 'None identified' : 'None'}
        </TooltipTrigger>
        <TooltipContent className="max-w-[280px]">
          {entry.hasIncompletePrecompileScan
            ? POST_QUANTUM_INCOMPLETE_SCAN_NOTE
            : POST_QUANTUM_TIER_TOOLTIPS.signerMigration}
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    // The padding keeps a wrapped cell's last dotted underline off the row's
    // divider. One line is shorter than the row, so it changes nothing there.
    <div className="flex flex-wrap items-center gap-y-0.5 py-1.5">
      {buckets.map((bucket, index) => (
        // One flex item for a bucket and its separator: the cell wraps
        // between buckets, so no line starts with the separator.
        <span
          key={bucket.kind}
          className="inline-flex items-center whitespace-pre"
        >
          <ContractBucketTrigger
            group={bucket.group}
            kind={bucket.kind}
            inline
          />
          {index < buckets.length - 1 && (
            <span aria-hidden className="text-secondary">
              {DOT_SEPARATOR}
            </span>
          )}
        </span>
      ))}
    </div>
  )
}

/** Count of permissioned signers (Safes and direct EOAs)
 *  holding project permissions, with a hover list. */
export function PostQuantumSignersCell({
  group,
}: {
  group: PostQuantumContractGroup
}) {
  if (group.count === 0) {
    return <span className="text-label-value-13 text-primary">None</span>
  }

  return (
    <div className="flex justify-center">
      <ContractBucketTrigger group={group} kind="signerMigration" />
    </div>
  )
}
