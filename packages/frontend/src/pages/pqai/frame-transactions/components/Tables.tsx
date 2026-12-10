import { Fragment, type ReactNode } from 'react'
import { cn } from '~/utils/cn'
import { InlineMarkdown } from '../../components/DataTable'
import type { FrameExample } from '../content'
import {
  type FrameMode,
  flagsLabel,
  prefixLength,
  targetLabel,
} from '../frames'

export function ModeTag({
  mode,
  className,
}: {
  mode: FrameMode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded bg-surface-secondary px-1.5 py-0.5 font-semibold text-label-value-12 uppercase tracking-wide',
        className,
      )}
    >
      {mode}
    </span>
  )
}

/**
 * An example's frames as rows in run order, under the part of the transaction
 * each belongs to. The columns line up across rows.
 */
export function ExampleFrames({ example }: { example: FrameExample }) {
  const prefix = prefixLength(example.frames)
  return (
    <div className="grid grid-cols-[auto_auto_minmax(0,1fr)] gap-y-1.5">
      {example.frames.map((frame, i) => {
        const flags = flagsLabel(frame)
        return (
          <Fragment key={i}>
            {i === 0 && (
              <PartLabel accent className="col-span-3">
                Validation prefix
              </PartLabel>
            )}
            {i === prefix && (
              <PartLabel className="col-span-3">Execution</PartLabel>
            )}
            <div
              className={cn(
                'col-span-3 grid grid-cols-subgrid items-center gap-x-3 rounded-lg px-3 py-2',
                i < prefix ? 'bg-(--accent)/10' : 'bg-surface-secondary',
              )}
            >
              <span className="w-4 text-center font-medium text-label-value-14 tabular-nums">
                {i}
              </span>
              <ModeTag
                mode={frame.mode}
                className="justify-self-start bg-surface-primary"
              />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-label-value-14">
                  {frame.label ?? targetLabel(frame)}
                </span>
                {flags && <span className="text-label-value-13">{flags}</span>}
                {frame.value && (
                  <span className="text-label-value-13">Sends ETH</span>
                )}
                {frame.data && (
                  // Wrapped, so the Markdown's tooltip wrapper is one flex item.
                  <span className="text-label-value-13">
                    <InlineMarkdown>{frame.data}</InlineMarkdown>
                  </span>
                )}
              </div>
            </div>
          </Fragment>
        )
      })}
    </div>
  )
}

/** The name of a part of a frame transaction, above its frames. */
export function PartLabel({
  accent,
  className,
  children,
}: {
  accent?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'mt-1 font-semibold text-label-value-12 uppercase',
        accent && 'text-(--accent)',
        className,
      )}
    >
      {children}
    </span>
  )
}
