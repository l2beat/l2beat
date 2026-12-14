/**
 * Pure TypeScript implementation of EIP-8479 (Post-Quantum PeerDAS) math and
 * constants: the GF(2^64) base field K, its quadratic extension FieldElement =
 * K[Y]/(Y^2 + tY + 1), the Reed-Solomon dual-code membership check, depth-7
 * Merkle path traces, and eth/76 Sparse Blobpool bandwidth math.
 */

export const EIP_8479 = {
  numberOfColumns: 128,
  recoveryThreshold: 64,
  pqVersion: 0x02,
  maxBlobsPerTx: 6,
  bytesPerBlob: 131_072, // 128 KiB
  bytesPerExtendedBlob: 262_144, // 256 KiB
  cellBytes: 2_048, // 2 KiB
  merkleDepth: 7,
  hashBytes: 32,
  kzgCommitmentBytes: 48,
  kzgProofBytes: 48,
  merklePathBytes: 7 * 32, // 224 B
  fieldElementBytes: 16,
  symbolsPerBlob: 131_072 / 16, // 8,192
  symbolsPerExtendedBlob: 262_144 / 16, // 16,384
  gasPerBlob: 131_072,
  leandaScheme: 0x12,
} as const

export const DOMAIN_PREFIXES = [
  {
    name: 'BLOB_BATCH_DOMAIN_V1',
    hex: '0x14000000',
    purpose: 'Keccak commitment to `len_le64 || root_0 || ...`',
  },
  {
    name: 'LEANDA_CHALLENGE_V1',
    hex: '0x15000000',
    purpose: 'Fiat–Shamir seed split into two 16 B challenges `(z0, z1)`',
  },
  {
    name: 'LEANDA_PUBLIC_INPUT_V1',
    hex: '0x16000000',
    purpose: '32 B public-input digest checked by `verify_leanSTARK`',
  },
  {
    name: 'MERKLE_LEAF_DOMAIN_V1',
    hex: '0x17000000',
    purpose: '2 KiB cell leaf hash in each blob’s Merkle tree',
  },
  {
    name: 'MERKLE_NODE_DOMAIN_V1',
    hex: '0x18000000',
    purpose: 'Depth-7 binary Merkle inner node hash',
  },
] as const

/** Defining polynomial of K = GF(2)[t] / (t^64 + t^4 + t^3 + t + 1). */
const MOD_K = (1n << 64n) | (1n << 4n) | (1n << 3n) | (1n << 1n) | 1n
const MASK_64 = (1n << 64n) - 1n

/** Multiply two elements of K = GF(2^64). */
export function kMul(a: bigint, b: bigint): bigint {
  let x = a & MASK_64
  let y = b & MASK_64
  let res = 0n
  for (let i = 0; i < 64; i++) {
    if ((y & 1n) !== 0n) {
      res ^= x
    }
    const carry = (x >> 63n) & 1n
    x = (x << 1n) & MASK_64
    if (carry !== 0n) {
      x ^= MOD_K & MASK_64
    }
    y >>= 1n
  }
  return res
}

/** Raise a in K = GF(2^64) to a non-negative integer exponent. */
export function kPow(a: bigint, exp: bigint): bigint {
  let res = 1n
  let base = a & MASK_64
  let e = exp
  while (e > 0n) {
    if ((e & 1n) !== 0n) {
      res = kMul(res, base)
    }
    base = kMul(base, base)
    e >>= 1n
  }
  return res
}

/** Multiplicative inverse in K = GF(2^64) via Fermat's little theorem. */
export function kInv(a: bigint): bigint {
  const x = a & MASK_64
  if (x === 0n) {
    throw new RangeError('Cannot invert zero in GF(2^64)')
  }
  return kPow(x, (1n << 64n) - 2n)
}

/** Trace Tr_{K/GF(2)}(a) = sum_{i=0}^{63} a^{2^i}, used to test irreducibility of Y^2 + tY + 1. */
export function kTrace(a: bigint): bigint {
  let acc = 0n
  let cur = a & MASK_64
  for (let i = 0; i < 64; i++) {
    acc ^= cur
    cur = kMul(cur, cur)
  }
  return acc
}

/** Element a + b*Y of FieldElement = K[Y] / (Y^2 + t*Y + 1). */
export interface FieldElement {
  low: bigint
  high: bigint
}

export const FE_ZERO: FieldElement = { low: 0n, high: 0n }
export const FE_ONE: FieldElement = { low: 1n, high: 0n }

export function feAdd(a: FieldElement, b: FieldElement): FieldElement {
  return {
    low: (a.low ^ b.low) & MASK_64,
    high: (a.high ^ b.high) & MASK_64,
  }
}

export function feMul(a: FieldElement, b: FieldElement): FieldElement {
  // (a0 + a1*Y)(b0 + b1*Y) = a0*b0 + (a0*b1 + a1*b0)*Y + a1*b1*(t*Y + 1)
  const ac = kMul(a.low, b.low)
  const bd = kMul(a.high, b.high)
  const adBc = kMul(a.low, b.high) ^ kMul(a.high, b.low)
  return {
    low: ac ^ bd,
    high: adBc ^ kMul(bd, 2n), // t is 0b10 = 2n in K
  }
}

export function feIsZero(a: FieldElement): boolean {
  return (a.low & MASK_64) === 0n && (a.high & MASK_64) === 0n
}

