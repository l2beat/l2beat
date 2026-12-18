import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useState } from 'react'
import { cn } from '~/utils/cn'
import { chanceText, FORS_TOY } from '../../examples'
import { Pill, Verdict, WidgetFrame } from './ui'

const { trees: TREES, leaves: LEAVES } = FORS_TOY
const BATCH = 1000

const randomDigest = () =>
  Array.from({ length: TREES }, () => Math.floor(Math.random() * LEAVES))

const emptyRevealed = () =>
  Array.from({ length: TREES }, () =>
    Array.from({ length: LEAVES }, () => false),
  )

interface Attempt {
  digest: number[]
  /** Forgeries among a batch of tries, when the reader ran one. */
  batch?: number
}

/** Signing from one FORS instance until a random digest lands only on revealed leaves. */
export function ForsCover() {
  const [revealed, setRevealed] = useState(emptyRevealed)
  const [signatures, setSignatures] = useState(0)
  const [attempt, setAttempt] = useState<Attempt>()

  const counts = revealed.map((tree) => tree.filter(Boolean).length)
  const chance = counts.reduce((p, c) => p * (c / LEAVES), 1)
  const covers = (digest: number[]) =>
    digest.every((leaf, tree) => revealed[tree]?.[leaf])

  const sign = () => {
    const digest = randomDigest()
    setRevealed(
      revealed.map((tree, k) => tree.map((r, j) => r || digest[k] === j)),
    )
    setSignatures(signatures + 1)
    setAttempt(undefined)
  }
  const tryOnce = () => setAttempt({ digest: randomDigest() })
  const tryMany = () => {
    let forged = 0
    let digest = randomDigest()
    for (let i = 0; i < BATCH; i++) {
      if (i > 0) {
        digest = randomDigest()
      }
      if (covers(digest)) {
        forged++
      }
    }
    // Show the last counted try, so the grid agrees with the tally.
    setAttempt({ digest, batch: forged })
  }
  const reset = () => {
    setRevealed(emptyRevealed())
    setSignatures(0)
    setAttempt(undefined)
  }

  return (
    <WidgetFrame
      title="Sign from one FORS instance, then try to forge"
      hint={`A miniature instance of ${TREES} trees with ${LEAVES} leaves each. Every signature exposes one leaf’s secret in each tree. A forgery succeeds when a random digest lands exclusively on already-revealed leaves.`}
    >
      <div className="flex flex-wrap gap-1.5">
        <Pill variant="primary" onClick={sign}>
          Sign a message
        </Pill>
        <Pill disabled={signatures === 0} onClick={tryOnce}>
          Try a forgery
        </Pill>
        <Pill disabled={signatures === 0} onClick={tryMany}>
          Try {formatNumberWithCommas(BATCH)} forgeries
        </Pill>
        <Pill disabled={signatures === 0} onClick={reset}>
          Start over
        </Pill>
      </div>
      <div className="overflow-x-auto">
        <table className="mx-auto border-separate border-spacing-1">
          <thead>
            <tr className="font-semibold text-label-value-12 uppercase">
              <th className="pr-2 text-left font-semibold">Tree</th>
              {Array.from({ length: LEAVES }, (_, j) => (
                <th key={j} className="font-semibold">
                  {j}
                </th>
              ))}
              <th className="pl-2 text-right font-semibold">Revealed</th>
            </tr>
          </thead>
          <tbody>
            {revealed.map((tree, k) => (
              <tr key={k}>
                <td className="pr-2 text-label-value-14 tabular-nums">{k}</td>
                {tree.map((isRevealed, j) => {
                  const picked = attempt?.digest[k] === j
                  return (
                    <td key={j}>
                      <span
                        title={`Tree ${k}, leaf ${j}${isRevealed ? ': revealed' : ''}`}
                        className={cn(
                          'flex size-8 items-center justify-center rounded md:size-9',
                          isRevealed ? 'bg-brand' : 'bg-surface-primary',
                        )}
                      >
                        {picked && (
                          <span
                            aria-label="Picked by the forger’s digest"
                            className={cn(
                              'size-3 rounded-full',
                              isRevealed ? 'bg-white' : 'bg-primary',
                            )}
                          />
                        )}
                      </span>
                    </td>
                  )
                })}
                <td className="pl-2 text-right text-label-value-14 tabular-nums">
                  {counts[k]} of {LEAVES}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-label-value-13">
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-3 rounded-sm bg-brand" />
          Secret revealed by a signature
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-primary" />
          Leaf the forger’s digest picked
        </li>
      </ul>
      <p className="text-paragraph-14 md:text-paragraph-15">
        {signatures === 0
          ? 'No signatures yet: a forger has no secrets to use.'
          : `After ${signatures} signature${signatures === 1 ? '' : 's'}, a random digest lands only on revealed leaves with chance ${counts.map((c) => `${c}/${LEAVES}`).join(' × ')} = ${chanceText(chance)}.`}
      </p>
      {attempt && (
        <Verdict
          ok={
            attempt.batch === undefined
              ? !covers(attempt.digest)
              : attempt.batch === 0
          }
        >
          {attempt.batch === undefined ? (
            covers(attempt.digest) ? (
              <>
                <span className="font-semibold">Forged.</span> Every leaf the
                digest picked was revealed, so the forger has all {TREES}{' '}
                secrets and their paths.
              </>
            ) : (
              <>
                <span className="font-semibold">Failed.</span> At least one leaf
                the digest picked was never revealed.
              </>
            )
          ) : (
            <>
              <span className="font-semibold">
                {formatNumberWithCommas(attempt.batch)} of{' '}
                {formatNumberWithCommas(BATCH)} tries forged.
              </span>{' '}
              The chance per try predicts{' '}
              {formatNumberWithCommas(Math.round(chance * BATCH))}. A forger can
              make as many digests as it can hash, so tries are cheap.
            </>
          )}
        </Verdict>
      )}
    </WidgetFrame>
  )
}
