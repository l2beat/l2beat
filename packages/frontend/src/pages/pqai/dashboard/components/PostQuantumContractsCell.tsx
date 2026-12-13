import { Fragment } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type {
  PostQuantumContractGroup,
  PostQuantumEntry,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import type { PostQuantumContractKind } from '~/server/features/post-quantum/getPostQuantumProjects'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  POST_QUANTUM_KIND_COLORS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_TIER_TOOLTIPS,
} from '../postQuantumConstants'

type NonSignerKind = Exclude<PostQuantumContractKind, 'signerMigration'>

function formatInlineLabel(kind: NonSignerKind, displayCount: number): string {
  if (kind === 'userMigration') {
    return `${displayCount} ${displayCount === 1 ? 'user migration' : 'user migrations'}`
  }
  if (kind === 'unknown') {
    return `${displayCount} unreviewed`
  }
  return `${displayCount} ${displayCount === 1 ? 'upgrade' : 'upgrades'}`
}

function ContractBucketTrigger({
  group,
  kind,
  inline,
}: {
  group: PostQuantumContractGroup
  kind: PostQuantumContractKind
  inline?: boolean
}) {
  const label = POST_QUANTUM_KIND_LABELS[kind]
  const showMechanisms =
    kind === 'protocolUpgrade' &&
    group.mechanismCount !== undefined &&
    group.mechanismCount > 0 &&
    group.mechanismCount < group.count

  const displayCount =
    showMechanisms && group.mechanismCount !== undefined
      ? group.mechanismCount
      : group.count
  const items =
    group.details && group.details.length > 0 ? group.details : group.names
  const totalForMore =
    kind === 'protocolUpgrade' && group.mechanismCount !== undefined
      ? group.mechanismCount
      : group.count
  const more = Math.max(0, totalForMore - items.length)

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
            ? formatInlineLabel(kind, displayCount)
            : displayCount}
        </span>
        {showMechanisms && (
          <span className="text-label-value-12 text-secondary">
            ({group.count})
          </span>
        )}
        {!inline && <span className="sr-only"> {label}</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-[340px]">
        <div className="font-bold">
          {label}
          {showMechanisms
            ? `: ${group.mechanismCount} ${group.mechanismCount === 1 ? 'mechanism' : 'mechanisms'} covering ${group.count} contracts`
            : ` (${group.count})`}
        </div>
        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-paragraph-12">
          {items.map((item) => (
            <li key={item}>{item}</li>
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
        <TooltipTrigger className="text-label-value-13 text-secondary underline decoration-divider decoration-dotted underline-offset-4">
          None
        </TooltipTrigger>
        <TooltipContent className="max-w-[280px]">
          {POST_QUANTUM_TIER_TOOLTIPS.signerMigration}
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-y-0.5">
      {buckets.map((bucket, index) => (
        <Fragment key={bucket.kind}>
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
        </Fragment>
      ))}
    </div>
  )
}

/** Count of permissioned signers (Safes, custom multisigs, direct EOAs)
 *  holding project permissions, with a hover list. */
export function PostQuantumSignersCell({
  group,
}: {
  group: PostQuantumContractGroup
}) {
  if (group.count === 0) {
    return <span className="text-label-value-13 text-secondary">None</span>
  }

  return (
    <div className="flex justify-center">
      <ContractBucketTrigger group={group} kind="signerMigration" />
    </div>
  )
}
