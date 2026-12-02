import { watchDiffToLines } from '@l2beat/discovery'
import { UnixTime } from '@l2beat/shared-pure'
import React from 'react'
import {
  type ClassifiedWatch,
  compareByPendingCount,
  statusLabel,
  type WatchStatusKind,
} from '../../../watch-monitor/api/WatchMonitorController'

// Errors first: a watch that cannot run hides changes. Quiet ones last.
const STATUS_ORDER: Record<WatchStatusKind, number> = {
  failed: 0,
  stale: 1,
  changes: 2,
  'awaiting-refresh': 3,
  'never-run': 4,
  disabled: 5,
  'up-to-date': 6,
}

interface ChipStyle {
  label: string
  color: string
  backgroundColor: string
  borderColor: string
}

const QUIET_CHIP_COLORS = {
  color: '#cfd2d8',
  backgroundColor: '#191d27',
  borderColor: '#3a3f4d',
}

const CHIPS: Record<WatchStatusKind, ChipStyle> = {
  failed: {
    label: 'ERROR',
    color: '#0a0d13',
    backgroundColor: '#ff5a64',
    borderColor: '#ff5a64',
  },
  stale: {
    label: 'STALE',
    color: '#0a0d13',
    backgroundColor: '#ff5a64',
    borderColor: '#ff5a64',
  },
  changes: {
    label: 'DIFF',
    color: '#0a0d13',
    backgroundColor: '#ffb155',
    borderColor: '#ffb155',
  },
  'awaiting-refresh': {
    label: 'AWAITING',
    color: '#ffe67a',
    backgroundColor: '#191d27',
    borderColor: '#ffe67a',
  },
  'never-run': { label: 'NOT RUN', ...QUIET_CHIP_COLORS },
  disabled: { label: 'DISABLED', ...QUIET_CHIP_COLORS },
  'up-to-date': { label: 'QUIET', ...QUIET_CHIP_COLORS },
}

// Loading watches can fail on its own; the project groups still render.
export type WatchSectionData = ClassifiedWatch[] | 'unavailable'

