import { expect } from 'earl'
import {
  blobpoolBandwidth,
  computePathSteps,
  type FieldElement,
  formatBinaryBytes,
  kInv,
  kMul,
  kPow,
  kTrace,
  lagrangeEvaluate,
  verifyReedSolomonRelation,
} from './math'

describe('EIP-8479 Post-Quantum PeerDAS math', () => {
  it('defines irreducible K = GF(2^64) and quadratic extension GF(2^128)', () => {
    const t = 2n
    // t^(2^32) != t and t^(2^64) == t proves t^64 + t^4 + t^3 + t + 1 is irreducible over GF(2)
    let cur = t
    for (let i = 0; i < 32; i++) cur = kMul(cur, cur)
    expect(cur).not.toEqual(t)
    for (let i = 0; i < 32; i++) cur = kMul(cur, cur)
    expect(cur).toEqual(t)

    // Y^2 + t*Y + 1 is irreducible over K iff Tr(1 / t^2) == 1
    const invT2 = kInv(kMul(t, t))
    expect(kTrace(invT2)).toEqual(1n)
  })

  it('accepts all degree < k polynomials and rejects degree >= k for k = 8', () => {
    const k = 8
    const challenge: FieldElement = {
      low: 0x1234_5678_9abc_def1n,
      high: 0xfedc_ba98_7654_3210n,
    }
    for (let deg = 0; deg < 2 * k; deg++) {
      const symbols: FieldElement[] = Array.from({ length: 2 * k }, (_, i) => ({
        low: deg === 0 ? 1n : kPow(BigInt(i), BigInt(deg)),
        high: 0n,
      }))
      expect(verifyReedSolomonRelation(symbols, challenge)).toEqual(deg < k)
    }
  })

  it('traces depth-7 Merkle paths with leaf-to-root bit orientation', () => {
    const steps42 = computePathSteps(42) // 0b0101010 -> bits LSB..MSB: 0,1,0,1,0,1,0
    expect(steps42.map((s) => s.bit)).toEqual([0, 1, 0, 1, 0, 1, 0])
    expect(steps42[0]?.sibling).toEqual(43)
    expect(steps42[6]?.position).toEqual(0) // systematic left_root
    expect(steps42[6]?.sibling).toEqual(1) // parity right_root

    const steps64 = computePathSteps(64)
    expect(steps64[6]?.position).toEqual(1) // parity right_root
    expect(steps64[6]?.sibling).toEqual(0) // systematic left_root
  })

  it('omits Merkle paths at and above the 64-cell recovery threshold', () => {
    const at63 = blobpoolBandwidth(1, 63)
    expect(at63.pathsOmitted).toEqual(false)
    expect(at63.pqProofBytes).toEqual(63 * 224)
    expect(at63.pqTotalBytes > at63.kzgTotalBytes).toEqual(true)

    const at64 = blobpoolBandwidth(1, 64)
    expect(at64.pathsOmitted).toEqual(true)
    expect(at64.pqProofBytes).toEqual(0)
    expect(at64.pqTotalBytes < at64.kzgTotalBytes).toEqual(true)
    expect(formatBinaryBytes(at64.dataBytes)).toEqual('128.0 KiB')
  })

  it('recovers erased points from any k surviving evaluations via Lagrange interpolation', () => {
    // Parabola P(x) = 2 + x + 0.5*x^2 evaluated at x = 0..5
    const all = [0, 1, 2, 3, 4, 5].map((x) => ({
      x,
      y: 2 + x + 0.5 * x * x,
    }))
    // Erase x = 0, 1, 4 (leave only 3 points: x = 2, 3, 5)
    const kept = [all[2]!, all[3]!, all[5]!]
    for (const pt of all) {
      expect(Math.abs(lagrangeEvaluate(kept, pt.x) - pt.y) < 1e-9).toEqual(true)
    }
  })
})
