import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect } from 'earl'
import { utils } from 'ethers'
import { BoundedInterface, decodeParameters } from './boundedDecoding'

const CALLS = 'tuple(address to, uint256 value, bytes data)[]'
const TO = '0x00000000000000000000000000000000000000AA'

describe(decodeParameters.name, () => {
  it('reads what an encoder writes, to the last byte', () => {
    const values = [
      ['tuple(address to, bytes[] data)[]'],
      [
        [
          [TO, ['0x', '0x12', `0x${'34'.repeat(64)}`]],
          [TO, []],
        ],
      ],
    ] as const
    const data = utils.defaultAbiCoder.encode(...values)

    expect(decodeParameters([...values[0]], data)).toEqual(
      utils.defaultAbiCoder.decode(values[0], data),
    )
  })

  it('refuses entries that share data', () => {
    const data = encodeList([0, 0, 0], [bytes(64)])

    expect(utils.defaultAbiCoder.decode(['bytes[]'], data)[0].length).toEqual(3)
    expect(() => decodeParameters(['bytes[]'], data)).toThrow('Cannot decode')
  })

  it('refuses entries that overlap although their offsets increase', () => {
    const data = encodeList([0, 32, 64, 96], [word(128).repeat(8)])

    expect(utils.defaultAbiCoder.decode(['bytes[]'], data)[0].length).toEqual(4)
    expect(() => decodeParameters(['bytes[]'], data)).toThrow('Cannot decode')
  })

  it('refuses lists that share their entries', () => {
    const inner = word(2) + word(1) + word(2)
    const data = encodeList([0, 0, 0], [inner])

    expect(
      utils.defaultAbiCoder.decode(['uint256[][]'], data)[0].length,
    ).toEqual(3)
    expect(() => decodeParameters(['uint256[][]'], data)).toThrow(
      'Cannot decode',
    )
  })

  // ethers keeps such an error as the value of the entry and reads the others
  it('stops at a list inside a list that does not decode', () => {
    const data = encodeList([0], [word(1) + 'ff'.repeat(32)])

    expect(utils.defaultAbiCoder.decode(['bytes[][]'], data)[0].length).toEqual(
      1,
    )
    expect(() => decodeParameters(['bytes[][]'], data)).toThrow('Cannot decode')
  })

  it('never hands out more bytes than the data holds', () => {
    // Every way to point three entries at the words after the offsets
    const tail = [32, 0, 64, 32, 0, 0].map(word).join('')
    // The offset and length of the list, and of each of the three entries
    const structure = 8 * 32
    let read = 0
    let refused = 0
    for (let i = 0; i < 6 ** 3; i++) {
      const offsets = [i % 6, Math.floor(i / 6) % 6, Math.floor(i / 36)]
      const data = encodeList(
        offsets.map((offset) => offset * 32),
        [tail],
      )
      let entries: string[]
      try {
        entries = decodeParameters(['bytes[]'], data)[0]
      } catch {
        refused++
        continue
      }
      read++
      const handedOut = entries.reduce((sum, e) => sum + size(e), structure)
      expect(handedOut).toBeLessThanOrEqual(size(data))
    }
    expect(read).toBeGreaterThan(0)
    expect(refused).toBeGreaterThan(0)
  })
})

describe(BoundedInterface.name, () => {
  const abi = [`function executeBatch(${CALLS} calls)`]
  const limited = new BoundedInterface(abi)

  it('decodes calldata like ethers', () => {
    const data = limited.encodeFunctionData('executeBatch', [
      [
        [TO, 1, '0x12345678'],
        [TO, 2, '0x'],
      ],
    ])

    expect(limited.decodeFunctionData('executeBatch', data)).toEqual(
      new utils.Interface(abi).decodeFunctionData('executeBatch', data),
    )
  })

  it('refuses entries that share data', () => {
    const call = word(0xaa) + word(0) + word(96) + bytes(64)
    const data =
      limited.getSighash('executeBatch') +
      encodeList([0, 0, 0], [call]).slice(2)

    expect(() => limited.decodeFunctionData('executeBatch', data)).toThrow(
      'Cannot decode',
    )
  })
})

// Why: a rule that decodes with ethers directly works, and has no limit
it('is how every counting rule decodes', () => {
  const direct = readdirSync(__dirname, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.ts') && !file.endsWith('.test.ts'))
    .filter((file) =>
      /defaultAbiCoder\s*\.decode\(|new [\w.]*utils\.(Interface|AbiCoder)\(/.test(
        readFileSync(join(__dirname, file), 'utf8'),
      ),
    )
  expect(direct).toEqual([])
})

/** One list, its entries at the offsets from the end of the list of offsets */
function encodeList(offsets: number[], tails: string[]): string {
  const start = offsets.length * 32
  return `0x${[
    word(32),
    word(offsets.length),
    ...offsets.map((offset) => word(start + offset)),
    ...tails,
  ].join('')}`
}

function word(value: number): string {
  return value.toString(16).padStart(64, '0')
}

function bytes(length: number): string {
  return word(length) + 'ab'.repeat(length)
}

function size(hex: string): number {
  return hex.length / 2 - 1
}