export function WatchSection({ watches }: { watches: WatchSectionData }) {
  return (
    <section
      style={{
        border: '2px solid #343944',
        padding: '20px',
        backgroundColor: '#10131a',
        boxShadow: '5px 5px 0 #040507',
        width: '100%',
        boxSizing: 'border-box',
        color: '#f6f4ee',
      }}
    >
      <details open className="group-details">
        <summary
          className="group-summary"
          style={{
            cursor: 'pointer',
            listStyle: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            textTransform: 'uppercase',
            fontSize: '16px',
            letterSpacing: '0.08em',
            color: '#c6c2b8',
            borderBottom: '1px solid #232733',
            paddingBottom: '10px',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              className="collapse-arrow"
              style={{ display: 'inline-block', fontSize: '12px' }}
            >
              ▼
            </span>
            <span>Watches (offchain)</span>
          </div>
          <SectionSummary watches={watches} />
        </summary>
        <WatchList watches={watches} />
      </details>
    </section>
  )
}

function WatchList({ watches }: { watches: WatchSectionData }) {
  if (watches === 'unavailable') {
    return (
      <div style={{ color: '#ff5a64', fontSize: '13px' }}>
        Could not load watch status. See the backend logs.
      </div>
    )
  }
  if (watches.length === 0) {
    return (
      <div style={{ color: '#6b7280', fontSize: '13px' }}>
        No public watches configured
      </div>
    )
  }
  const sorted = [...watches].sort(compareWatches)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {sorted.map((watch, index) => (
        <WatchRow
          key={watch.location.name}
          watch={watch}
          isFirst={index === 0}
        />
      ))}
    </div>
  )
}

function SectionSummary({ watches }: { watches: WatchSectionData }) {
  if (watches === 'unavailable') {
    return <SummaryText color="#ff5a64" text="Watch status unavailable" />
  }
  if (watches.length === 0) {
    return <SummaryText color="#6b7280" text="No public watches" />
  }
  const withErrors = countWatches(watches, ['failed', 'stale'])
  // A stale watch keeps the diff from its last success, so count by diff.
  const withChanges = watches.filter((w) => w.pending !== undefined).length
  // No comparable observation, so not a clean result either.
  const unchecked = countWatches(watches, [
    'awaiting-refresh',
    'never-run',
    'disabled',
  ])
  const parts: string[] = []
  if (withChanges > 0) {
    parts.push(`Changes in ${withChanges} ${plural(withChanges)}`)
  }
  if (withErrors > 0) {
    parts.push(`${withErrors} ${plural(withErrors)} failing`)
  }
  if (unchecked > 0) {
    parts.push(`${unchecked} not checked`)
  }
  if (parts.length === 0) {
    return <SummaryText color="#6b7280" text="No changes detected" />
  }
  const color =
    withErrors > 0 ? '#ff5a64' : withChanges > 0 ? '#ffb155' : '#ffe67a'
  return <SummaryText color={color} text={parts.join(' · ')} />
}

function SummaryText({ color, text }: { color: string; text: string }) {
  return (
    <span style={{ fontSize: '12px', color, fontWeight: 600 }}>{text}</span>
  )
}

function WatchRow({
  watch,
  isFirst,
}: {
  watch: ClassifiedWatch
  isFirst: boolean
}) {
  const diffLines =
    watch.pending !== undefined ? watchDiffToLines(watch.pending.diff) : []
  const header = (
    <WatchRowHeader watch={watch} expandable={diffLines.length > 0} />
  )

  return (
    <div
      style={{
        paddingTop: isFirst ? '0px' : '6px',
        borderTop: isFirst ? undefined : '1px solid #1c202d',
        paddingRight: '8px',
      }}
    >
      {diffLines.length > 0 ? (
        <details
          style={{ borderLeft: `3px solid ${CHIPS[watch.status].borderColor}` }}
        >
          <summary style={{ cursor: 'pointer', display: 'block' }}>
            {header}
          </summary>
          <WatchDiffLines lines={diffLines} />
        </details>
      ) : (
        header
      )}
    </div>
  )
}

function WatchRowHeader({
  watch,
  expandable,
}: {
  watch: ClassifiedWatch
  expandable: boolean
}) {
  const chip = CHIPS[watch.status]
  const details = [statusLabel(watch.status)]
  if (watch.pending !== undefined) {
    details.push(
      `${watch.pending.pendingItems} pending`,
      `${watch.pending.changedPaths} changed`,
    )
  }
  // Disabled and never-run watches publish no record, so there is no
  // timestamp to claim either way.
  if (watch.record !== undefined) {
    details.push(`last success ${formatTimestamp(watch.record.timestamp)}`)
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        flexWrap: 'wrap',
        padding: expandable ? '8px 10px' : '4px 0',
        backgroundColor: expandable ? '#1a1309' : 'transparent',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span
          style={{ fontSize: '14px', fontWeight: 650, letterSpacing: '0.1em' }}
        >
          {watch.location.name}
        </span>
        <span
          style={{
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#9aa0ad',
            border: '1px solid #3a3f4d',
            padding: '1px 6px',
          }}
        >
          {watch.location.kind}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '11px',
          letterSpacing: '0.06em',
          color: '#9aa0ad',
        }}
      >
        <span>{details.join(' · ')}</span>
        {expandable && (
          <span
            style={{
              color: '#fef4d0',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            Click to expand
          </span>
        )}
        <span
          style={{
            border: `2px solid ${chip.borderColor}`,
            backgroundColor: chip.backgroundColor,
            color: chip.color,
            letterSpacing: '0.12em',
            padding: '3px 9px',
            flexShrink: 0,
          }}
        >
          {chip.label}
        </span>
      </div>
    </div>
  )
}

function WatchDiffLines({ lines }: { lines: string[] }) {
  return (
    <pre
      style={{
        margin: '10px 0 0',
        padding: '14px',
        border: '1px solid #393f4c',
        backgroundColor: '#141824',
        fontSize: '12px',
        lineHeight: '1.45',
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
      }}
    >
      {lines.map((line, index) => (
        <div key={index} style={lineStyle(line)}>
          {line}
        </div>
      ))}
    </pre>
  )
}

function lineStyle(line: string): React.CSSProperties | undefined {
  if (line.startsWith('+')) {
    return { background: '#033a16', color: '#87e29a' }
  }
  if (line.startsWith('-')) {
    return { background: '#67060c', color: '#d1b9b3' }
  }
  return undefined
}

function compareWatches(a: ClassifiedWatch, b: ClassifiedWatch): number {
  const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
  if (byStatus !== 0) {
    return byStatus
  }
  return compareByPendingCount(a, b)
}

function formatTimestamp(timestamp: UnixTime | null): string {
  if (timestamp === null) {
    return 'never'
  }
  return UnixTime.toDate(timestamp).toISOString().replace('.000Z', 'Z')
}

function countWatches(
  watches: ClassifiedWatch[],
  statuses: WatchStatusKind[],
): number {
  return watches.filter((watch) => statuses.includes(watch.status)).length
}

function plural(count: number): string {
  return count === 1 ? 'watch' : 'watches'
}
