import { type ReactNode, useRef, useState } from 'react'
import { Checkbox } from '~/components/core/Checkbox'
import { DashedButton } from '~/components/core/DashedButton'
import { CheckIcon } from '~/icons/Check'
import { ChevronIcon } from '~/icons/Chevron'
import { CloseIcon } from '~/icons/Close'
import { PlusIcon } from '~/icons/Plus'
import { cn } from '~/utils/cn'
import { EXAMPLES, type FrameExample } from '../content/examples'
import {
  type ApprovalScope,
  FRAME_MODES,
  type FrameSpec,
  MAX_FRAMES,
  SCOPE_LABELS,
  simulate,
  TARGETS,
  withMode,
  withTarget,
} from '../frames'
import { ChoiceButton, frameTint, PartLabel } from './FrameParts'

interface Row {
  /** Kept through edits and moves, so a row keeps its focus as it moves. */
  id: number
  frame: FrameSpec
}

/**
 * Compose frames, starting from an example, and see whether the transaction
 * is valid, where its validation prefix ends and whether the public mempool
 * relays it.
 */
export function FrameBuilder({ initial }: { initial: FrameExample }) {
  const nextId = useRef(0)
  const toRows = (example: FrameExample): Row[] =>
    example.frames.map(({ mode, target, scope, batch, value }) => ({
      id: nextId.current++,
      frame: { mode, target, scope, batch, value },
    }))
  const [preset, setPreset] = useState<string | undefined>(initial.id)
  const [rows, setRows] = useState(() => toRows(initial))
  const verdict = simulate(rows.map((row) => row.frame))
  const payerFrame = verdict.payerFrame

  const edit = (next: Row[]) => {
    setRows(next)
    setPreset(undefined)
  }
  const update = (i: number, frame: FrameSpec) =>
    edit(rows.map((row, j) => (j === i ? { ...row, frame } : row)))
  const move = (from: number, to: number) => {
    const next = [...rows]
    const [row] = next.splice(from, 1)
    if (row) next.splice(to, 0, row)
    edit(next)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-medium text-label-value-14">Start from</span>
        {EXAMPLES.map((example) => (
          <ChoiceButton
            key={example.id}
            selected={preset === example.id}
            onClick={() => {
              setRows(toRows(example))
              setPreset(example.id)
            }}
            className="bg-surface-secondary"
          >
            {example.short}
          </ChoiceButton>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-lg bg-surface-secondary p-4">
        {verdict.invalid ? (
          <VerdictLine ok={false} title="Invalid">
            {verdict.invalid.frame !== undefined &&
              `Frame ${verdict.invalid.frame}: `}
            {verdict.invalid.reason}
          </VerdictLine>
        ) : (
          <VerdictLine ok title="Valid">
            Frame {payerFrame} approves payment, which ends the validation
            prefix.
          </VerdictLine>
        )}
        {verdict.mempool && (
          <VerdictLine
            ok={verdict.mempool.relayed}
            title={
              verdict.mempool.relayed
                ? 'Relayed by the public mempool'
                : 'Not relayed by the public mempool'
            }
          >
            {verdict.mempool.reason}
            {!verdict.mempool.relayed &&
              ' It can still reach a block through a private mempool.'}
          </VerdictLine>
        )}
        <p className="border-divider border-t pt-3 text-paragraph-13 text-secondary">
          Assumes every proof holds and every VERIFY frame approves what its
          flags allow, with leanSPHINCS at 23,500 gas. Full mempool rules are
          covered further down.
        </p>
      </div>
      <ol className="flex flex-col gap-1.5">
        {rows.map(({ id, frame }, i) => (
          <li key={id} className="flex flex-col gap-1.5">
            {i === 0 && payerFrame !== undefined && (
              <PartLabel inPrefix>Validation prefix</PartLabel>
            )}
            {payerFrame !== undefined && i === payerFrame + 1 && (
              <PartLabel>Execution</PartLabel>
            )}
            <FrameRow
              index={i}
              frame={frame}
              count={rows.length}
              inPrefix={payerFrame !== undefined && i <= payerFrame}
              failed={verdict.invalid?.frame === i}
              onChange={(next) => update(i, next)}
              onMove={(by) => move(i, i + by)}
              onRemove={() => edit(rows.filter((_, j) => j !== i))}
            />
          </li>
        ))}
      </ol>
      <DashedButton
        className="h-10 rounded-lg"
        aria-disabled={rows.length >= MAX_FRAMES}
        onClick={() => {
          if (rows.length < MAX_FRAMES) {
            edit([
              ...rows,
              {
                id: nextId.current++,
                frame: { mode: 'SENDER', target: 'contract' },
              },
            ])
          }
        }}
      >
        <PlusIcon className="size-4" />
        Add frame
      </DashedButton>
    </div>
  )
}

// Short enough for a VERIFY row to fit on one line from md
const APPROVAL_OPTIONS: { value: ApprovalScope | 'none'; label: string }[] = [
  { value: 'none', label: 'Approves nothing' },
  { value: 'execution', label: SCOPE_LABELS.execution },
  { value: 'payment', label: SCOPE_LABELS.payment },
  { value: 'both', label: 'Approves both' },
]

function FrameRow({
  index,
  frame,
  count,
  inPrefix,
  failed,
  onChange,
  onMove,
  onRemove,
}: {
  index: number
  frame: FrameSpec
  count: number
  inPrefix: boolean
  failed: boolean
  onChange: (frame: FrameSpec) => void
  onMove: (by: number) => void
  onRemove: () => void
}) {
  const targets = TARGETS[frame.mode]
  const name = `frame ${index}`
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2 rounded-lg p-2 md:flex-nowrap md:items-start',
        frameTint(inPrefix),
      )}
    >
      <span
        className={cn(
          'flex h-8 w-6 items-center justify-center font-medium text-label-value-14 tabular-nums',
          failed && 'font-bold text-negative',
        )}
      >
        {index}
      </span>
      {/* On phones the mode sits beside the number and buttons, the fields
          on a line of their own. From md they wrap between the two. */}
      <div className="contents md:flex md:min-w-0 md:flex-1 md:flex-wrap md:items-center md:gap-2">
        <FieldSelect
          label={`Mode of ${name}`}
          value={frame.mode}
          className="font-semibold uppercase"
          options={FRAME_MODES.map((mode) => ({ value: mode, label: mode }))}
          onChange={(mode) => onChange(withMode(mode))}
        />
        <div className="flex flex-wrap items-center gap-2 max-md:order-last max-md:basis-full md:contents">
          {targets.length > 1 ? (
            <FieldSelect
              label={`Target of ${name}`}
              value={frame.target}
              options={targets.map((t) => ({
                value: t.target,
                label: t.label,
              }))}
              onChange={(target) => onChange(withTarget(frame, target))}
            />
          ) : (
            <span className="px-1 font-medium text-label-value-14">
              {targets[0]?.label}
            </span>
          )}
          {frame.mode === 'VERIFY' && frame.target !== 'expiry' && (
            <FieldSelect
              label={`Approval of ${name}`}
              value={frame.scope ?? 'none'}
              options={APPROVAL_OPTIONS}
              onChange={(scope) =>
                onChange({
                  ...frame,
                  scope: scope === 'none' ? undefined : scope,
                })
              }
            />
          )}
          {(frame.mode === 'SENDER' || frame.mode === 'DEFAULT') && (
            <Flag
              name={`frameBuilderBatch${index}`}
              checked={frame.batch}
              onChange={(batch) => onChange({ ...frame, batch })}
            >
              Atomic batch
            </Flag>
          )}
          {frame.mode === 'SENDER' && (
            <Flag
              name={`frameBuilderValue${index}`}
              checked={frame.value}
              onChange={(value) => onChange({ ...frame, value })}
            >
              Sends ETH
            </Flag>
          )}
        </div>
      </div>
      <div className="ml-auto flex shrink-0 gap-1">
        <IconButton
          label={`Move ${name} up`}
          disabled={index === 0}
          onClick={() => onMove(-1)}
        >
          <ChevronIcon className="size-3 rotate-180 fill-primary" />
        </IconButton>
        <IconButton
          label={`Move ${name} down`}
          disabled={index === count - 1}
          onClick={() => onMove(1)}
        >
          <ChevronIcon className="size-3 fill-primary" />
        </IconButton>
        <IconButton
          label={`Remove ${name}`}
          disabled={count === 1}
          onClick={onRemove}
        >
          <CloseIcon className="size-2.5 fill-primary" />
        </IconButton>
      </div>
    </div>
  )
}

