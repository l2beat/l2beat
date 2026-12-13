/**
 * Keccak-f[1600] and the two sponges over it (rate 136 bytes):
 * - Keccak-256 (Ethereum's hash, domain suffix 0x01, 32-byte output)
 * - SHAKE256 (FIPS 202 extendable-output function, domain suffix 0x1f)
 *
 * Each 64-bit lane is a pair of 32-bit words, low word (`L`) and high word
 * (`H`), so the permutation runs on plain JavaScript numbers. The state lives
 * in 50 local variables named after FIPS 202's lanes: `a{x}{y}L` and
 * `a{x}{y}H` hold `A[x, y]`.
 */

/** The bytes absorbed or squeezed per permutation: 1600 - 512 bits = 136 bytes. */
export const RATE = 136

/** The permutations Keccak-256 makes on `length` bytes: `floor(length / 136) + 1`. */
export function keccakPermutations(length: number): number {
  return Math.floor(length / RATE) + 1
}

/**
 * The permutations SHAKE256 makes to absorb `inputLength` bytes and squeeze
 * `outputLength` bytes: one per absorbed block, plus one per extra 136-byte
 * output block past the first.
 */
export function shake256Permutations(
  inputLength: number,
  outputLength: number,
): number {
  const absorb = Math.floor(inputLength / RATE) + 1
  const extraSqueeze =
    outputLength > RATE ? Math.ceil(outputLength / RATE) - 1 : 0
  return absorb + extraSqueeze
}

/** `rc(t)` of FIPS 202 Algorithm 5: one output bit of an 8-bit LFSR. */
function rc(t: number): number {
  let r = 1
  for (let i = 0; i < t % 255; i++) {
    // Shift in a zero, then fold bit 8 into bits 0, 4, 5 and 6.
    r <<= 1
    if (r & 0x100) r ^= 0x171
  }
  return r & 1
}

/** The round constants of ι (FIPS 202 Algorithm 6), as [low word, high word]. */
const ROUND_CONSTANTS: readonly (readonly [number, number])[] = Array.from(
  { length: 24 },
  (_, round) => {
    let lo = 0
    let hi = 0
    for (let j = 0; j <= 6; j++) {
      if (rc(j + 7 * round) === 0) continue
      const bit = 2 ** j - 1
      if (bit < 32) lo |= 1 << bit
      else hi |= 1 << (bit - 32)
    }
    return [lo, hi] as const
  },
)

const PAD = new Uint8Array(RATE)
const PAD_VIEW = new DataView(PAD.buffer)
const SQUEEZE = new Uint8Array(RATE)
const SQUEEZE_VIEW = new DataView(SQUEEZE.buffer)

