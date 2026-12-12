import { expect } from 'earl'
import { decodeAdrs, encodeAdrs } from './address'
import { fromHex, toHex } from './bytes'
import { SIG_SIZE, VERIFY_HASH_CALLS, VERIFY_PERMUTATIONS } from './constants'
import { AUTOMATED_KEYGEN_PERMUTATIONS, KEYGEN_PERMUTATIONS } from './cost'
import { digestFields } from './digest'
import { codeword, codewordDigits, digitSum } from './encoding'
import { SphincsError } from './errors'
import kat from './kat.json'
import {
  keccak256,
  keccakPermutations,
  shake256,
  shake256Permutations,
} from './keccak'
import { keyGen } from './keyGen'
import {
  bottomOffset,
  decodeSignature,
  encodeSignature,
  forsOffset,
  topOffset,
} from './serialization'
import { type SignResult, sign, signWithSecretKey } from './sign'
import { TRACE_STEPS, verifyTrace } from './trace'
import type { Layer } from './types'
import { verify } from './verify'

const SEED = fromHex(kat.seed)
const PUBLIC_KEY = fromHex(kat.publicKey)
const MESSAGE = fromHex(kat.message)
const SIGNATURE = fromHex(kat.signature)

function flipBit(bytes: Uint8Array, offset: number): Uint8Array {
  const copy = bytes.slice()
  copy[offset] = (copy[offset] ?? 0) ^ 1
  return copy
}

