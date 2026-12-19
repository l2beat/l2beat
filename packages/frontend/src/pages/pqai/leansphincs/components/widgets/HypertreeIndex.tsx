import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useMemo, useState } from 'react'
import { cn } from '~/utils/cn'
import {
  AUTOMATED_KEPT_HEIGHT,
  HEIGHT,
  LOWER_HEIGHT,
  N,
  type Profile,
  STANDARD_KEPT_HEIGHT,
  TOP_HEIGHT,
} from '../../crypto/constants'
import { digestIndex, hMsg, initialRandomizer } from '../../crypto/digest'
import { SphincsError } from '../../crypto/errors'
import { keccak256, shake256 } from '../../crypto/keccak'
import { expandKey } from '../../crypto/keyGen'
import { type GrindKey, grindRandomizer } from '../../crypto/sign'
import { type Layer, otsKeyOfIndex } from '../../crypto/types'
import { frameMessage } from '../../examples'
import { pow2 } from '../../format'
import { KAT } from '../../kat'
import { InlineMarkdown } from '../InlineMarkdown'
import { Field, Hex, Label, Pill, Verdict, WidgetFrame } from './ui'

const PRESETS = [
  'Send 1 ETH to Alice',
  'Swap 500 USDC for ETH',
  'Approve Uniswap router',
  'Vote yes on proposal #42',
  'Bridge 2 ETH to Arbitrum',
]

const LAYERS: {
  layer: Layer
  name: string
  height: number
  trees: number
  tint: string
}[] = [
  {
    layer: 'top',
    name: 'Top',
    height: TOP_HEIGHT,
    trees: 1,
    tint: 'bg-brand text-white',
  },
  {
    layer: 'middle',
    name: 'Middle',
    height: LOWER_HEIGHT,
    trees: 2 ** TOP_HEIGHT,
    tint: 'bg-brand/55 text-primary',
  },
  {
    layer: 'bottom',
    name: 'Bottom',
    height: LOWER_HEIGHT,
    trees: 2 ** (TOP_HEIGHT + LOWER_HEIGHT),
    tint: 'bg-brand/25',
  },
]

/** The bits above a layer's leaf name its tree. */
const TREE_BRACKETS: { layer: Layer; name: string; bits: number }[] = [
  { layer: 'middle', name: 'Middle', bits: TOP_HEIGHT },
  { layer: 'bottom', name: 'Bottom', bits: TOP_HEIGHT + LOWER_HEIGHT },
]

/** Demo keys expanded from the Spec.lean seed, one per profile. */
const DEMO_KEYS: Record<Profile, GrindKey> = (() => {
  const std = expandKey(shake256, KAT.seed, STANDARD_KEPT_HEIGHT)
  const auto = expandKey(shake256, KAT.seed, AUTOMATED_KEPT_HEIGHT)
  return {
    standard: {
      pkSeed: std.pkSeed,
      skPrf: std.skPrf,
      root: KAT.publicKey.subarray(N, 2 * N),
      keptHeight: STANDARD_KEPT_HEIGHT,
    },
    automated: {
      pkSeed: auto.pkSeed,
      skPrf: auto.skPrf,
      // A stand-in root, so the page doesn't build 2^20 leaves on load.
      root: keccak256(auto.pkSeed).subarray(0, N),
      keptHeight: AUTOMATED_KEPT_HEIGHT,
    },
  }
})()

interface GrindResult {
  r0: Uint8Array
  r0TopLeaf: number
  winningR: Uint8Array
  trials: number
  idx: number
}

/** The signer's own randomizer search, run on the demo key, plus where its
 *  starting `R0` landed. Undefined if the search gives up. */
function runRandomizerSearch(
  text: string,
  profile: Profile,
): GrindResult | undefined {
  const key = DEMO_KEYS[profile]
  const msg = frameMessage(text)
  const r0 = initialRandomizer(keccak256, key.skPrf, key.pkSeed, msg)
  const r0Digest = hMsg(keccak256, r0, key.pkSeed, key.root, msg)
  const r0TopLeaf = otsKeyOfIndex('top', digestIndex(r0Digest)).leaf
  try {
    const { randomizer, digest, trials } = grindRandomizer(keccak256, key, msg)
    return {
      r0,
      r0TopLeaf,
      winningR: randomizer,
      trials,
      idx: digestIndex(digest),
    }
  } catch (error) {
    if (error instanceof SphincsError) return undefined
    throw error
  }
}

