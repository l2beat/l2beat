/**
 * Byte helpers the Lean gets from `EthLib.Base`: concatenation, comparison,
 * hex, and bounds-checked reads.
 */

/** The bytes of several byte strings, in order (Lean's `++` on `ByteArray`). */
export function concatBytes(...parts: Uint8Array[]): Uint8Array {
  let length = 0
  for (const part of parts) length += part.length
  const out = new Uint8Array(length)
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

export function bytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false
  }
  return true
}

/** Element `i` of an array, which must exist. */
export function at<T>(xs: ArrayLike<T>, i: number): T {
  const x = xs[i]
  if (x === undefined) throw new RangeError('Index out of range')
  return x
}

export function toHex(bytes: Uint8Array): string {
  let hex = '0x'
  for (const byte of bytes) hex += byte.toString(16).padStart(2, '0')
  return hex
}

/** Bytes from hex, with or without `0x`. */
export function fromHex(hex: string): Uint8Array {
  const digits = hex.startsWith('0x') ? hex.slice(2) : hex
  if (digits.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(digits)) {
    throw new Error('Invalid hex string')
  }
  const out = new Uint8Array(digits.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(digits.slice(2 * i, 2 * i + 2), 16)
  }
  return out
}
