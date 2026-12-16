import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { VERIFY_COST } from '../../verifyCost'
import { WidgetFrame } from './ui'

/** Segments at least this share of the bar carry their name. */
const LABELLED_SHARE = 0.2

/** The 829 permutations of a verification, step by step. */
export function PermutationBars() {
  const total = VERIFY_COST.reduce((sum, row) => sum + row.permutations, 0)
  return (
    <WidgetFrame
      title={`The ${formatNumberWithCommas(total)} permutations of a verification`}
      hint="Each segment is one kind of call, in the order of the list. The layers’ encodings, chain steps, leaves and paths are added up."
    >
      <div className="flex h-7 gap-0.5">
        {VERIFY_COST.map((row) => {
          const share = row.permutations / total
          return (
            <span
              key={row.label}
              title={`${row.label}: ${row.permutations}`}
              className="flex min-w-1 items-center overflow-hidden rounded-sm bg-brand font-medium text-[11px] text-white"
              style={{ width: `${share * 100}%` }}
            >
              {share >= LABELLED_SHARE && (
                <span className="truncate px-1.5">{row.label}</span>
              )}
            </span>
          )
        })}
      </div>
      <ol className="flex flex-col gap-1.5">
        {VERIFY_COST.map((row) => (
          <li
            key={row.label}
            className="flex items-baseline justify-between gap-3 border-divider border-b pb-1.5 text-label-value-14 last:border-b-0 last:pb-0"
          >
            <span>
              <span className="font-semibold">{row.label}</span>
              <span>, {row.detail}</span>
            </span>
            <span className="font-medium tabular-nums">{row.permutations}</span>
          </li>
        ))}
      </ol>
    </WidgetFrame>
  )
}
