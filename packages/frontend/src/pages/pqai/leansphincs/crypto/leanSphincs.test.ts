import { expect } from 'earl'
import { decodeAdrs, encodeAdrs } from './address'
import { fromHex, toHex } from './bytes'
import { SIG_SIZE, VERIFY_PERMUTATIONS } from './constants'
import { KEYGEN_PERMUTATIONS } from './cost'
import { digestFields } from './digest'
import { codeword, codewordDigits, digitSum } from './encoding'
import { SphincsError } from './errors'
import kat from './kat.json'
import { keccak256, keccakPermutations } from './keccak'
import { keyGen } from './keyGen'
import {
  bottomOffset,
  decodeSignature,
  encodeSignature,
  forsOffset,
  topOffset,
} from './serialization'
import { type SignResult, sign } from './sign'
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
      expect([0, 135, 136, 1072].map(keccakPermutations)).toEqual([1, 1, 2, 8])
    })
  })

  describe('constants', () => {
    it('match the sizes and costs the spec states', () => {
      expect(SIG_SIZE).toEqual(7740)
      expect(VERIFY_PERMUTATIONS).toEqual(515)
      expect(KEYGEN_PERMUTATIONS).toEqual(271_361)
    })
  })

  describe(encodeAdrs.name, () => {
    it('lays out six big-endian fields and decodes back', () => {
      const adrs = encodeAdrs(2, 0x3_0405, 7, 0x0607, 0x0809, 0x0a0b)
      expect(toHex(adrs)).toEqual(
        '0x00000002' +
          '000000000000000000030405' +
          '00000007' +
          '00000607' +
          '00000809' +
          '00000a0b',
      )
      expect(decodeAdrs(adrs)).toEqual({
        layer: 2,
        tree: 0x3_0405,
        typeCode: 7,
        type: 'wotsEnc',
        keyPair: 0x0607,
        word2: 0x0809,
        word3: 0x0a0b,
      })
    })
  })

  describe(codewordDigits.name, () => {
    it('reads two-bit digits, most significant first', () => {
      const digest = new Uint8Array(16)
      digest[0] = 0b00_01_10_11
      digest[15] = 0b11_00_00_10
      const digits = codewordDigits(digest)
      expect(digits.length).toEqual(64)
      expect(digits.slice(0, 4)).toEqual([0, 1, 2, 3])
      expect(digits.slice(60)).toEqual([3, 0, 0, 2])
      expect(digitSum(digits)).toEqual(11)
      expect(codeword(digest)).toEqual(null)
      expect(codeword(new Uint8Array(16).fill(0b10_10_10_10))).toEqual(
        new Array(64).fill(2),
      )
    })
  })

  describe(digestFields.name, () => {
    it('splits 34 bytes into 24 leaves, a tree and a leaf', () => {
      const digest = new Uint8Array(34)
      // Leaf 0 is the top 10 bits, leaf 23 ends at bit 239.
      digest[0] = 0xff
      digest[1] = 0xc0
      digest[29] = 0x01
      // The top 6 bits of byte 30 are not read.
      digest[30] = 0xfe
      digest[31] = 0x00
      digest[32] = 0x05
      digest[33] = 0x07
      const fields = digestFields(digest)
      expect(fields.leaves[0]).toEqual(1023)
      expect(fields.leaves[23]).toEqual(1)
      expect(fields.leaves.slice(1, 23)).toEqual(new Array(22).fill(0))
      expect(fields.tree).toEqual(0x2_0005)
      expect(fields.leaf).toEqual(7)
      expect(fields.idx).toEqual(0x2_0005 * 256 + 7)
    })
  })

  describe('known answer', () => {
    let signed: SignResult
    const progress: number[] = []

    before(function () {
      this.timeout(60_000)
      signed = sign(SEED, MESSAGE, (fraction) => progress.push(fraction))
    })

    it('derives the public key', () => {
      expect(toHex(keyGen(SEED).publicKey)).toEqual(kat.publicKey)
    }).timeout(60_000)

    it('signs byte for byte', () => {
      expect(toHex(signed.signature)).toEqual(kat.signature)
      const [bottom, middle, top] = signed.counters
      expect(signed.trials).toEqual([bottom + 1, middle + 1, top + 1])
    })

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

    it('traces 491 hash calls and 515 permutations', () => {
      const trace = verifyTrace(PUBLIC_KEY, MESSAGE, SIGNATURE)
      expect(trace.valid).toEqual(true)
      expect(trace.failedAt).toEqual(null)
      expect(trace.totals).toEqual({ hashCalls: 491, permutations: 515 })
      expect(TRACE_STEPS.map((s) => trace.steps[s].permutations)).toEqual([
        2, 264, 4, 3, 192, 24, 26,
      ])
      expect(TRACE_STEPS.map((s) => trace.steps[s].hashCalls)).toEqual([
        2, 264, 1, 3, 192, 3, 26,
      ])
      expect(trace.digest?.length).toEqual(34)
      expect(trace.fors.length).toEqual(24)
      expect(trace.layers.map((l) => l.digitSum)).toEqual([128, 128, 128])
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
        publicKey: flipBit(PUBLIC_KEY, 31),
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
          expect(trace.totals.hashCalls).toEqual(491)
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