/** The grid column of bit `i`: one spacer column after the top and the middle leaf. */
function column(i: number) {
  return (
    i + 1 + (i >= TOP_HEIGHT ? 1 : 0) + (i >= TOP_HEIGHT + LOWER_HEIGHT ? 1 : 0)
  )
}

/** Live randomizer `R` grinding on real Keccak-256 and the resulting 30-bit index split. */
export function HypertreeIndex() {
  const [text, setText] = useState(PRESETS[0] ?? 'Send 1 ETH to Alice')
  const [profile, setProfile] = useState<Profile>('standard')

  const result = useMemo(
    () => runRandomizerSearch(text, profile),
    [text, profile],
  )

  const isStandard = profile === 'standard'

  function tryAnother() {
    const current = PRESETS.indexOf(text)
    const next = PRESETS[(current + 1) % PRESETS.length] ?? PRESETS[0]
    if (next) setText(next)
  }

  return (
    <WidgetFrame
      title="Live randomizer R search and 30-bit index split"
      hint="Type any message to watch real Keccak-256 derive starting R0 from the signer’s secret key, grind R until the first 10 bits hit 0000000000 for the standard profile, and split the resulting 30-bit idx across all three layers. The automated demo uses a stand-in PK.root so the browser skips building 1,048,576 top leaves on load."
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-semibold text-label-value-12 uppercase">
            Message
          </span>
          <input
            type="text"
            value={text}
            maxLength={80}
            onChange={(e) => setText(e.target.value)}
            className="h-9 rounded-md border border-divider bg-surface-primary px-2.5 text-label-value-15 focus-visible:border-brand focus-visible:outline-none"
          />
        </label>
        <Pill onClick={tryAnother} className="h-9 shrink-0 px-3">
          Try another message
        </Pill>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <Pill
          selected={profile === 'standard'}
          onClick={() => setProfile('standard')}
        >
          Standard (b = {STANDARD_KEPT_HEIGHT})
        </Pill>
        <Pill
          selected={profile === 'automated'}
          onClick={() => setProfile('automated')}
        >
          Automated (b = {AUTOMATED_KEPT_HEIGHT})
        </Pill>
      </div>

      {result ? (
        <SearchResult result={result} isStandard={isStandard} />
      ) : (
        <Verdict ok={false}>
          No randomizer landed in the kept top leaves, so this message can’t be
          signed with this key.
        </Verdict>
      )}
    </WidgetFrame>
  )
}

/** Where the search started and ended, and how the winning idx splits
 *  across the three layers. */
