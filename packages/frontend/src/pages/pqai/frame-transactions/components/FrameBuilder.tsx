import {
  type PointerEvent,
  type ReactNode,
  type Ref,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Checkbox } from '~/components/core/Checkbox'
import { DashedButton } from '~/components/core/DashedButton'
import { useIsomorphicLayoutEffect } from '~/hooks/useIsomorphicLayoutEffect'
import { CheckIcon } from '~/icons/Check'
import { ChevronIcon } from '~/icons/Chevron'
import { CloseIcon } from '~/icons/Close'
import { GripIcon } from '~/icons/Grip'
import { PlusIcon } from '~/icons/Plus'
import { cn } from '~/utils/cn'
import type { FrameExample } from '../content'
import {
  type ApprovalScope,
  FRAME_MODES,
  type FrameMode,
  type FrameSpec,
  type FrameTarget,
  MAX_FRAMES,
  SCOPE_LABELS,
  simulate,
  TARGETS,
} from '../frames'
import { PartLabel } from './Tables'
import { type DragState, useDragReorder } from './useDragReorder'

/**
 * Compose frames, starting from an example, and see whether the transaction
 * is valid, where its validation prefix ends and whether the public mempool
 * relays it.
 */
export function FrameBuilder({
  examples,
  initialId,
}: {
  examples: FrameExample[]
  initialId?: string
}) {
  const initial = examples.find((e) => e.id === initialId) ?? examples[0]
  const [preset, setPreset] = useState<string | undefined>(initial?.id)
  // Each frame keeps its id through edits and moves, so its row, and the
  // focus in it, moves with it.
  const nextId = useRef(0)
  const withIds = (specs: FrameSpec[]) =>
    specs.map((spec) => ({ id: nextId.current++, spec }))
  const [rows, setRows] = useState(() => withIds(toSpecs(initial)))
  const frames = rows.map((row) => row.spec)
  const verdict = simulate(frames)
  const payerFrame = verdict.payerFrame

  const edit = (next: { id: number; spec: FrameSpec }[]) => {
    setRows(next)
    setPreset(undefined)
  }
  const update = (i: number, spec: FrameSpec) =>
    edit(rows.map((row, j) => (j === i ? { ...row, spec } : row)))
  const move = (from: number, to: number) => {
    const next = [...rows]
    const [row] = next.splice(from, 1)
    if (row) next.splice(to, 0, row)
    edit(next)
  }
  const { listRef, rowRef, handleProps, drag } = useDragReorder(
    rows.map((row) => row.id),
    move,
  )

  const flipEls = useRef(new Map<number, HTMLDivElement>())
  const runningAnims = useRef(new Map<number, Animation>())
  const pendingFlip = useRef<{
    movedId: number
    offsets: Map<number, number>
  } | null>(null)

  const bindRowRef = (id: number) => (el: HTMLDivElement | null) => {
    const dragCleanup = rowRef(id)(el)
    if (el) flipEls.current.set(id, el)
    return () => {
      dragCleanup?.()
      if (flipEls.current.get(id) === el) flipEls.current.delete(id)
    }
  }

  const moveWithAnimation = (from: number, to: number) => {
    const moved = rows[from]
    if (!moved || to < 0 || to >= rows.length || from === to) return
    const listTop = listRef.current?.getBoundingClientRect().top ?? 0
    const offsets = new Map<number, number>()
    for (const [id, el] of flipEls.current) {
      offsets.set(id, el.getBoundingClientRect().top - listTop)
    }
    pendingFlip.current = { movedId: moved.id, offsets }
    move(from, to)
  }

  useIsomorphicLayoutEffect(() => {
    const pending = pendingFlip.current
    if (!pending) return
    pendingFlip.current = null
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    for (const anim of runningAnims.current.values()) {
      anim.cancel()
    }
    runningAnims.current.clear()

    const listTop = listRef.current?.getBoundingClientRect().top ?? 0
    for (const [id, el] of flipEls.current) {
      const prevOffset = pending.offsets.get(id)
      if (prevOffset === undefined) continue
      const nextOffset = el.getBoundingClientRect().top - listTop
      const deltaY = prevOffset - nextOffset
      if (Math.abs(deltaY) < 1) continue

      const lifted = id === pending.movedId ? { zIndex: 10 } : {}
      const anim = el.animate(
        [
          { transform: `translateY(${deltaY}px)`, ...lifted },
          { transform: 'translateY(0)', ...lifted },
        ],
        {
          duration: 180,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      )
      runningAnims.current.set(id, anim)
      const clear = () => {
        if (runningAnims.current.get(id) === anim) {
          runningAnims.current.delete(id)
        }
      }
      anim.onfinish = clear
      anim.oncancel = clear
    }
  }, [rows, listRef])

  useEffect(
    () => () => {
      for (const anim of runningAnims.current.values()) {
        anim.cancel()
      }
      runningAnims.current.clear()
    },
    [],
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-medium text-label-value-14">Start from</span>
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            aria-pressed={preset === example.id}
            onClick={() => {
              setRows(withIds(toSpecs(example)))
              setPreset(example.id)
            }}
            className={cn(
              'h-8 rounded-md px-2.5 font-medium text-label-value-13 transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
              preset === example.id
                ? 'bg-brand text-white'
                : 'bg-surface-secondary hover:bg-surface-tertiary',
            )}
          >
            {example.short}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div ref={listRef} className="relative flex flex-col gap-1.5">
          {rows.map(({ id, spec: frame }, i) => (
            <div key={id} className="flex flex-col gap-1.5">
              {i === 0 && payerFrame !== undefined && (
                <PartLabel accent>Validation prefix</PartLabel>
              )}
              {payerFrame !== undefined && i === payerFrame + 1 && (
                <PartLabel>Execution</PartLabel>
              )}
              <FrameRow
                rowRef={bindRowRef(id)}
                handleProps={handleProps(id)}
                dragging={drag?.id === id}
                index={i}
                frame={frame}
                count={frames.length}
                inPrefix={payerFrame !== undefined && i <= payerFrame}
                failed={verdict.invalid?.frame === i}
                onChange={(next) => update(i, next)}
                onMove={(by) => moveWithAnimation(i, i + by)}
                onRemove={() => edit(rows.filter((_, j) => j !== i))}
              />
            </div>
          ))}
          <DropLine drag={drag} />
          <DashedButton
            className="mt-1 h-10 rounded-lg"
            aria-disabled={frames.length >= MAX_FRAMES}
            onClick={() => {
              if (frames.length < MAX_FRAMES) {
                edit([
                  ...rows,
                  ...withIds([{ mode: 'SENDER', target: 'contract' }]),
                ])
              }
            }}
          >
            <PlusIcon className="size-4" />
            Add frame
          </DashedButton>
        </div>
        <div className="order-first flex flex-col gap-3 rounded-lg bg-surface-secondary p-4">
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
            flags allow. Full mempool rules are covered further down.
          </p>
        </div>
      </div>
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
  rowRef,
  handleProps,
  dragging,
  index,
  frame,
  count,
  inPrefix,
  failed,
  onChange,
  onMove,
  onRemove,
}: {
  rowRef: Ref<HTMLDivElement>
  handleProps: { onPointerDown: (e: PointerEvent<HTMLElement>) => void }
  dragging: boolean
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
  const name = `Frame ${index}`
  return (
    <div
      ref={rowRef}
      className={cn(
        'relative flex flex-wrap items-center gap-2 rounded-lg border-l-4 p-2 transition-colors duration-150 md:flex-nowrap md:items-start',
        failed ? 'border-negative' : 'border-transparent',
        // Opaque backing keeps the prefix tint solid while sliding over other rows
        inPrefix
          ? 'bg-linear-to-r bg-surface-primary from-(--accent)/10 to-(--accent)/10'
          : 'bg-surface-secondary',
        dragging && 'z-10 shadow-lg ring-1 ring-brand will-change-transform',
      )}
    >
      {/* The arrows below move it by keyboard and screen reader */}
      <div
        {...handleProps}
        title="Drag to move"
        className={cn(
          'flex h-8 touch-none select-none items-center rounded-md',
          dragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
      >
        <GripIcon className="size-4 fill-secondary" />
        <span className="w-5 text-center font-medium text-label-value-14 tabular-nums">
          {index}
        </span>
      </div>
      {/* On phones the mode sits beside the handle and buttons, the fields on
          a line of their own. From md the mode and fields wrap between the
          handle and the buttons, so the buttons never take a line alone. */}
      <div className="contents md:flex md:min-w-0 md:flex-1 md:flex-wrap md:items-center md:gap-2">
        <FieldSelect
          label={`${name} mode`}
          value={frame.mode}
          className="font-semibold uppercase"
          options={FRAME_MODES.map((mode) => ({ value: mode, label: mode }))}
          onChange={(mode) => onChange(withMode(mode as FrameMode))}
        />
        <div className="flex flex-wrap items-center gap-2 max-md:order-last max-md:basis-full md:contents">
          {targets.length > 1 ? (
            <FieldSelect
              label={`${name} target`}
              value={frame.target}
              options={targets.map((t) => ({
                value: t.target,
                label: t.label,
              }))}
              onChange={(target) =>
                onChange(withTarget(frame, target as FrameTarget))
              }
            />
          ) : (
            <span className="px-1 font-medium text-label-value-14">
              {targets[0]?.label}
            </span>
          )}
          {frame.mode === 'VERIFY' && frame.target !== 'expiry' && (
            <FieldSelect
              label={`${name} approval`}
              value={frame.scope ?? 'none'}
              options={APPROVAL_OPTIONS}
              onChange={(scope) =>
                onChange({
                  ...frame,
                  scope:
                    scope === 'none' ? undefined : (scope as ApprovalScope),
                })
              }
            />
          )}
          {(frame.mode === 'SENDER' || frame.mode === 'DEFAULT') && (
            <FlagCheckbox
              name="frameBuilderBatch"
              checked={frame.batch}
              onChange={(batch) => onChange({ ...frame, batch })}
            >
              Atomic batch
            </FlagCheckbox>
          )}
          {frame.mode === 'SENDER' && (
            <FlagCheckbox
              name="frameBuilderValue"
              checked={frame.value}
              onChange={(value) => onChange({ ...frame, value })}
            >
              Sends ETH
            </FlagCheckbox>
          )}
        </div>
      </div>
      <div className="ml-auto flex shrink-0 gap-1">
        <IconButton
          label={`Move ${name.toLowerCase()} up`}
          disabled={index === 0}
          onClick={() => onMove(-1)}
        >
          <ChevronIcon className="size-3 rotate-180 fill-primary" />
        </IconButton>
        <IconButton
          label={`Move ${name.toLowerCase()} down`}
          disabled={index === count - 1}
          onClick={() => onMove(1)}
        >
          <ChevronIcon className="size-3 fill-primary" />
        </IconButton>
        <IconButton
          label={`Remove ${name.toLowerCase()}`}
          disabled={count === 1}
          onClick={onRemove}
        >
          <CloseIcon className="size-2.5 fill-primary" />
        </IconButton>
      </div>
    </div>
  )
}

function FieldSelect({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <span className="relative inline-flex">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'h-8 cursor-pointer appearance-none rounded-md bg-surface-primary pr-7 pl-2.5 font-medium text-label-value-14 text-primary',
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

function FlagCheckbox({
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

function toSpecs(example: FrameExample | undefined): FrameSpec[] {
  return (example?.frames ?? []).map(
    ({ mode, target, scope, batch, value }) => ({
      mode,
      target,
      scope,
      batch,
      value,
    }),
  )
}

function withMode(mode: FrameMode): FrameSpec {
  const target = TARGETS[mode][0]?.target ?? 'contract'
  return withTarget({ mode, target }, target)
}

function withTarget(frame: FrameSpec, target: FrameTarget): FrameSpec {
  const scope: ApprovalScope | undefined =
    frame.mode !== 'VERIFY' || target === 'expiry'
      ? undefined
      : target === 'sender'
        ? 'both'
        : 'payment'
  return { ...frame, target, scope }
}

/** Where a dragged frame lands, between two rows. */
function DropLine({ drag }: { drag: DragState | undefined }) {
  if (drag?.line === undefined) return null
  return (
    <div
      aria-hidden
      className="-translate-y-1/2 pointer-events-none absolute inset-x-0 z-20 h-0.5 rounded-full bg-brand"
      style={{ top: drag.line }}
    />
  )
}