/** A select over typed values: the chosen option's value comes back as
 *  its own type, found by its index. */
function FieldSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  className?: string
}) {
  return (
    <span className="relative inline-flex">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => {
          const option = options[e.target.selectedIndex]
          if (option) onChange(option.value)
        }}
        className={cn(
          // leading-5: Safari cuts a select's text to its line, and one as
          // tall as the font size costs g, p and y their tails.
          'h-8 cursor-pointer appearance-none rounded-md bg-surface-primary pr-7 pl-2.5 font-medium text-label-value-14 text-primary leading-5',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
          className,
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 right-2.5 size-2.5 fill-primary" />
    </span>
  )
}

function Flag({
  name,
  checked,
  onChange,
  children,
}: {
  name: string
  checked: boolean | undefined
  onChange: (checked: boolean) => void
  children: ReactNode
}) {
  return (
    <Checkbox
      name={name}
      checked={checked ?? false}
      onCheckedChange={(state) => onChange(state === true)}
      className="bg-surface-primary primary-card:bg-surface-primary"
    >
      {children}
    </Checkbox>
  )
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex size-8 items-center justify-center rounded-md bg-surface-primary transition-colors hover:bg-surface-tertiary',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface-primary',
      )}
    >
      {children}
    </button>
  )
}

function VerdictLine({
  ok,
  title,
  children,
}: {
  ok: boolean
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
        {ok ? (
          <CheckIcon className="size-4 stroke-2 stroke-positive" />
        ) : (
          <CloseIcon className="size-2.5 fill-negative" />
        )}
      </span>
      <div>
        <span
          className={cn(
            'block font-semibold text-label-value-14 uppercase',
            ok ? 'text-positive' : 'text-negative',
          )}
        >
          {title}
        </span>
        <p className="mt-0.5 text-paragraph-14">{children}</p>
      </div>
    </div>
  )
}
