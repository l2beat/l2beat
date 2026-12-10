/**
 * Makes a key and signs off the main thread: key generation and signing take
 * about a second of hashing together, which would freeze the page.
 */

import { keyGen } from '../../crypto/keyGen'
import { sign } from '../../crypto/sign'

export interface SignRequest {
  seed: Uint8Array
  message: Uint8Array
}

export type SignerMessage =
  | { type: 'progress'; phase: 'keyGen' | 'sign'; fraction: number }
  | {
      type: 'done'
      publicKey: Uint8Array
      signature: Uint8Array
      counters: [number, number, number]
      trials: [number, number, number]
      keyGenMs: number
      signMs: number
    }
  | { type: 'error'; message: string }

const post = (message: SignerMessage) => self.postMessage(message)

self.onmessage = (event: MessageEvent<SignRequest>) => {
  const { seed, message } = event.data
  try {
    const keyGenStart = performance.now()
    const key = keyGen(seed, (fraction) =>
      post({ type: 'progress', phase: 'keyGen', fraction }),
    )
    const signStart = performance.now()
    const result = sign(seed, message, (fraction) =>
      post({ type: 'progress', phase: 'sign', fraction }),
    )
    post({
      type: 'done',
      publicKey: key.publicKey,
      signature: result.signature,
      counters: result.counters,
      trials: result.trials,
      keyGenMs: signStart - keyGenStart,
      signMs: performance.now() - signStart,
    })
  } catch (error) {
    post({ type: 'error', message: String(error) })
  }
}
