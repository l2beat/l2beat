import { Fragment, useState } from 'react'
import type { AuditsUnitDetails } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { SolidityLine } from './SolidityLine'

type Diff = NonNullable<AuditsUnitDetails['diff']>
type Hunk = Diff['hunks'][number]

/**
 * Unified diff rendered from precomputed hunks; no diffing happens here.
 * Formatting, comment and revert message changes were already ignored when
 * the coverage was generated, so every shown change counts.
 */
export function UnitDiffView({
  diff,
  source,
  startLine,
}: {
  diff: Diff
  source: string
  startLine: number
}) {
  if (diff.hunks.length === 0) {
    return (
      <p className="px-4 py-2 text-secondary text-xs">
        No textual difference after normalization.
      </p>
    )
  }
  const lines = source.split('\n')
  let cursor = startLine
  return (
    <div className="overflow-x-auto bg-surface-primary font-mono text-[11px] leading-[18px]">
      <table className="w-full border-collapse">
        <tbody>
          {diff.hunks.map((hunk) => {
            const from = cursor
            cursor =
              hunk.newStart + hunk.lines.filter((l) => l.type !== '-').length
            return (
              <Fragment key={hunk.newStart}>
                <ContextLines
                  start={from}
                  lines={lines.slice(
                    from - startLine,
                    hunk.newStart - startLine,
                  )}
                />
                <HunkRows hunk={hunk} />
              </Fragment>
            )
          })}
          <ContextLines
            start={cursor}
            lines={lines.slice(cursor - startLine)}
          />
        </tbody>
      </table>
    </div>
  )
}

function HunkRows({ hunk }: { hunk: Hunk }) {
  return (
    <>
      <tr className="bg-surface-secondary text-secondary">
        <td colSpan={3} className="px-3 py-0.5">
          Audited {hunk.oldStart} → Deployed {hunk.newStart}
        </td>
      </tr>
      {hunk.lines.map((line, i) => (
        <tr
          key={i}
          className={cn(
            'align-top',
            line.type === '+' && 'bg-positive/10',
            line.type === '-' && 'bg-negative/10',
          )}
        >
          <td className="w-10 min-w-10 select-none pr-2 text-right text-secondary">
            {line.oldLine ?? ''}
          </td>
          <td className="w-10 min-w-10 select-none pr-2 text-right text-secondary">
            {line.newLine ?? ''}
          </td>
          <td className="whitespace-pre pr-3">
            <span className="inline-block w-4 select-none">
              {line.type === ' ' ? '' : line.type}
            </span>
            <SolidityLine text={line.text} />
          </td>
        </tr>
      ))}
    </>
  )
}

function ContextLines({ lines, start }: { lines: string[]; start: number }) {
  const [open, setOpen] = useState(false)
  if (!lines.length) return null
  return (
    <>
      <tr>
        <td colSpan={3}>
          <button
            type="button"
            className="w-full px-3 py-1 text-left text-link hover:bg-surface-secondary"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide' : 'Show'} {lines.length} unchanged deployed{' '}
            {lines.length === 1 ? 'line' : 'lines'}
          </button>
        </td>
      </tr>
      {open &&
        lines.map((text, i) => (
          <tr key={start + i}>
            <td />
            <td className="select-none pr-2 text-right text-secondary">
              {start + i}
            </td>
            <td className="whitespace-pre pl-4">
              <SolidityLine text={text} />
            </td>
          </tr>
        ))}
    </>
  )
}
