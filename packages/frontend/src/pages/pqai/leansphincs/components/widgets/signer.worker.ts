/**
 * Makes a standard-profile key and signs off the main thread. Keeps the
 * prepared `SecretKey` (the 41,140-byte kept top subtree + 10 surrogates) in
 * memory so signing additional messages with the same seed skips keygen.
 */

import { bytesEqual } from '../../crypto/bytes'
import { keyGen, type SecretKey } from '../../crypto/keyGen'
import { signWithSecretKey } from '../../crypto/sign'

export interface SignRequest {
  seed: Uint8Array
  message: Uint8Array
}

/** What one signing run reports back. */
export interface SignResult {
  publicKey: Uint8Array
  signature: Uint8Array
  counters: [number, number, number]
  trials: [number, number, number]
  randomizerTrials: number
  keyGenMs: number
  reusedKey: boolean
  signMs: number
}

export type SignerMessage =
  | { type: 'progress'; phase: 'keyGen' | 'sign'; fraction: number }
  | ({ type: 'done' } & SignResult)
  | { type: 'error'; message: string }

const post = (message: SignerMessage) => self.postMessage(message)

let cached: {
  seed: Uint8Array
  publicKey: Uint8Array
  secretKey: SecretKey
} | null = null

self.onmessage = (event: MessageEvent<SignRequest>) => {
  const { seed, message } = event.data
  try {
    let keyGenMs = 0
    let reusedKey = false
    if (cached && bytesEqual(cached.seed, seed)) {
      reusedKey = true
      post({ type: 'progress', phase: 'keyGen', fraction: 1 })
    } else {
      const keyGenStart = performance.now()
      const key = keyGen(seed, (fraction) =>
        post({ type: 'progress', phase: 'keyGen', fraction }),
      )
      keyGenMs = performance.now() - keyGenStart
      cached = {
        seed: seed.slice(),
        publicKey: key.publicKey,
        secretKey: key.secretKey,
      }
    }
    const signStart = performance.now()
    const result = signWithSecretKey(cached.secretKey, message, (fraction) =>
      post({ type: 'progress', phase: 'sign', fraction }),
    )
    post({
      type: 'done',
      publicKey: cached.publicKey,
      signature: result.signature,
      counters: result.counters,
      trials: result.trials,
      randomizerTrials: result.randomizerTrials,
      keyGenMs,
      reusedKey,
      signMs: performance.now() - signStart,
    })
  } catch (error) {
    post({ type: 'error', message: String(error) })
  }
}