/** Sponge over Keccak-f[1600] with capacity 512 (rate 136). */
function sponge(
  input: Uint8Array,
  suffix: number,
  outputLength: number,
): Uint8Array {
  // biome-ignore format: one row of lanes per line
  // biome-ignore lint/style/useSingleVarDeclarator: the state reads as a 5 x 5 grid of lanes
  let a00L = 0, a00H = 0, a10L = 0, a10H = 0, a20L = 0, a20H = 0, a30L = 0, a30H = 0, a40L = 0, a40H = 0,
    a01L = 0, a01H = 0, a11L = 0, a11H = 0, a21L = 0, a21H = 0, a31L = 0, a31H = 0, a41L = 0, a41H = 0,
    a02L = 0, a02H = 0, a12L = 0, a12H = 0, a22L = 0, a22H = 0, a32L = 0, a32H = 0, a42L = 0, a42H = 0,
    a03L = 0, a03H = 0, a13L = 0, a13H = 0, a23L = 0, a23H = 0, a33L = 0, a33H = 0, a43L = 0, a43H = 0,
    a04L = 0, a04H = 0, a14L = 0, a14H = 0, a24L = 0, a24H = 0, a34L = 0, a34H = 0, a44L = 0, a44H = 0

  const permute = () => {
    // Keccak-f[1600]: 24 rounds of θ, ρ, π, χ and ι (FIPS 202 §3.2).
    for (const [rcL, rcH] of ROUND_CONSTANTS) {
      // θ
      const c0L = a00L ^ a01L ^ a02L ^ a03L ^ a04L
      const c0H = a00H ^ a01H ^ a02H ^ a03H ^ a04H
      const c1L = a10L ^ a11L ^ a12L ^ a13L ^ a14L
      const c1H = a10H ^ a11H ^ a12H ^ a13H ^ a14H
      const c2L = a20L ^ a21L ^ a22L ^ a23L ^ a24L
      const c2H = a20H ^ a21H ^ a22H ^ a23H ^ a24H
      const c3L = a30L ^ a31L ^ a32L ^ a33L ^ a34L
      const c3H = a30H ^ a31H ^ a32H ^ a33H ^ a34H
      const c4L = a40L ^ a41L ^ a42L ^ a43L ^ a44L
      const c4H = a40H ^ a41H ^ a42H ^ a43H ^ a44H
      const d0L = c4L ^ ((c1L << 1) | (c1H >>> 31))
      const d0H = c4H ^ ((c1H << 1) | (c1L >>> 31))
      const d1L = c0L ^ ((c2L << 1) | (c2H >>> 31))
      const d1H = c0H ^ ((c2H << 1) | (c2L >>> 31))
      const d2L = c1L ^ ((c3L << 1) | (c3H >>> 31))
      const d2H = c1H ^ ((c3H << 1) | (c3L >>> 31))
      const d3L = c2L ^ ((c4L << 1) | (c4H >>> 31))
      const d3H = c2H ^ ((c4H << 1) | (c4L >>> 31))
      const d4L = c3L ^ ((c0L << 1) | (c0H >>> 31))
      const d4H = c3H ^ ((c0H << 1) | (c0L >>> 31))
      a00L ^= d0L
      a00H ^= d0H
      a10L ^= d1L
      a10H ^= d1H
      a20L ^= d2L
      a20H ^= d2H
      a30L ^= d3L
      a30H ^= d3H
      a40L ^= d4L
      a40H ^= d4H
      a01L ^= d0L
      a01H ^= d0H
      a11L ^= d1L
      a11H ^= d1H
      a21L ^= d2L
      a21H ^= d2H
      a31L ^= d3L
      a31H ^= d3H
      a41L ^= d4L
      a41H ^= d4H
      a02L ^= d0L
      a02H ^= d0H
      a12L ^= d1L
      a12H ^= d1H
      a22L ^= d2L
      a22H ^= d2H
      a32L ^= d3L
      a32H ^= d3H
      a42L ^= d4L
      a42H ^= d4H
      a03L ^= d0L
      a03H ^= d0H
      a13L ^= d1L
      a13H ^= d1H
      a23L ^= d2L
      a23H ^= d2H
      a33L ^= d3L
      a33H ^= d3H
      a43L ^= d4L
      a43H ^= d4H
      a04L ^= d0L
      a04H ^= d0H
      a14L ^= d1L
      a14H ^= d1H
      a24L ^= d2L
      a24H ^= d2H
      a34L ^= d3L
      a34H ^= d3H
      a44L ^= d4L
      a44H ^= d4H
      // ρ and π
      const b00L = a00L
      const b00H = a00H
      const b02L = (a10L << 1) | (a10H >>> 31)
      const b02H = (a10H << 1) | (a10L >>> 31)
      const b04L = (a20H << 30) | (a20L >>> 2)
      const b04H = (a20L << 30) | (a20H >>> 2)
      const b01L = (a30L << 28) | (a30H >>> 4)
      const b01H = (a30H << 28) | (a30L >>> 4)
      const b03L = (a40L << 27) | (a40H >>> 5)
      const b03H = (a40H << 27) | (a40L >>> 5)
      const b13L = (a01H << 4) | (a01L >>> 28)
      const b13H = (a01L << 4) | (a01H >>> 28)
      const b10L = (a11H << 12) | (a11L >>> 20)
      const b10H = (a11L << 12) | (a11H >>> 20)
      const b12L = (a21L << 6) | (a21H >>> 26)
      const b12H = (a21H << 6) | (a21L >>> 26)
      const b14L = (a31H << 23) | (a31L >>> 9)
      const b14H = (a31L << 23) | (a31H >>> 9)
      const b11L = (a41L << 20) | (a41H >>> 12)
      const b11H = (a41H << 20) | (a41L >>> 12)
      const b21L = (a02L << 3) | (a02H >>> 29)
      const b21H = (a02H << 3) | (a02L >>> 29)
      const b23L = (a12L << 10) | (a12H >>> 22)
      const b23H = (a12H << 10) | (a12L >>> 22)
      const b20L = (a22H << 11) | (a22L >>> 21)
      const b20H = (a22L << 11) | (a22H >>> 21)
      const b22L = (a32L << 25) | (a32H >>> 7)
      const b22H = (a32H << 25) | (a32L >>> 7)
      const b24L = (a42H << 7) | (a42L >>> 25)
      const b24H = (a42L << 7) | (a42H >>> 25)
      const b34L = (a03H << 9) | (a03L >>> 23)
      const b34H = (a03L << 9) | (a03H >>> 23)
      const b31L = (a13H << 13) | (a13L >>> 19)
      const b31H = (a13L << 13) | (a13H >>> 19)
      const b33L = (a23L << 15) | (a23H >>> 17)
      const b33H = (a23H << 15) | (a23L >>> 17)
      const b30L = (a33L << 21) | (a33H >>> 11)
      const b30H = (a33H << 21) | (a33L >>> 11)
      const b32L = (a43L << 8) | (a43H >>> 24)
      const b32H = (a43H << 8) | (a43L >>> 24)
      const b42L = (a04L << 18) | (a04H >>> 14)
      const b42H = (a04H << 18) | (a04L >>> 14)
      const b44L = (a14L << 2) | (a14H >>> 30)
      const b44H = (a14H << 2) | (a14L >>> 30)
      const b41L = (a24H << 29) | (a24L >>> 3)
      const b41H = (a24L << 29) | (a24H >>> 3)
      const b43L = (a34H << 24) | (a34L >>> 8)
      const b43H = (a34L << 24) | (a34H >>> 8)
      const b40L = (a44L << 14) | (a44H >>> 18)
      const b40H = (a44H << 14) | (a44L >>> 18)
      // χ
      a00L = b00L ^ (~b10L & b20L)
      a00H = b00H ^ (~b10H & b20H)
      a10L = b10L ^ (~b20L & b30L)
      a10H = b10H ^ (~b20H & b30H)
      a20L = b20L ^ (~b30L & b40L)
      a20H = b20H ^ (~b30H & b40H)
      a30L = b30L ^ (~b40L & b00L)
      a30H = b30H ^ (~b40H & b00H)
      a40L = b40L ^ (~b00L & b10L)
      a40H = b40H ^ (~b00H & b10H)
      a01L = b01L ^ (~b11L & b21L)
      a01H = b01H ^ (~b11H & b21H)
      a11L = b11L ^ (~b21L & b31L)
      a11H = b11H ^ (~b21H & b31H)
      a21L = b21L ^ (~b31L & b41L)
      a21H = b21H ^ (~b31H & b41H)
      a31L = b31L ^ (~b41L & b01L)
      a31H = b31H ^ (~b41H & b01H)
      a41L = b41L ^ (~b01L & b11L)
      a41H = b41H ^ (~b01H & b11H)
      a02L = b02L ^ (~b12L & b22L)
      a02H = b02H ^ (~b12H & b22H)
      a12L = b12L ^ (~b22L & b32L)
      a12H = b12H ^ (~b22H & b32H)
      a22L = b22L ^ (~b32L & b42L)
      a22H = b22H ^ (~b32H & b42H)
      a32L = b32L ^ (~b42L & b02L)
      a32H = b32H ^ (~b42H & b02H)
      a42L = b42L ^ (~b02L & b12L)
      a42H = b42H ^ (~b02H & b12H)
      a03L = b03L ^ (~b13L & b23L)
      a03H = b03H ^ (~b13H & b23H)
      a13L = b13L ^ (~b23L & b33L)
      a13H = b13H ^ (~b23H & b33H)
      a23L = b23L ^ (~b33L & b43L)
      a23H = b23H ^ (~b33H & b43H)
      a33L = b33L ^ (~b43L & b03L)
      a33H = b33H ^ (~b43H & b03H)
      a43L = b43L ^ (~b03L & b13L)
      a43H = b43H ^ (~b03H & b13H)
      a04L = b04L ^ (~b14L & b24L)
      a04H = b04H ^ (~b14H & b24H)
      a14L = b14L ^ (~b24L & b34L)
      a14H = b14H ^ (~b24H & b34H)
      a24L = b24L ^ (~b34L & b44L)
      a24H = b24H ^ (~b34H & b44H)
      a34L = b34L ^ (~b44L & b04L)
      a34H = b34H ^ (~b44H & b04H)
      a44L = b44L ^ (~b04L & b14L)
      a44H = b44H ^ (~b04H & b14H)
      // ι
      a00L ^= rcL
      a00H ^= rcH
    }
  }

  const inputView = new DataView(
    input.buffer,
    input.byteOffset,
    input.byteLength,
  )
  const fullBlocks = Math.floor(input.length / RATE)
  for (let block = 0; block <= fullBlocks; block++) {
    let view = inputView
    let offset = block * RATE
    if (block === fullBlocks) {
      // pad10*1 with domain byte `suffix`: `suffix` after the input, 0x80 at
      // the end of the block, `suffix | 0x80` when both fall on the last byte.
      const rest = input.length - offset
      PAD.fill(0)
      PAD.set(input.subarray(offset))
      if (rest === RATE - 1) {
        PAD[rest] = suffix | 0x80
      } else {
        PAD[rest] = suffix
        PAD[RATE - 1] = 0x80
      }
      view = PAD_VIEW
      offset = 0
    }

    // Absorb: lane i = x + 5y takes bytes 8i to 8i + 7, little-endian.
    a00L ^= view.getUint32(offset + 0, true)
    a00H ^= view.getUint32(offset + 4, true)
    a10L ^= view.getUint32(offset + 8, true)
    a10H ^= view.getUint32(offset + 12, true)
    a20L ^= view.getUint32(offset + 16, true)
    a20H ^= view.getUint32(offset + 20, true)
    a30L ^= view.getUint32(offset + 24, true)
    a30H ^= view.getUint32(offset + 28, true)
    a40L ^= view.getUint32(offset + 32, true)
    a40H ^= view.getUint32(offset + 36, true)
    a01L ^= view.getUint32(offset + 40, true)
    a01H ^= view.getUint32(offset + 44, true)
    a11L ^= view.getUint32(offset + 48, true)
    a11H ^= view.getUint32(offset + 52, true)
    a21L ^= view.getUint32(offset + 56, true)
    a21H ^= view.getUint32(offset + 60, true)
    a31L ^= view.getUint32(offset + 64, true)
    a31H ^= view.getUint32(offset + 68, true)
    a41L ^= view.getUint32(offset + 72, true)
    a41H ^= view.getUint32(offset + 76, true)
    a02L ^= view.getUint32(offset + 80, true)
    a02H ^= view.getUint32(offset + 84, true)
    a12L ^= view.getUint32(offset + 88, true)
    a12H ^= view.getUint32(offset + 92, true)
    a22L ^= view.getUint32(offset + 96, true)
    a22H ^= view.getUint32(offset + 100, true)
    a32L ^= view.getUint32(offset + 104, true)
    a32H ^= view.getUint32(offset + 108, true)
    a42L ^= view.getUint32(offset + 112, true)
    a42H ^= view.getUint32(offset + 116, true)
    a03L ^= view.getUint32(offset + 120, true)
    a03H ^= view.getUint32(offset + 124, true)
    a13L ^= view.getUint32(offset + 128, true)
    a13H ^= view.getUint32(offset + 132, true)

    permute()
  }

  // Fast path for 32-byte Keccak-256 outputs.
  if (outputLength === 32) {
    const output = new Uint8Array(32)
    const outputView = new DataView(output.buffer)
    outputView.setUint32(0, a00L, true)
    outputView.setUint32(4, a00H, true)
    outputView.setUint32(8, a10L, true)
    outputView.setUint32(12, a10H, true)
    outputView.setUint32(16, a20L, true)
    outputView.setUint32(20, a20H, true)
    outputView.setUint32(24, a30L, true)
    outputView.setUint32(28, a30H, true)
    return output
  }

  const output = new Uint8Array(outputLength)
  let written = 0
  while (written < outputLength) {
    SQUEEZE_VIEW.setUint32(0, a00L, true)
    SQUEEZE_VIEW.setUint32(4, a00H, true)
    SQUEEZE_VIEW.setUint32(8, a10L, true)
    SQUEEZE_VIEW.setUint32(12, a10H, true)
    SQUEEZE_VIEW.setUint32(16, a20L, true)
    SQUEEZE_VIEW.setUint32(20, a20H, true)
    SQUEEZE_VIEW.setUint32(24, a30L, true)
    SQUEEZE_VIEW.setUint32(28, a30H, true)
    SQUEEZE_VIEW.setUint32(32, a40L, true)
    SQUEEZE_VIEW.setUint32(36, a40H, true)
    SQUEEZE_VIEW.setUint32(40, a01L, true)
    SQUEEZE_VIEW.setUint32(44, a01H, true)
    SQUEEZE_VIEW.setUint32(48, a11L, true)
    SQUEEZE_VIEW.setUint32(52, a11H, true)
    SQUEEZE_VIEW.setUint32(56, a21L, true)
    SQUEEZE_VIEW.setUint32(60, a21H, true)
    SQUEEZE_VIEW.setUint32(64, a31L, true)
    SQUEEZE_VIEW.setUint32(68, a31H, true)
    SQUEEZE_VIEW.setUint32(72, a41L, true)
    SQUEEZE_VIEW.setUint32(76, a41H, true)
    SQUEEZE_VIEW.setUint32(80, a02L, true)
    SQUEEZE_VIEW.setUint32(84, a02H, true)
    SQUEEZE_VIEW.setUint32(88, a12L, true)
    SQUEEZE_VIEW.setUint32(92, a12H, true)
    SQUEEZE_VIEW.setUint32(96, a22L, true)
    SQUEEZE_VIEW.setUint32(100, a22H, true)
    SQUEEZE_VIEW.setUint32(104, a32L, true)
    SQUEEZE_VIEW.setUint32(108, a32H, true)
    SQUEEZE_VIEW.setUint32(112, a42L, true)
    SQUEEZE_VIEW.setUint32(116, a42H, true)
    SQUEEZE_VIEW.setUint32(120, a03L, true)
    SQUEEZE_VIEW.setUint32(124, a03H, true)
    SQUEEZE_VIEW.setUint32(128, a13L, true)
    SQUEEZE_VIEW.setUint32(132, a13H, true)

    const take = Math.min(RATE, outputLength - written)
    output.set(SQUEEZE.subarray(0, take), written)
    written += take
    if (written < outputLength) permute()
  }
  return output
}

/** Keccak-256 of `input`: 32 bytes. */
export function keccak256(input: Uint8Array): Uint8Array {
  return sponge(input, 0x01, 32)
}

/** SHAKE256 of `input`, read to `length` bytes. */
export function shake256(input: Uint8Array, length: number): Uint8Array {
  return sponge(input, 0x1f, length)
}
