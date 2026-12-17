import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { type ReactNode, useMemo, useState } from 'react'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { toHex } from '../../crypto/bytes'
import {
  CHAIN_LENGTH,
  FORS_TREES,
  N,
  PREFIX_LEN,
  permutations,
  TARGET_SUM,
  V,
} from '../../crypto/constants'
import {
  type LayerTrace,
  type VerifyTrace,
  verifyTrace,
} from '../../crypto/trace'
import { type Layer, layerHeight } from '../../crypto/types'
import { TAMPERS } from '../../examples'
import { useInspected, useInspectedTrace } from '../Inspected'
import { DigitStrip } from './DigitStrip'
import { Hex, Label, Pill, Verdict, WidgetFrame } from './ui'

const LAYER_NAMES: Record<Layer, string> = {
  bottom: 'Bottom',
  middle: 'Middle',
  top: 'Top',
}

const WOTS_PK_PERMUTATIONS = permutations(PREFIX_LEN + V * N)

/** Verification of the inspected signature, every step on real values, with one bit flipped on demand. */
export function Verifier() {
  const { inspected } = useInspected()
  const original = useInspectedTrace()
  const [tamperId, setTamperId] = useState('none')
  const [prevInspected, setPrevInspected] = useState(inspected)
  if (inspected !== prevInspected) {
    setPrevInspected(inspected)
    if (tamperId !== 'none') setTamperId('none')
  }
  const tamper = TAMPERS.find((t) => t.id === tamperId)
  const trace = useMemo(() => {
    if (!tamper?.apply) return original
    const input = tamper.apply(inspected)
    return verifyTrace(input.publicKey, input.message, input.signature)
  }, [tamper, inspected, original])
  const sigKey = toHex(inspected.signature.subarray(0, N))

  return (
    <WidgetFrame
      title={`Verifying ${inspected.label}`}
      hint="Every value below is computed in your browser. Flip one bit of a part to see which step notices."
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-medium text-label-value-14">
          Flip a bit of
        </span>
        {TAMPERS.map((t) => (
          <Pill
            key={t.id}
            selected={t.id === tamperId}
            onClick={() => setTamperId(t.id)}
          >
            {t.label}
          </Pill>
        ))}
      </div>
      <Verdict ok={trace.valid}>
        <VerdictText trace={trace} />
      </Verdict>
      <Steps key={`${tamperId}-${sigKey}`} trace={trace} />
    </WidgetFrame>
  )
}

function VerdictText({ trace }: { trace: VerifyTrace }) {
  const cost = `${formatNumberWithCommas(trace.totals.hashCalls)} hash calls, ${formatNumberWithCommas(trace.totals.permutations)} permutations.`
  if (trace.valid) {
    return (
      <>
        <span className="font-semibold">Valid.</span> {cost}
      </>
    )
  }
  const failed = trace.layers.at(-1)
  if (trace.failedAt === 'root') {
    return (
      <>
        <span className="font-semibold">Rejected at the end:</span> the top
        layer leads to a root that isn’t PK.root. {cost}
      </>
    )
  }
  if (failed && trace.failedAt !== 'size') {
    return (
      <>
        <span className="font-semibold">
          Rejected at the {failed.layer} layer:
        </span>{' '}
        under counter {formatNumberWithCommas(failed.counter)}, its value’s
        digits sum to {failed.digitSum}, not {TARGET_SUM}. {cost}
      </>
    )
  }
  return <span className="font-semibold">Rejected: wrong length.</span>
}

function Steps({ trace }: { trace: VerifyTrace }) {
  const fields = trace.fields
  const reached = (layer: Layer) => trace.layers.find((l) => l.layer === layer)
  const forsPermutations =
    trace.steps.forsLeavesAndPaths.permutations +
    trace.steps.forsPublicKey.permutations

  return (
    <ol className="flex flex-col gap-1.5">
      <Step
        number={1}
        title="Digest"
        state="computed"
        permutations={trace.steps.digest.permutations}
        summary={
          fields &&
          `idx ${formatNumberWithCommas(fields.idx)}: bottom tree ${formatNumberWithCommas(fields.tree)}, leaf ${fields.leaf}, and one leaf in each of the ${FORS_TREES} FORS trees.`
        }
      >
        {trace.digest && (
          <Row
            label="Digest"
            detail="32 bytes from R, the public key, the parameter frame and the message (bytes 0–23 read)"
          >
            <Hex bytes={trace.digest} />
          </Row>
        )}
        {fields && (
          <Row label="FORS leaves" detail="tree 0 first">
            <span className="tabular-nums">{fields.leaves.join(', ')}</span>
          </Row>
        )}
      </Step>
      <Step
        number={2}
        title="FORS"
        state="computed"
        permutations={forsPermutations}
        summary={`${FORS_TREES} secrets hashed into leaves and climbed to their roots, and the roots hashed into the FORS public key. FORS has no check of its own: a wrong FORS public key shows up at the bottom layer.`}
      >
        <ul className="grid gap-x-4 gap-y-0.5 sm:grid-cols-2 lg:grid-cols-3">
          {trace.fors.map((tree) => (
            <li key={tree.tree} className="flex gap-2 text-label-value-13">
              <span className="w-24 shrink-0">
                Tree {tree.tree}, leaf {tree.leafIndex}
              </span>
              <Hex bytes={tree.root} head={6} />
            </li>
          ))}
        </ul>
        {trace.forsPublicKey && (
          <Row label="FORS public key">
            <Hex bytes={trace.forsPublicKey} />
          </Row>
        )}
      </Step>
      {(['bottom', 'middle', 'top'] as const).map((layer, i) => (
        <LayerStep
          key={layer}
          number={3 + i}
          layer={layer}
          trace={reached(layer)}
        />
      ))}
      <Step
        number={6}
        title="Compare with PK.root"
        state={
          trace.valid
            ? 'done'
            : trace.failedAt === 'root'
              ? 'failed'
              : 'skipped'
        }
        permutations={0}
        summary={
          trace.computedRoot
            ? trace.valid
              ? 'The top layer leads to PK.root.'
              : 'The top layer leads to another root.'
            : undefined
        }
      >
        {trace.computedRoot && trace.expectedRoot && (
          <>
            <Row label="Computed root">
              <Hex bytes={trace.computedRoot} />
            </Row>
            <Row label="Expected" detail="PK.root, from the public key">
              <Hex bytes={trace.expectedRoot} />
            </Row>
          </>
        )}
      </Step>
    </ol>
  )
}

