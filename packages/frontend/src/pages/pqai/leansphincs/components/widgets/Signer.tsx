import { useEffect, useRef, useState } from 'react'
import { formatCount } from '../../../format'
import { bytesEqual } from '../../crypto/bytes'
import { SEED_LEN } from '../../crypto/constants'
import {
  KEYGEN_PERMUTATIONS,
  SIGN_FIXED_PERMUTATIONS,
  TRIAL_PERMUTATIONS,
} from '../../crypto/cost'
import { keccak256 } from '../../crypto/keccak'
import { verify } from '../../crypto/verify'
import { useInspected } from '../Inspected'
import type { SignerMessage, SignRequest } from './signer.worker'
import { Field, Hex, Pill, Verdict, WidgetFrame } from './ui'

interface Signed {
  text: string
  seed: Uint8Array
  message: Uint8Array
  publicKey: Uint8Array
  signature: Uint8Array
  trials: [number, number, number]
  keyGenMs: number
  signMs: number
  valid: boolean
  /** The previous signature had the same seed and text, and the same bytes. */
  repeated: boolean
}

type Progress = { keyGen: number; sign: number }

const LAYERS = ['Bottom', 'Middle', 'Top'] as const

const messageOf = (text: string) => keccak256(new TextEncoder().encode(text))

function randomSeed() {
  const seed = new Uint8Array(SEED_LEN)
  crypto.getRandomValues(seed)
  return seed
}