/**
 * EIP-8479's verify_reed_solomon_relation for any power-of-two k (where
 * symbols.length === 2 * k). Returns true iff the inner product with
 * L_challenge(X) = prod_{j=0}^{log2(k)-1} (1 + z^{2^j} * Vhat_j(X)) vanishes.
 */
export function verifyReedSolomonRelation(
  symbols: readonly FieldElement[],
  challenge: FieldElement,
): boolean {
  if (symbols.length < 2 || symbols.length % 2 !== 0) {
    throw new RangeError('Extended symbol count must be 2*k')
  }
  const k = symbols.length / 2
  if ((k & (k - 1)) !== 0) {
    throw new RangeError('k must be a power of two')
  }
  const logK = Math.round(Math.log2(k))

  // s_0(X) = X; s_{j+1}(X) = s_j(X) * (s_j(X) + c_j), c_j = s_j(t^j).
  const constants: bigint[] = []
  for (let j = 0; j < logK; j++) {
    let value = 1n << BigInt(j)
    for (const c of constants) {
      value = kMul(value, value ^ c)
    }
    constants.push(value)
  }

  let innerProduct = FE_ZERO
  for (let i = 0; i < symbols.length; i++) {
    let value = BigInt(i)
    let weight = FE_ONE
    let challengePower = challenge
    for (const c of constants) {
      const scaled = kMul(value, kInv(c))
      const factor = feAdd(
        FE_ONE,
        feMul(challengePower, { low: scaled, high: 0n }),
      )
      weight = feMul(weight, factor)
      value = kMul(value, value ^ c)
      challengePower = feMul(challengePower, challengePower)
    }
    const symbol = symbols[i]
    if (symbol) {
      innerProduct = feAdd(innerProduct, feMul(symbol, weight))
    }
  }
  return feIsZero(innerProduct)
}

export interface MerklePathStep {
  level: number
  bit: 0 | 1
  position: number
  sibling: number
  isRootMerge: boolean
}

/** Trace the 7 sibling steps from leaf `columnIndex` (0..127) to the root. */
export function computePathSteps(columnIndex: number): MerklePathStep[] {
  const col = Math.max(
    0,
    Math.min(EIP_8479.numberOfColumns - 1, Math.trunc(columnIndex)),
  )
  const steps: MerklePathStep[] = []
  let pos = col
  for (let level = 0; level < EIP_8479.merkleDepth; level++) {
    const bit = (pos & 1) as 0 | 1
    steps.push({
      level,
      bit,
      position: pos,
      sibling: pos ^ 1,
      isRootMerge: level === EIP_8479.merkleDepth - 1,
    })
    pos >>= 1
  }
  return steps
}

export interface BandwidthComparison {
  blobs: number
  cells: number
  dataBytes: number
  kzgProofBytes: number
  kzgTotalBytes: number
  pathsOmitted: boolean
  pqProofBytes: number
  pqTotalBytes: number
  deltaBytes: number
  deltaPct: number
}

/** Compare eth/70 KZG vs eth/76 PQ PeerDAS Sparse Blobpool response sizes. */
export function blobpoolBandwidth(
  blobs: number,
  cells: number,
): BandwidthComparison {
  const b = Math.max(1, Math.min(EIP_8479.maxBlobsPerTx, Math.trunc(blobs)))
  const c = Math.max(1, Math.min(EIP_8479.numberOfColumns, Math.trunc(cells)))
  const dataBytes = b * c * EIP_8479.cellBytes
  const kzgProofBytes = b * c * EIP_8479.kzgProofBytes
  const kzgTotalBytes = dataBytes + kzgProofBytes
  const pathsOmitted = c >= EIP_8479.recoveryThreshold
  const pqProofBytes = pathsOmitted ? 0 : b * c * EIP_8479.merklePathBytes
  const pqTotalBytes = dataBytes + pqProofBytes
  const deltaBytes = pqTotalBytes - kzgTotalBytes
  const deltaPct = (deltaBytes / kzgTotalBytes) * 100
  return {
    blobs: b,
    cells: c,
    dataBytes,
    kzgProofBytes,
    kzgTotalBytes,
    pathsOmitted,
    pqProofBytes,
    pqTotalBytes,
    deltaBytes,
    deltaPct,
  }
}

export function formatBinaryBytes(bytes: number): string {
  const abs = Math.abs(bytes)
  const sign = bytes < 0 ? '−' : ''
  if (abs >= 1024 * 1024) {
    return `${sign}${(abs / (1024 * 1024)).toFixed(2)} MiB`
  }
  if (abs >= 1024) {
    return `${sign}${(abs / 1024).toFixed(1)} KiB`
  }
  return `${sign}${abs.toLocaleString('en-US')} B`
}

/**
 * Evaluate the unique Lagrange interpolating polynomial through `points` at `x`.
 * Used by the Level 1 erasure-coding visualizer to show real polynomial recovery.
 */
export function lagrangeEvaluate(
  points: readonly { x: number; y: number }[],
  x: number,
): number {
  let total = 0
  for (let i = 0; i < points.length; i++) {
    const pi = points[i]
    if (!pi) continue
    let basis = 1
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue
      const pj = points[j]
      if (!pj) continue
      basis *= (x - pj.x) / (pi.x - pj.x)
    }
    total += pi.y * basis
  }
  return total
}
