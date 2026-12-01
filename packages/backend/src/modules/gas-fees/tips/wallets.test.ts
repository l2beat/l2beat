import { expect } from 'earl'
import {
  computeAmbire,
  computeBrave,
  computeEnkrypt,
  parseLedger,
  parseMetaMask,
  parseRabby,
  parseRainbow,
} from './wallets'

describe('wallet tips', () => {
  it("reads MetaMask's options, in gwei", () => {
    const option = (tip: string) => ({ suggestedMaxPriorityFeePerGas: tip })

    expect(
      parseMetaMask({
        low: option('0.001'),
        medium: option('1.5'),
        high: option('2'),
        estimatedBaseFee: '0.3',
      }).map((t) => [t.wallet, t.option, t.tier, t.tipGwei]),
    ).toEqual([
      ['MetaMask', 'low', 'slow', 0.001],
      ['MetaMask', 'medium', 'medium', 1.5],
      ['MetaMask', 'high', 'fast', 2],
    ])
  })

  it("reads Rabby's options, in wei", () => {
    const tips = parseRabby([
      { level: 'slow', priority_price: 1e8 },
      { level: 'normal', priority_price: 1e9 },
      { level: 'fast', priority_price: 2e9 },
      { level: 'custom' },
    ])

    expect(tips.map((t) => [t.option, t.tier, t.tipGwei])).toEqual([
      ['slow', 'slow', 0.1],
      ['normal', 'medium', 1],
      ['fast', 'fast', 2],
    ])
  })

  it('fails when Rabby leaves out an option', () => {
    expect(() => parseRabby([{ level: 'slow', priority_price: 1 }])).toThrow(
      'Wallet option missing',
    )
  })

  it("runs Ambire's rule: medians, the node's tip, 25% steps", () => {
    const tips = computeAmbire(
      [
        [0.1, 0.2, 0.3],
        [0, 0.4, 0.5],
        [0.3, 0.6, 0.7],
      ],
      0.15,
    )

    // Slow: median of 0.1 and 0.3 (zeros left out) is 0.2, above the node's 0.15
    expect(tips.map((t) => t.tipGwei)).toEqual([0.2, 0.4, 0.5])
  })

  it("reads Rainbow's normal, fast and urgent tips from wei", () => {
    const tips = parseRainbow({
      data: {
        maxPriorityFeeSuggestions: {
          lowest: '1',
          normal: '1000000',
          fast: '20000000',
          urgent: '300000000',
        },
      },
    })

    expect(tips.map((t) => [t.option, t.tier, t.tipGwei])).toEqual([
      ['normal', 'slow', 0.001],
      ['fast', 'medium', 0.02],
      ['urgent', 'fast', 0.3],
    ])
  })

  it("reads Ledger's tips from wei and fails on a malformed one", () => {
    const tips = parseLedger({
      low: '1000000',
      medium: '2000000',
      high: '1000000000',
    })

    expect(tips.map((t) => t.tipGwei)).toEqual([0.001, 0.002, 1])
    expect(() => parseLedger({ low: 'x', medium: '1', high: '1' })).toThrow(
      'Wallet tip malformed',
    )
  })

  it("runs Brave's rule: 40% up each column, low and high stepped off the middle", () => {
    // Every column is 1 to 5 gwei: at index 2 all three are 3
    const rows = [1, 2, 3, 4, 5].map((tip) => [tip, tip, tip])

    expect(computeBrave(rows).map((t) => t.tipGwei)).toEqual([2, 3, 4])
  })

  it("runs Enkrypt's rule: means of blocks that used gas, 1 gwei for none", () => {
    const tips = computeEnkrypt(
      [
        [0.1, 0.2, 0.3, 0.4],
        [9, 9, 9, 9],
        [0.3, 0.4, 0, 0.6],
      ],
      [0.5, 0, 0.5],
    )

    expect(tips.map((t) => t.tipGwei)).toEqual([0.2, 0.30000000000000004, 0.15])
    expect(computeEnkrypt([[0, 0, 0, 0]], [0.5])[0]?.tipGwei).toEqual(1)
  })
})