describe('leanSPHINCS', () => {
  describe(keccak256.name, () => {
    it('hashes the empty string and "abc"', () => {
      expect(toHex(keccak256(new Uint8Array()))).toEqual(
        '0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470',
      )
      expect(toHex(keccak256(new TextEncoder().encode('abc')))).toEqual(
        '0x4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45',
      )
    })

    it('pads at the block boundary', () => {
      const expected: [number, string][] = [
        [
          135,
          'cbdfd9dee5faad3818d6b06f95a219fd290b0e1706f6a82e5a595b9ce9faca62',
        ],
        [
          136,
          '7ce759f1ab7f9ce437719970c26b0a66ff11fe3e38e17df89cf5d29c7d7f807e',
        ],
        [
          137,
          'ac73d4fae68b8453f764007c1a20ce95994187861f0c3227a3a8e99a73a3b1db',
        ],
        [
          272,
          'fdf2ec49e749960d3c8521a0219af8d03e30e2b3bf19bd16150ee0eaf133d66e',
        ],
      ]
      for (const [length, digest] of expected) {
        const input = new Uint8Array(length).map((_, i) => i)
        expect(toHex(keccak256(input))).toEqual(`0x${digest}`)
      }
    })

    it('counts permutations', () => {
      expect([0, 135, 136, 688].map(keccakPermutations)).toEqual([1, 1, 2, 6])
    })
  })

  describe(shake256.name, () => {
    it('matches FIPS 202 and handles multi-block squeezes', () => {
      expect(toHex(shake256(new Uint8Array(), 4))).toEqual('0x46b9dd2b')
      expect(toHex(shake256(new Uint8Array(), 32))).toEqual(
        '0x46b9dd2b0ba88d13233b3feb743eeb243fcd52ea62b81b82b50c27646ed5762f',
      )
      const squeezed = shake256(new TextEncoder().encode('abc'), 200)
      expect(squeezed.length).toEqual(200)
      expect(toHex(squeezed.subarray(0, 16))).toEqual(
        '0x483366601360a8771c6863080cc4114d',
      )
      // Verify bytes across the 136-byte squeeze boundary (Python hashlib.shake_256).
      expect(toHex(squeezed.subarray(134, 142))).toEqual('0xcc29cf0ea610eeff')
    })

    it('counts SHAKE256 permutations', () => {
      expect(shake256Permutations(72, 50)).toEqual(1)
      expect(shake256Permutations(72, 648)).toEqual(5)
      expect(shake256Permutations(72, 18_432)).toEqual(136)
    })
  })

  describe('constants', () => {
    it('match the sizes and costs in formal/Scheme/Spec.lean', () => {
      expect(SIG_SIZE).toEqual(5646)
      expect(VERIFY_HASH_CALLS).toEqual(812)
      expect(VERIFY_PERMUTATIONS).toEqual(829)
      expect(KEYGEN_PERMUTATIONS).toEqual(565_258)
      expect(AUTOMATED_KEYGEN_PERMUTATIONS).toEqual(144_703_488)
    })
  })

  describe(encodeAdrs.name, () => {
    it('lays out six big-endian fields in 22 bytes and decodes back', () => {
      const adrs = encodeAdrs(2, 0x3_0405, 8, 0x0607, 0x0809, 0x0a0b)
      expect(adrs.length).toEqual(22)
      expect(toHex(adrs)).toEqual(
        '0x02' +
          '0000000000030405' +
          '08' +
          '00000607' +
          '00000809' +
          '00000a0b',
      )
      expect(decodeAdrs(adrs)).toEqual({
        layer: 2,
        tree: 0x3_0405,
        typeCode: 8,
        type: 'surrogate',
        keyPair: 0x0607,
        word2: 0x0809,
        word3: 0x0a0b,
      })
    })
  })

  describe(codewordDigits.name, () => {
    it('reads 36 four-bit digits, most significant nibble first', () => {
      const digest = new Uint8Array(18)
      digest[0] = 0x1a
      digest[17] = 0xf0
      const digits = codewordDigits(digest)
      expect(digits.length).toEqual(36)
      expect(digits.slice(0, 2)).toEqual([1, 10])
      expect(digits.slice(34)).toEqual([15, 0])
      expect(digitSum(digits)).toEqual(26)
      expect(codeword(digest)).toEqual(null)
      // 16 digits of 9 (144) + 19 digits of 10 (190) + 1 digit of 6 = 340
      const valid = new Uint8Array(18)
      valid.fill(0x9a, 0, 16)
      valid[16] = 0xaa
      valid[17] = 0xa6
      expect(digitSum(codewordDigits(valid))).toEqual(340)
      expect(codeword(valid)).not.toEqual(null)
    })
  })

  describe(digestFields.name, () => {
    it('splits 32 bytes into 16 FORS leaves, a 23-bit tree and a 5-bit leaf', () => {
      const digest = new Uint8Array(32)
      // Leaf 0 is the top 10 bits, leaf 15 ends at bit 159.
      digest[0] = 0xff
      digest[1] = 0xc0
      digest[19] = 0x01
      // Top bit of byte 20 is unread; low 23 bits of bytes 20..22 are tree.
      digest[20] = 0x82
      digest[21] = 0x00
      digest[22] = 0x05
      // Top 3 bits of byte 23 are unread; low 5 bits are bottom leaf.
      digest[23] = 0xe7
      const fields = digestFields(digest)
      expect(fields.leaves[0]).toEqual(1023)
      expect(fields.leaves[15]).toEqual(1)
      expect(fields.leaves.slice(1, 15)).toEqual(new Array(14).fill(0))
      expect(fields.tree).toEqual(0x02_0005)
      expect(fields.leaf).toEqual(7)
      expect(fields.idx).toEqual(0x02_0005 * 32 + 7)
    })
  })

  describe('known answer (formal/Tests/Spec.lean)', () => {
    let signed: SignResult
    let publicKey: Uint8Array
    const progress: number[] = []

    before(function () {
      this.timeout(60_000)
      const generated = keyGen(SEED, (fraction) => progress.push(fraction))
      publicKey = generated.publicKey
      signed = signWithSecretKey(generated.secretKey, MESSAGE)
    })

    it('derives the public key byte for byte', () => {
      expect(toHex(publicKey)).toEqual(kat.publicKey)
    })

    it('signs byte for byte with signWithSecretKey', () => {
      expect(toHex(signed.signature)).toEqual(kat.signature)
      const [bottom, middle, top] = signed.counters
      expect(signed.counters).toEqual([3982, 1574, 127])
      expect(signed.trials).toEqual([bottom + 1, middle + 1, top + 1])
      expect(signed.randomizerTrials).toEqual(53)
    })

    it('matches standalone sign(seed, message) byte for byte', () => {
      const direct = sign(SEED, MESSAGE)
      expect(toHex(direct.signature)).toEqual(kat.signature)
    }).timeout(60_000)

    it('reports progress up to 1', () => {
      expect(progress.length).toBeGreaterThan(10)
      expect(
        progress.every((f, i) => i === 0 || f >= (progress[i - 1] ?? 0)),
      ).toEqual(true)
      expect(progress.at(-1)).toEqual(1)
    })

    it('verifies', () => {
      expect(verify(PUBLIC_KEY, MESSAGE, SIGNATURE)).toEqual(true)
    })

    it('decodes and encodes the signature', () => {
      expect(toHex(encodeSignature(decodeSignature(SIGNATURE)))).toEqual(
        kat.signature,
      )
    })

    it('traces 812 hash calls and 829 permutations', () => {
      const trace = verifyTrace(PUBLIC_KEY, MESSAGE, SIGNATURE)
      expect(trace.valid).toEqual(true)
      expect(trace.failedAt).toEqual(null)
      expect(trace.totals).toEqual({ hashCalls: 812, permutations: 829 })
      expect(TRACE_STEPS.map((s) => trace.steps[s].permutations)).toEqual([
        1, 176, 3, 3, 600, 18, 28,
      ])
      expect(TRACE_STEPS.map((s) => trace.steps[s].hashCalls)).toEqual([
        1, 176, 1, 3, 600, 3, 28,
      ])
      expect(trace.digest?.length).toEqual(32)
      expect(trace.fors.length).toEqual(16)
      expect(trace.layers.map((l) => l.digitSum)).toEqual([340, 340, 340])
      expect(trace.layers.map((l) => l.counter)).toEqual(signed.counters)
      expect(trace.computedRoot).toEqual(trace.expectedRoot)
      expect(trace.forsPublicKey).toEqual(trace.layers[0]?.message ?? null)
    })
  })

  describe('rejections', () => {
    const cases: {
      name: string
      publicKey?: Uint8Array
      message?: Uint8Array
      signature?: Uint8Array
      failedAt: Layer | 'root'
    }[] = [
      {
        name: 'a flipped randomizer bit',
        signature: flipBit(SIGNATURE, 0),
        failedAt: 'bottom',
      },
      {
        name: 'a flipped FORS secret bit',
        signature: flipBit(SIGNATURE, forsOffset),
        failedAt: 'bottom',
      },
      {
        name: 'a flipped bottom chain value bit',
        signature: flipBit(SIGNATURE, bottomOffset + 4),
        failedAt: 'middle',
      },
      {
        name: 'a top counter changed by 2^24',
        signature: flipBit(SIGNATURE, topOffset),
        failedAt: 'top',
      },
      {
        name: 'a flipped last byte',
        signature: flipBit(SIGNATURE, SIG_SIZE - 1),
        failedAt: 'root',
      },
      {
        name: 'a wrong message',
        message: flipBit(MESSAGE, 0),
        failedAt: 'bottom',
      },
      {
        name: 'a wrong PK.seed',
        publicKey: flipBit(PUBLIC_KEY, 0),
        failedAt: 'bottom',
      },
      {
        name: 'a wrong PK.root',
        publicKey: flipBit(PUBLIC_KEY, 35),
        failedAt: 'bottom',
      },
    ]

    for (const c of cases) {
      it(`rejects ${c.name} at ${c.failedAt}`, () => {
        const args = [
          c.publicKey ?? PUBLIC_KEY,
          c.message ?? MESSAGE,
          c.signature ?? SIGNATURE,
        ] as const
        expect(verify(...args)).toEqual(false)
        const trace = verifyTrace(...args)
        expect(trace.valid).toEqual(false)
        expect(trace.failedAt).toEqual(c.failedAt)
        if (c.failedAt === 'root') {
          expect(trace.totals.hashCalls).toEqual(812)
        } else {
          expect(trace.layers.at(-1)?.layer).toEqual(c.failedAt)
          expect(trace.layers.at(-1)?.isCodeword).toEqual(false)
          expect(trace.computedRoot).toEqual(null)
        }
      })
    }

    it('rejects wrong sizes', () => {
      const sizes = [
        [PUBLIC_KEY.subarray(1), MESSAGE, SIGNATURE, 'publicKey'],
        [PUBLIC_KEY, MESSAGE.subarray(1), SIGNATURE, 'message'],
        [PUBLIC_KEY, MESSAGE, SIGNATURE.subarray(1), 'signature'],
        [PUBLIC_KEY, MESSAGE, new Uint8Array(SIG_SIZE + 1), 'signature'],
      ] as const
      for (const [publicKey, message, signature, field] of sizes) {
        expect(() => verify(publicKey, message, signature)).toThrow(
          SphincsError,
        )
        const trace = verifyTrace(publicKey, message, signature)
        expect(trace.failedAt).toEqual('size')
        expect(trace.sizeError?.field).toEqual(field)
        expect(trace.totals.hashCalls).toEqual(0)
      }
      expect(() => keyGen(SEED.subarray(1))).toThrow(SphincsError)
      expect(() => sign(SEED, MESSAGE.subarray(1))).toThrow(SphincsError)
    })
  })
})