/** A key and a signature made in the reader's browser, by a worker running this page's implementation. */
export function Signer() {
  const { inspect } = useInspected()
  const [text, setText] = useState('Send 1 ETH to Alice')
  const [seed, setSeed] = useState<Uint8Array>()
  const [progress, setProgress] = useState<Progress>()
  const [signed, setSigned] = useState<Signed>()
  const [error, setError] = useState<string>()
  const worker = useRef<Worker | undefined>(undefined)

  useEffect(() => () => worker.current?.terminate(), [])

  function run() {
    const key = seed ?? randomSeed()
    setSeed(key)
    const message = messageOf(text)
    const signedText = text
    worker.current?.terminate()
    const next = new Worker(new URL('./signer.worker.ts', import.meta.url), {
      type: 'module',
    })
    worker.current = next
    setProgress({ keyGen: 0, sign: 0 })
    setError(undefined)
    // The worker failed to load or threw outside its own error handling, so
    // it will never post a result.
    next.onerror = (event) => {
      event.preventDefault()
      next.terminate()
      if (worker.current !== next) return
      worker.current = undefined
      setProgress(undefined)
      setError('The signer could not run in this browser.')
    }
    next.onmessage = (event: MessageEvent<SignerMessage>) => {
      const data = event.data
      if (data.type === 'progress') {
        setProgress((p) => p && { ...p, [data.phase]: data.fraction })
        return
      }
      next.terminate()
      worker.current = undefined
      setProgress(undefined)
      if (data.type === 'error') {
        setError(data.message)
        return
      }
      setSigned((previous) => ({
        text: signedText,
        seed: key,
        message,
        publicKey: data.publicKey,
        signature: data.signature,
        trials: data.trials,
        keyGenMs: data.keyGenMs,
        signMs: data.signMs,
        valid: verify(data.publicKey, message, data.signature),
        repeated:
          !!previous &&
          previous.text === signedText &&
          bytesEqual(previous.seed, key) &&
          bytesEqual(previous.signature, data.signature),
      }))
    }
    const request: SignRequest = { seed: key, message }
    next.postMessage(request)
  }

  function newKey() {
    worker.current?.terminate()
    worker.current = undefined
    setProgress(undefined)
    setSeed(undefined)
    setSigned(undefined)
  }

  function show(result: Signed) {
    inspect({
      label: 'your message',
      publicKey: result.publicKey,
      message: result.message,
      signature: result.signature,
      text: result.text,
    })
    document
      .getElementById('signature-map')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const signPermutations =
    signed &&
    SIGN_FIXED_PERMUTATIONS +
      TRIAL_PERMUTATIONS * signed.trials.reduce((s, t) => s + t, 0)

  return (
    <WidgetFrame
      title="Make a key and sign"
      hint="Runs in your browser on this page’s implementation of the spec. Nothing is sent anywhere."
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <label className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-semibold text-label-value-12 uppercase">
            Your message
          </span>
          <input
            type="text"
            value={text}
            maxLength={120}
            onChange={(e) => setText(e.target.value)}
            className="h-9 rounded-md border border-divider bg-surface-primary px-2.5 text-label-value-15 focus-visible:border-brand focus-visible:outline-none"
          />
        </label>
        <div className="flex gap-1.5">
          <Pill
            selected
            disabled={!!progress}
            onClick={run}
            className="h-9 px-3"
          >
            {seed ? 'Sign' : 'Make a key and sign'}
          </Pill>
          {seed && (
            <Pill onClick={newKey} className="h-9 px-3">
              New key
            </Pill>
          )}
        </div>
      </div>
      {seed && (
        <Field
          label="Secret seed"
          detail="made in your browser, and the whole secret key"
        >
          <Hex bytes={seed} />
        </Field>
      )}
      {progress && (
        <div className="flex flex-col gap-2">
          <Bar
            label={`Public key: building the top tree, ${formatCount(KEYGEN_PERMUTATIONS)} permutations`}
            fraction={progress.keyGen}
          />
          <Bar
            label="Signing: the top tree again, a FORS instance, two lower trees and three counter searches"
            fraction={progress.sign}
          />
        </div>
      )}
      {error && <Verdict ok={false}>Signing failed: {error}</Verdict>}
      {signed && !progress && (
        <div className="flex flex-col gap-3">
          <div className="grid gap-2 md:grid-cols-2">
            <Field
              label="Message"
              detail={`the Keccak-256 of “${signed.text}”, 32 bytes`}
            >
              <Hex bytes={signed.message} />
            </Field>
            <Field label="Public key" detail="32 bytes">
              <Hex bytes={signed.publicKey} />
            </Field>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-divider border-b font-medium text-[13px] uppercase">
                  <th className="py-1.5 pr-4 font-medium">Layer</th>
                  <th className="py-1.5 text-right font-medium">
                    Counters tried
                  </th>
                </tr>
              </thead>
              <tbody>
                {LAYERS.map((layer, i) => (
                  <tr
                    key={layer}
                    className="border-divider border-b text-label-value-14 last:border-b-0"
                  >
                    <td className="py-1.5 pr-4">{layer}</td>
                    <td className="py-1.5 text-right tabular-nums">
                      {formatCount(signed.trials[i] ?? 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-paragraph-14 md:text-paragraph-15">
            The key took {formatSeconds(signed.keyGenMs)} and the signature{' '}
            {formatSeconds(signed.signMs)}: {formatCount(signPermutations ?? 0)}{' '}
            permutations, of which{' '}
            {formatCount(signed.trials.reduce((s, t) => s + t, 0))} were counter
            tries.
          </p>
          <Verdict ok={signed.valid}>
            {signed.valid ? (
              <>
                <span className="font-semibold">Valid.</span> Verified in your
                browser.
                {signed.repeated &&
                  ' The same 7,740 bytes as the last signature: signing the same message with the same key is deterministic.'}
              </>
            ) : (
              <span className="font-semibold">
                Invalid. This is a bug in this page.
              </span>
            )}
          </Verdict>
          <div>
            <Pill onClick={() => show(signed)}>
              Inspect it in the map and the verifier above
            </Pill>
          </div>
        </div>
      )}
    </WidgetFrame>
  )
}

function formatSeconds(ms: number) {
  return `${(ms / 1000).toFixed(2)} s`
}

function Bar({ label, fraction }: { label: string; fraction: number }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-label-value-13">{label}</span>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(fraction * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 overflow-hidden rounded-full bg-surface-primary"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width]"
          style={{ width: `${fraction * 100}%` }}
        />
      </div>
    </div>
  )
}