function SearchResult({
  result,
  isStandard,
}: {
  result: GrindResult
  isStandard: boolean
}) {
  const bits = result.idx.toString(2).padStart(HEIGHT, '0').split('')
  const topLeaf = otsKeyOfIndex('top', result.idx).leaf
  return (
    <>
      <div className="flex flex-col gap-2.5 rounded-md bg-surface-primary p-3">
        <Field
          label="Starting R0"
          detail={
            isStandard
              ? result.trials === 1
                ? `top leaf ${formatNumberWithCommas(result.r0TopLeaf)} < 1,024`
                : `top leaf ${formatNumberWithCommas(result.r0TopLeaf)} ≥ 1,024`
              : `top leaf ${formatNumberWithCommas(result.r0TopLeaf)} of 1,048,576`
          }
        >
          <Hex bytes={result.r0} />
        </Field>
        <Field
          label={isStandard ? 'Winning R' : 'Used R (= R0)'}
          detail={
            isStandard
              ? `${formatNumberWithCommas(result.trials)} ${result.trials === 1 ? 'try' : 'tries'} (R0 + ${formatNumberWithCommas(result.trials - 1)})`
              : '1 try (0 retries)'
          }
        >
          <Hex bytes={result.winningR} />
        </Field>
      </div>

      <div className="overflow-x-auto">
        <p className="text-label-value-14">
          <span className="font-semibold">
            idx = {formatNumberWithCommas(result.idx)}
          </span>{' '}
          of <InlineMarkdown>{pow2(HEIGHT)}</InlineMarkdown>
          {isStandard
            ? ` (top leaf ${formatNumberWithCommas(topLeaf)} < 1,024, first 10 bits forced to 0000000000)`
            : ` (top leaf ${formatNumberWithCommas(topLeaf)} of 1,048,576)`}
          :
        </p>
        <div className="mt-2 grid grid-cols-[repeat(20,minmax(11px,1fr))_6px_repeat(5,minmax(11px,1fr))_6px_repeat(5,minmax(11px,1fr))] gap-x-px gap-y-1 sm:grid-cols-[repeat(20,16px)_8px_repeat(5,16px)_8px_repeat(5,16px)]">
          {LAYERS.map((l, g) => {
            const start = g === 0 ? 0 : TOP_HEIGHT + (g - 1) * LOWER_HEIGHT
            return bits.slice(start, start + l.height).map((bit, i) => {
              const forcedZero =
                isStandard && g === 0 && i < TOP_HEIGHT - STANDARD_KEPT_HEIGHT
              return (
                <span
                  key={`${l.layer}-${i}`}
                  style={{ gridColumn: column(start + i), gridRow: 1 }}
                  className={cn(
                    'flex h-6 items-center justify-center rounded-[2px] font-mono text-[11px] sm:text-xs',
                    forcedZero
                      ? 'border border-brand/50 bg-brand/15 font-semibold text-brand'
                      : l.tint,
                  )}
                >
                  {bit}
                </span>
              )
            })
          })}
          {LAYERS.map((l, g) => {
            const start = g === 0 ? 0 : TOP_HEIGHT + (g - 1) * LOWER_HEIGHT
            return (
              <span
                key={l.layer}
                style={{
                  gridColumn: `${column(start)} / ${column(start + l.height - 1) + 1}`,
                  gridRow: 2,
                }}
                className="font-semibold text-label-value-12 uppercase"
              >
                {l.name} leaf
              </span>
            )
          })}
          {TREE_BRACKETS.map((b, row) => (
            <span
              key={b.layer}
              style={{
                gridColumn: `1 / ${column(b.bits - 1) + 1}`,
                gridRow: 3 + row,
              }}
              className="mt-1 border-primary border-t-2 pt-0.5"
            >
              <Label
                label={`${b.name} tree`}
                detail={formatNumberWithCommas(
                  otsKeyOfIndex(b.layer, result.idx).tree,
                )}
              />
            </span>
          ))}
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {LAYERS.map((l, g) => {
          const key = otsKeyOfIndex(l.layer, result.idx)
          const below = LAYERS[g + 1]
          const signs = below
            ? `the root of ${below.name.toLowerCase()} tree ${formatNumberWithCommas(otsKeyOfIndex(below.layer, result.idx).tree)}`
            : `the public key of FORS instance ${formatNumberWithCommas(result.idx)}`
          return (
            <li key={l.layer} className="flex flex-col gap-1">
              <p className="text-paragraph-14">
                <span className="font-semibold">{l.name} layer:</span> tree{' '}
                {formatNumberWithCommas(key.tree)}{' '}
                {l.trees === 1
                  ? '(the only one)'
                  : `of ${formatNumberWithCommas(l.trees)}`}
                , leaf {formatNumberWithCommas(key.leaf)} of{' '}
                {formatNumberWithCommas(2 ** l.height)}. Its key signs {signs}.
              </p>
              <span className="relative h-1.5 rounded-full bg-surface-tertiary">
                <span
                  className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 h-3.5 w-1 rounded-sm bg-brand"
                  style={{
                    left: `${((key.leaf + 0.5) / 2 ** l.height) * 100}%`,
                  }}
                />
              </span>
            </li>
          )
        })}
      </ul>
    </>
  )
}