function LayerStep({
  number,
  layer,
  trace,
}: {
  number: number
  layer: Layer
  trace?: LayerTrace
}) {
  const height = layerHeight(layer)
  const signs =
    layer === 'bottom'
      ? 'the FORS public key'
      : layer === 'middle'
        ? 'the bottom root'
        : 'the middle root'
  if (!trace) {
    return (
      <Step
        number={number}
        title={`${LAYER_NAMES[layer]} layer`}
        state="skipped"
        permutations={0}
      />
    )
  }
  const steps = trace.digits.reduce((sum, x) => sum + (CHAIN_LENGTH - 1 - x), 0)
  return (
    <Step
      number={number}
      title={`${LAYER_NAMES[layer]} layer`}
      state={trace.isCodeword ? 'done' : 'failed'}
      permutations={
        trace.isCodeword ? 1 + steps + WOTS_PK_PERMUTATIONS + height : 1
      }
      summary={
        trace.isCodeword
          ? `Signs ${signs}: digits sum to ${TARGET_SUM}, ${steps} chain steps, ${height} siblings.`
          : `Signs ${signs}: under counter ${formatNumberWithCommas(trace.counter)} the digits sum to ${trace.digitSum}.`
      }
      openByDefault={!trace.isCodeword}
    >
      <Row label="Value it signs" detail={signs}>
        <Hex bytes={trace.message} />
      </Row>
      <Row
        label="Encoding"
        detail={`the value hashed with counter ${formatNumberWithCommas(trace.counter)}`}
      >
        <Hex bytes={trace.encoding} />
      </Row>
      <Row label="Digits" detail={`${V} digits, sum ${trace.digitSum}`}>
        <DigitStrip digits={trace.digits} />
      </Row>
      {trace.leaf && (
        <Row label="Leaf" detail={`from the ${V} chain ends`}>
          <Hex bytes={trace.leaf} />
        </Row>
      )}
      {trace.root && (
        <Row label="Root" detail={`after ${height} siblings`}>
          <Hex bytes={trace.root} />
        </Row>
      )}
    </Step>
  )
}

function Step({
  number,
  title,
  state,
  permutations,
  summary,
  openByDefault = false,
  children,
}: {
  number: number
  title: string
  /** `computed` steps only hash; `done` and `failed` steps check something. */
  state: 'computed' | 'done' | 'failed' | 'skipped'
  permutations: number
  summary?: string | null
  openByDefault?: boolean
  children?: ReactNode
}) {
  const [open, setOpen] = useState(openByDefault)
  const expandable = state !== 'skipped' && !!children
  return (
    <li className="rounded-md bg-surface-primary">
      <button
        type="button"
        disabled={!expandable}
        aria-expanded={expandable ? open : undefined}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex w-full items-start gap-3 rounded-md p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
          expandable && 'cursor-pointer',
        )}
      >
        <span
          className={cn(
            'flex size-6 shrink-0 items-center justify-center rounded-full font-semibold text-label-value-12',
            state === 'computed' && 'bg-primary text-primary-invert',
            state === 'done' && 'bg-positive text-white',
            state === 'failed' && 'bg-negative text-white',
            state === 'skipped' && 'bg-surface-tertiary text-secondary',
          )}
        >
          {number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3">
            <span
              className={cn(
                'font-semibold text-label-value-15',
                state === 'skipped' && 'text-secondary',
              )}
            >
              {title}
            </span>
            <span className="text-label-value-13 tabular-nums">
              {state === 'skipped'
                ? 'Not reached'
                : `${formatNumberWithCommas(permutations)} permutation${permutations === 1 ? '' : 's'}`}
            </span>
          </span>
          {summary && state !== 'skipped' && (
            <span className="mt-0.5 block text-paragraph-14">{summary}</span>
          )}
        </span>
        {expandable && (
          <ChevronIcon
            className={cn(
              'mt-1.5 size-3 shrink-0 fill-current transition-transform',
              open && 'rotate-180',
            )}
          />
        )}
      </button>
      {open && expandable && (
        <div className="flex flex-col gap-2 px-3 pb-3 md:pl-12">{children}</div>
      )}
    </li>
  )
}

function Row({
  label,
  detail,
  children,
}: {
  label: string
  detail?: string
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <Label label={label} detail={detail} />
      <span className="min-w-0 text-label-value-14">{children}</span>
    </div>
  )
}
