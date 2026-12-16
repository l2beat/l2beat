import { useEffect, useRef, useState } from 'react'
import { bytesEqual } from '../../crypto/bytes'
import { verify } from '../../crypto/verify'
import type { SignerMessage, SignRequest, SignResult } from './signer.worker'

export interface Signed extends SignResult {
  text: string
  seed: Uint8Array
  message: Uint8Array
  valid: boolean
  /** The previous signature had the same seed and text, and the same bytes. */
  repeated: boolean
}

export type SignerState =
  | { status: 'idle' }
  | { status: 'running'; keyGen: number; sign: number }
  | { status: 'done'; signed: Signed }
  | { status: 'error'; message: string }

/** Signs in a worker, which keeps the last key so the next signature with it skips key generation. */
export function useSigner() {
  const [state, setState] = useState<SignerState>({ status: 'idle' })
  const worker = useRef<Worker | undefined>(undefined)
  // The last successful signature, to tell when signing repeats it.
  const last = useRef<Signed | undefined>(undefined)

  useEffect(() => () => worker.current?.terminate(), [])

  function getWorker() {
    worker.current ??= new Worker(
      new URL('./signer.worker.ts', import.meta.url),
      { type: 'module' },
    )
    return worker.current
  }

  function sign(seed: Uint8Array, text: string, message: Uint8Array) {
    const active = getWorker()
    setState({ status: 'running', keyGen: 0, sign: 0 })
    active.onerror = (event) => {
      event.preventDefault()
      active.terminate()
      if (worker.current !== active) return
      worker.current = undefined
      setState({
        status: 'error',
        message: 'The signer could not run in this browser.',
      })
    }
    active.onmessage = ({ data }: MessageEvent<SignerMessage>) => {
      if (data.type === 'progress') {
        setState((s) =>
          s.status === 'running' ? { ...s, [data.phase]: data.fraction } : s,
        )
        return
      }
      if (data.type === 'error') {
        setState({ status: 'error', message: data.message })
        return
      }
      const { type: _, ...result } = data
      const previous = last.current
      const signed: Signed = {
        ...result,
        text,
        seed,
        message,
        valid: verify(result.publicKey, message, result.signature),
        repeated:
          !!previous &&
          previous.text === text &&
          bytesEqual(previous.seed, seed) &&
          bytesEqual(previous.signature, result.signature),
      }
      last.current = signed
      setState({ status: 'done', signed })
    }
    const request: SignRequest = { seed, message }
    active.postMessage(request)
  }

  /** Drops the worker and its key, and forgets the last signature. */
  function reset() {
    worker.current?.terminate()
    worker.current = undefined
    last.current = undefined
    setState({ status: 'idle' })
  }

  return { state, sign, reset }
}
