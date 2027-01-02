import type { ChainConfig, Formula, ProjectContract } from '@l2beat/config'
import { ChainSpecificAddress, EthereumAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toDisplayFormula } from './tokenEntryHelpers'

const TOKEN = EthereumAddress(`0x${'a'.repeat(40)}`)
const ESCROW = EthereumAddress(`0x${'b'.repeat(40)}`)

// Why: formulas of every token are serialized into the breakdown page, where
// Arbitrum lists over 250. A field the page never shows costs each visitor
// kilobytes. A dropped field the page does show breaks an expanded row, which
// nobody sees until they click.
// How: pass config formulas with all their fields, compare with the exact
// literal the expanded row needs.
describe(toDisplayFormula.name, () => {
  it('keeps escrow and token links but not raw addresses or timestamps', () => {
    const result = display({
      type: 'balanceOfEscrow',
      chain: 'ethereum',
      sinceTimestamp: 1,
      untilTimestamp: 2,
      address: TOKEN,
      escrowAddress: ESCROW,
      decimals: 18,
    })

    expect(result).toEqual({
      type: 'balanceOfEscrow',
      addressMeta: {
        address: TOKEN,
        url: `https://etherscan.io/address/${TOKEN}`,
        name: undefined,
      },
      escrowAddressMeta: {
        address: ESCROW,
        url: `https://etherscan.io/address/${ESCROW}`,
        name: 'Bridge',
      },
    })
  })

  it('counts pooled escrows instead of listing them', () => {
    const result = display({
      type: 'balanceOfEscrows',
      chain: 'ethereum',
      sinceTimestamp: 1,
      address: 'native',
      escrowAddresses: [TOKEN, ESCROW],
      decimals: 18,
    })

    expect(result).toEqual({
      type: 'balanceOfEscrows',
      addressMeta: {
        address: 'native',
        url: 'https://etherscan.io/address/native',
        name: undefined,
      },
      escrowCount: 2,
    })
  })

  it('trims formulas nested in calculations and values', () => {
    const result = display({
      type: 'calculation',
      operator: 'diff',
      arguments: [
        {
          type: 'value',
          priceId: 'ethereum',
          amount: {
            type: 'const',
            value: '1000',
            decimals: 2,
            sinceTimestamp: 1,
          },
        },
      ],
    })

    expect(result).toEqual({
      type: 'calculation',
      operator: 'diff',
      arguments: [
        {
          type: 'value',
          amount: { type: 'const', value: '1000', decimals: 2 },
        },
      ],
    })
  })
})

function display(formula: Formula) {
  const chains = [
    { name: 'ethereum', explorerUrl: 'https://etherscan.io' },
  ] as ChainConfig[]
  const contracts = {
    ethereum: [
      { name: 'Bridge', address: ChainSpecificAddress(`eth:${ESCROW}`) },
    ] as ProjectContract[],
  }
  return toDisplayFormula(formula, chains, contracts)
}
