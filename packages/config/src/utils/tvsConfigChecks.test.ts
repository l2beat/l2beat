import {
  EthereumAddress,
  ProjectId,
  TokenId,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import { GeneratedToken } from '../tokens/types'
import type {
  AmountFormula,
  BalanceOfEscrowAmountFormula,
  CalculationFormula,
  Formula,
  ProjectEscrow,
  TvsToken,
  ValueFormula,
} from '../types'
import {
  checkTvsConfigs,
  getTokenLegs,
  type TvsCheckProject,
  type TvsViolation,
} from './tvsConfigChecks'

// Each case rebuilds the shape of a past incident from its fix commit, with
// the timestamps that commit changed, and asserts the check reports it with
// the field and the value to set. A second case shows what stays allowed.

const CHAIN_ID = 1
const TOKEN = EthereumAddress('0x1111111111111111111111111111111111111111')
const OTHER_TOKEN = EthereumAddress(
  '0x4444444444444444444444444444444444444444',
)
const ESCROW_A = EthereumAddress('0x2222222222222222222222222222222222222222')
const ESCROW_B = EthereumAddress('0x3333333333333333333333333333333333333333')

describe(checkTvsConfigs.name, () => {
  describe('startsBeforePrice', () => {
    it('reports a token priced before CoinGecko has a price (cbETH, 16ef2fedff)', () => {
      const project = withTokens([
        token('cbETH', supply({ since: 1643901537 })),
      ])
      const tokens = [generated({ listing: 1661385600 })]

      const [violation] = only(checkTvsConfigs([project], tokens))

      expect(violation.check).toEqual('startsBeforePrice')
      expect(violation.tokenId).toEqual('project-cbETH')
      expect(violation.message).toInclude(
        'project project-cbETH: amount.sinceTimestamp is 1643901537',
        'Set sinceTimestamp to 1661385600 or later.',
      )
    })

    it('takes the earliest listing of a price id', () => {
      const project = withTokens([token('X', supply({ since: 200 }))])
      const tokens = [
        generated({ listing: 300 }),
        generated({ listing: 200, chainId: 2, address: OTHER_TOKEN }),
        generated({ listing: 900, supply: 'circulatingSupply', chainId: 3 }),
      ]

      expect(checkTvsConfigs([project], tokens)).toEqual([])
    })

    it('uses the price id of each value formula', () => {
      const project = withTokens([
        token('X', supply({ since: 500 }), {
          valueForProject: value(escrow({ since: 100 }), 'other-price'),
        }),
      ])
      const tokens = [
        generated({ listing: 100 }),
        generated({ listing: 400, coingeckoId: 'other-price', chainId: 2 }),
      ]

      const [violation] = only(checkTvsConfigs([project], tokens))

      expect(violation.message).toInclude(
        'valueForProject.amount.sinceTimestamp',
      )
    })
  })

  it('needs each price from the token start, not its own leg start', () => {
    const project = withTokens([
      token('X', supply({ since: 500 }), {
        valueForProject: value(escrow({ since: 100 }), 'other-price'),
      }),
    ])
    const tokens = [
      generated({ listing: 300 }),
      generated({ listing: 1, coingeckoId: 'other-price', chainId: 2 }),
    ]

    const [violation] = only(checkTvsConfigs([project], tokens))

    expect(violation.check).toEqual('startsBeforePrice')
    expect(violation.field).toEqual('valueForProject.amount.sinceTimestamp')
    expect(violation.message).toInclude('"price" at 300')
  })

  it('checks the price of a circulating supply id with no market cap entry', () => {
    const project = withTokens([token('X', circulating(100))])
    const tokens = [generated({ listing: 500 })]

    const [violation] = only(checkTvsConfigs([project], tokens))

    expect(violation.check).toEqual('startsBeforePrice')
  })

  it('bounds a price id listed only by a circulating supply token', () => {
    const project = withTokens([token('X', escrow({ since: 100 }))])
    const tokens = [generated({ listing: 500, supply: 'circulatingSupply' })]

    const [violation] = only(checkTvsConfigs([project], tokens))

    expect(violation.check).toEqual('startsBeforePrice')
  })

  it('reports circulating supply before its first market cap', () => {
    const project = withTokens([token('X', circulating(100))])
    const tokens = [generated({ listing: 500, supply: 'circulatingSupply' })]

    const [violation] = only(checkTvsConfigs([project], tokens))

    expect(violation.check).toEqual('startsBeforeMarketCap')
    expect(violation.message).toInclude('Set sinceTimestamp to 500 or later.')
  })

  describe('startsBeforeDeployment', () => {
    it('reports circulating supply before the token starts (Base LAPTOP, 2559c34266)', () => {
      const project = withTokens([token('LAPTOP', circulating(1788912000))])
      const tokens = [
        generated({
          listing: 1788912000,
          deployment: 1788962400,
          supply: 'circulatingSupply',
        }),
      ]

      const [violation] = only(checkTvsConfigs([project], tokens))

      expect(violation.check).toEqual('startsBeforeDeployment')
      expect(violation.field).toEqual('amount.sinceTimestamp')
      expect(violation.message).toInclude('Set sinceTimestamp to 1788962400')
    })

    it('reports a supply read before it answers (Optimism alETH, ddfcb669c7)', () => {
      const project = withTokens([
        token('alETH', supply({ since: 1653955741 })),
      ])
      const tokens = [generated({ listing: 1, deployment: 1663113600 })]

      const [violation] = only(checkTvsConfigs([project], tokens))

      expect(violation.check).toEqual('startsBeforeDeployment')
      expect(violation.message).toInclude('Set sinceTimestamp to 1663113600')
    })

    it('allows a balance read before deployment, which reads as 0', () => {
      const project = withTokens([token('X', escrow({ since: 100 }))])
      const tokens = [generated({ listing: 1, deployment: 500 })]

      expect(checkTvsConfigs([project], tokens)).toEqual([])
    })
  })

  it('reports a leg that outlives its token entry', () => {
    const project = withTokens([token('X', supply({ since: 100 }))])
    const tokens = [generated({ listing: 1, until: 500 })]

    const [violation] = only(checkTvsConfigs([project], tokens))

    expect(violation.check).toEqual('outlivesToken')
    expect(violation.message).toInclude('amount.untilTimestamp is unset')
  })

  describe('outlivesEscrow', () => {
    it('reports a leg reading an escrow after its cutoff (zkfair)', () => {
      const project = {
        ...withTokens([token('X', escrow({ since: 100 }))]),
        escrows: [projectEscrow(ESCROW_A, 500)],
      }

      const [violation] = only(checkTvsConfigs([project], []))

      expect(violation.check).toEqual('outlivesEscrow')
      expect(violation.message).toInclude('Set untilTimestamp to 500')
    })

    it('reports an aggregate leg once, at its earliest escrow cutoff', () => {
      const both: AmountFormula = {
        type: 'balanceOfEscrows',
        chain: 'chain',
        address: TOKEN,
        escrowAddresses: [ESCROW_A, ESCROW_B],
        decimals: 18,
        sinceTimestamp: UnixTime(100),
      }
      const project = {
        ...withTokens([token('X', both)]),
        escrows: [projectEscrow(ESCROW_A, 700), projectEscrow(ESCROW_B, 500)],
      }

      const [violation] = only(checkTvsConfigs([project], []))

      expect(violation.message).toInclude('Set untilTimestamp to 500')
    })

    it('allows an escrow address that another entry keeps open', () => {
      const project = {
        ...withTokens([token('X', escrow({ since: 100 }))]),
        escrows: [
          projectEscrow(ESCROW_A, 500),
          { ...projectEscrow(ESCROW_A, 500), untilTimestamp: undefined },
        ],
      }

      expect(checkTvsConfigs([project], [])).toEqual([])
    })

    it('allows a leg that ends with the escrow', () => {
      const project = {
        ...withTokens([token('X', escrow({ since: 100, until: 500 }))]),
        escrows: [projectEscrow(ESCROW_A, 500)],
      }

      expect(checkTvsConfigs([project], [])).toEqual([])
    })
  })

  describe('outlivesOnchainLegs', () => {
    it('reports a constant counting after its chain stopped (Forknet, 9da507135a)', () => {
      const max: AmountFormula = {
        type: 'const',
        value: '340282366920938463463374607431768211455',
        decimals: 18,
        sinceTimestamp: UnixTime(1756893611),
      }
      const locked = escrow({ since: 1756893611, until: 1791590400 })
      const project = withTokens([token('ETH', diff(max, locked))])

      const [violation] = only(checkTvsConfigs([project], []))

      expect(violation.check).toEqual('outlivesOnchainLegs')
      expect(violation.message).toInclude(
        'amount.arguments[0].untilTimestamp is unset',
        'Set untilTimestamp to 1791590400 or earlier.',
      )
    })

    it('allows a constant while an onchain leg still runs', () => {
      const premint: AmountFormula = {
        type: 'const',
        value: '1',
        decimals: 18,
        sinceTimestamp: UnixTime(100),
      }
      const project = withTokens([
        token('X', diff(supply({ since: 100 }), premint)),
      ])

      expect(checkTvsConfigs([project], [])).toEqual([])
    })
  })

  describe('archivedChainWithoutCutoff', () => {
    it('reports an archived chain that TVS still reads (Form, 4cf3bfa5d2)', () => {
      const form: TvsCheckProject = {
        ...withTokens([token('X', supply({ since: 100 }))]),
        archivedAt: UnixTime(1765519200),
        chainConfig: { name: 'chain', chainId: CHAIN_ID, apis: [] },
      }

      const [violation] = only(checkTvsConfigs([form], []))

      expect(violation.check).toEqual('archivedChainWithoutCutoff')
      expect(violation.tokenId).toEqual(undefined)
      expect(violation.message).toInclude(
        'chainConfig.untilTimestamp is unset',
        'project/project-X',
      )
    })

    it('allows an archived chain that no open leg reads', () => {
      const archived: TvsCheckProject = {
        ...withTokens([token('X', supply({ since: 100, until: 200 }))]),
        archivedAt: UnixTime(300),
        chainConfig: { name: 'chain', chainId: CHAIN_ID, apis: [] },
      }

      expect(checkTvsConfigs([archived], [])).toEqual([])
    })
  })

  describe('countedTwice', () => {
    it('reports one escrow counted by two tokens (Arbitrum sUSDS, ab57b9c3ab)', () => {
      const project = withTokens([
        token(
          'sUSDS-1',
          sum(
            escrow({ since: 100 }),
            escrow({ since: 100, escrowAddress: ESCROW_B }),
          ),
        ),
        token('sUSDS-2', escrow({ since: 100, escrowAddress: ESCROW_B })),
      ])

      const [violation] = only(checkTvsConfigs([project], []))

      expect(violation.check).toEqual('countedTwice')
      expect(violation.message).toInclude(
        'project project-sUSDS-2: amount counts the balance of chain:',
        'project-sUSDS-1 amount.arguments[1] already counts',
      )
    })

    it('matches an aggregate escrow read against a single one', () => {
      const both: AmountFormula = {
        type: 'balanceOfEscrows',
        chain: 'chain',
        address: TOKEN,
        escrowAddresses: [ESCROW_A, ESCROW_B],
        decimals: 18,
        sinceTimestamp: UnixTime(100),
      }
      const project = withTokens([
        token('A', both),
        token('B', escrow({ since: 100, escrowAddress: ESCROW_B })),
      ])

      expect(only(checkTvsConfigs([project], []))[0].check).toEqual(
        'countedTwice',
      )
    })

    it('allows reads that do not add to the project total', () => {
      const project = withTokens([
        token('minted', supply({ since: 100 })),
        token('backed', diff(escrow({ since: 100 }), supply({ since: 100 }))),
        token('summary', escrow({ since: 100, escrowAddress: ESCROW_B }), {
          valueForSummary: value(supply({ since: 100 }), 'price'),
        }),
      ])

      expect(checkTvsConfigs([project], [])).toEqual([])
    })

    it('allows a preminted token capped in two escrows', () => {
      const premint = (escrowAddress: EthereumAddress) =>
        min(circulating(100), escrow({ since: 100, escrowAddress }))
      const project = withTokens([
        token('X', sum(premint(ESCROW_A), premint(ESCROW_B))),
      ])

      expect(checkTvsConfigs([project], [])).toEqual([])
    })

    it('allows reads whose ranges never meet', () => {
      const project = withTokens([
        token('old', escrow({ since: 100, until: 599 })),
        token('new', escrow({ since: 600 })),
      ])

      expect(checkTvsConfigs([project], [])).toEqual([])
    })
  })
})

describe(getTokenLegs.name, () => {
  it('returns every leg in config order with its path, price and count', () => {
    const minuend = supply({ since: 1 })
    const subtrahend = escrow({ since: 1 })
    const summary = escrow({ since: 1, escrowAddress: ESCROW_B })
    const x = token('X', minuend, {
      valueForProject: diff(value(minuend, 'a'), value(subtrahend, 'b')),
      valueForSummary: value(summary, 'c'),
    })

    expect(
      getTokenLegs(x).map((leg) => [leg.path, leg.priceId, leg.isCounted]),
    ).toEqual([
      ['amount', 'price', false],
      ['valueForProject.arguments[0].amount', 'a', true],
      ['valueForProject.arguments[1].amount', 'b', false],
      ['valueForSummary.amount', 'c', false],
    ])
  })
})

function only(violations: TvsViolation[]): TvsViolation[] {
  expect(violations.length).toEqual(1)
  return violations
}

// The chain maps generated.json entries of CHAIN_ID to legs on 'chain'.
function withTokens(tokens: TvsToken[]): TvsCheckProject {
  return {
    id: ProjectId('project'),
    chainConfig: { name: 'chain', chainId: CHAIN_ID, apis: [] },
    tvsConfig: tokens,
  }
}

function token(
  symbol: string,
  amount: TvsToken['amount'],
  overrides: Partial<TvsToken> = {},
): TvsToken {
  return {
    mode: 'custom',
    id: TokenId(`project-${symbol}`),
    priceId: 'price',
    symbol,
    name: symbol,
    amount,
    category: 'other',
    source: 'canonical',
    isAssociated: false,
    ...overrides,
  }
}

function supply(range: { since: number; until?: number }): AmountFormula {
  return {
    type: 'totalSupply',
    chain: 'chain',
    address: TOKEN,
    decimals: 18,
    sinceTimestamp: UnixTime(range.since),
    untilTimestamp:
      range.until === undefined ? undefined : UnixTime(range.until),
  }
}

function circulating(since: number): AmountFormula {
  return {
    type: 'circulatingSupply',
    apiId: 'price',
    decimals: 18,
    sinceTimestamp: UnixTime(since),
    address: TOKEN,
    chain: 'chain',
  }
}

function escrow(options: {
  since: number
  until?: number
  escrowAddress?: EthereumAddress
}): BalanceOfEscrowAmountFormula {
  return {
    type: 'balanceOfEscrow',
    chain: 'chain',
    address: TOKEN,
    escrowAddress: options.escrowAddress ?? ESCROW_A,
    decimals: 18,
    sinceTimestamp: UnixTime(options.since),
    untilTimestamp:
      options.until === undefined ? undefined : UnixTime(options.until),
  }
}

function projectEscrow(address: EthereumAddress, until: number): ProjectEscrow {
  return {
    chain: 'chain',
    address,
    sinceTimestamp: UnixTime(1),
    untilTimestamp: UnixTime(until),
    tokens: '*',
  }
}

function generated(options: {
  listing: number
  deployment?: number
  until?: number
  coingeckoId?: string
  supply?: 'totalSupply' | 'circulatingSupply'
  chainId?: number
  address?: EthereumAddress
}): GeneratedToken {
  return GeneratedToken.parse({
    name: 'Token',
    coingeckoId: options.coingeckoId ?? 'price',
    address: options.address ?? TOKEN,
    symbol: 'TKN',
    decimals: 18,
    deploymentTimestamp: options.deployment ?? 1,
    coingeckoListingTimestamp: options.listing,
    untilTimestamp: options.until,
    category: 'other',
    chainId: options.chainId ?? CHAIN_ID,
    source: 'canonical',
    supply: options.supply ?? 'totalSupply',
  })
}

function value(amount: AmountFormula, priceId: string): ValueFormula {
  return { type: 'value', amount, priceId }
}

function sum(...args: Formula[]): CalculationFormula {
  return { type: 'calculation', operator: 'sum', arguments: args }
}

function min(...args: Formula[]): CalculationFormula {
  return { type: 'calculation', operator: 'min', arguments: args }
}

function diff(...args: Formula[]): CalculationFormula {
  return { type: 'calculation', operator: 'diff', arguments: args }
}
