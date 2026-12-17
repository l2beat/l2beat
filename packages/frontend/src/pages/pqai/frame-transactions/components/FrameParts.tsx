import { Fragment, type ReactNode } from 'react'
import { Markdown } from '~/components/markdown/Markdown'
import { cn } from '~/utils/cn'
import { Prose } from '../../article/components/ArticleParts'
import type { ExampleFrame } from '../content/examples'
import {
  type FrameMode,
  flagsLabel,
  prefixLength,
  targetLabel,
} from '../frames'

/** The guide's paragraphs: block Markdown at body size. */
export function Paragraphs({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <Markdown
      ignoreGlossary
      className={cn(
        'space-y-3 text-paragraph-15 md:text-paragraph-16 [&_code]:text-[0.875em]',
        className,
      )}
    >
      {children}
    </Markdown>
  )
}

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

/** The name of a part of a frame transaction, above its frames. */
export function PartLabel({
  inPrefix,
  className,
  children,
}: {
  inPrefix?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'mt-1 font-semibold text-label-value-12 uppercase',
        inPrefix && 'text-brand-deep',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** A frame's background: tinted while it is in the validation prefix. */
export function frameTint(inPrefix: boolean) {
  return inPrefix ? 'bg-brand/10' : 'bg-surface-secondary'
}

/**
 * An example's frames as rows in run order, under the part of the
 * transaction each belongs to. The columns line up across rows.
 */
export function ExampleFrames({ frames }: { frames: ExampleFrame[] }) {
  const prefix = prefixLength(frames)
  return (
    <div className="grid grid-cols-[auto_auto_minmax(0,1fr)] gap-y-1.5">
      {frames.map((frame, i) => {
        const flags = flagsLabel(frame)
        return (
          <Fragment key={i}>
            {i === 0 && (
              <PartLabel inPrefix className="col-span-3">
                Validation prefix
              </PartLabel>
            )}
            {i === prefix && (
              <PartLabel className="col-span-3">Execution</PartLabel>
            )}
            <div
              className={cn(
                'col-span-3 grid grid-cols-subgrid items-center gap-x-3 rounded-lg px-3 py-2',
                frameTint(i < prefix),
              )}
            >
              <span className="w-4 text-center font-medium text-label-value-14 tabular-nums">
                {i}
              </span>
              <ModeTag
                mode={frame.mode}
                className="justify-self-start bg-surface-primary"
              />
              <div className="flex flex-col gap-1 text-label-value-13">
                <span className="font-semibold text-label-value-14">
                  {frame.label ?? targetLabel(frame)}
                </span>
                {flags && <span>{flags}</span>}
                {frame.value && <span>Sends ETH</span>}
                {frame.data && (
                  <span>
                    <Prose>{frame.data}</Prose>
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

/** One of a set of choices, pressed while selected. */
export function ChoiceButton({
  selected,
  onClick,
  className,
  children,
}: {
  selected: boolean
  onClick: () => void
  className?: string
  children: string
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'h-8 rounded-md px-2.5 font-medium text-label-value-13 transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        selected
          ? 'bg-brand text-white'
          : [className, 'hover:bg-surface-tertiary'],
      )}
    >
      {children}
    </button>
  )
}
