import { assert, ProjectId, TokenId } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getProjects } from '../processing/getProjects'
import generated from '../tokens/generated.json'
import { GeneratedToken } from '../tokens/types'
import {
  type AmountFormula,
  BalanceOfEscrowsAmountFormulaSchema,
  type Formula,
  isAmountFormula,
  isOnchainAmountFormula,
  ProjectTvsConfigSchema,
} from '../types'
import { checkTvsConfigs } from '../utils/tvsConfigChecks'

type FormulaTest = (formula: Formula) => void

describe('tvs', () => {
  const allProjects = getProjects()
  const projects = allProjects.filter((p) => p.tvsConfig)
  const chainSinceTimestamps = new Map(
    allProjects
      .filter((p) => p.chainConfig)
      .map((c) => [c.chainConfig!.name, c.chainConfig!.sinceTimestamp]),
  )
  const chainUntilTimestamps = new Map(
    allProjects
      .filter((p) => p.chainConfig?.untilTimestamp)
      .map((c) => [c.chainConfig!.name, c.chainConfig!.untilTimestamp!]),
  )
  const supportedChains = new Set(chainSinceTimestamps.keys())

  it('throws when token config has wrong schema', () => {
    const mockTvsConfig = {
      projectId: ProjectId('project'),
      tokens: [
        {
          mode: 'auto',
          id: TokenId('token-1'),
          priceId: 'price-id',
          symbol: 'TKN',
          name: 'Token',
          amount: {
            type: 'totalSupply',
            address: 'wrong-address',
            chain: 'chain',
            decimals: 18,
            sinceTimestamp: 1729881083,
          },
          category: 'wrong-category',
          source: 'canonical',
          isAssociated: false,
        },
      ],
    }

    expect(() => ProjectTvsConfigSchema.parse(mockTvsConfig)).toThrow()
  })

  it('requires aggregate escrow addresses to be non-empty and unique', () => {
    const formula = {
      type: 'balanceOfEscrows' as const,
      chain: 'arbitrum',
      sinceTimestamp: 1729881083,
      address: '0x1111111111111111111111111111111111111111',
      decimals: 18,
      escrowAddresses: [] as string[],
    }

    expect(() => BalanceOfEscrowsAmountFormulaSchema.parse(formula)).toThrow()
    formula.escrowAddresses = [
      '0x2222222222222222222222222222222222222222',
      '0x2222222222222222222222222222222222222222',
    ]
    expect(() => BalanceOfEscrowsAmountFormulaSchema.parse(formula)).toThrow()
  })

  for (const project of projects) {
    it(`project ${project.id} has correct tvs config`, () => {
      const tokenIds = new Set<string>()
      for (const token of project.tvsConfig!) {
        // token has unique id within the project
        assert(
          tokenIds.has(token.id) === false,
          `Duplicated token id: ${token.id}`,
        )
        tokenIds.add(token.id)

        // if untilTimestamp defined then > sinceTimestamp
        const untilLaterThanSince: FormulaTest = (formula) => {
          if (
            formula.type !== 'calculation' &&
            formula.type !== 'value' &&
            formula.untilTimestamp
          ) {
            assert(
              formula.sinceTimestamp < formula.untilTimestamp,
              `Wrong untilTimestamp for token ${token.id}`,
            )
          }
        }

        // if amount is CalculationFormula it can't include ValueFormula as argument
        const noValueFormula: FormulaTest = (formula) => {
          if (formula.type === 'calculation') {
            for (const arg of formula.arguments) {
              assert(
                arg.type !== 'value',
                `Value formula included in amount for token ${token.id}`,
              )
            }
          }
        }

        // CalculationFormula have at least two arguments. A diff may have
        // more: ValueService subtracts every argument after the first.
        const hasCorrectNumberOfArguments: FormulaTest = (formula) => {
          if (formula.type === 'calculation') {
            assert(
              formula.arguments.length > 1,
              `Wrong number of arguments for token ${token.id}`,
            )
          }
        }

        // do not mix Amount and Value formulas in one calculation
        const noMixedArguments: FormulaTest = (formula) => {
          if (formula.type === 'calculation') {
            const hasValue = formula.arguments.some(
              (arg) => arg.type === 'value',
            )
            const hasAmount = formula.arguments.some((arg) =>
              isAmountFormula(arg),
            )

            assert(
              (hasValue && hasAmount) === false,
              `Mixed arguments in formula for token ${token.id}`,
            )
          }
        }

        const chainIsSupported: FormulaTest = (formula) => {
          if (isOnchainAmountFormula(formula)) {
            assert(
              supportedChains.has(formula.chain),
              `Unsupported chain ${formula.chain} configured for ${token.id}`,
            )
          }
        }

        // each onchain leg's sinceTimestamp must be >= its chain's sinceTimestamp,
        // otherwise the TokenValueIndexer asks for amounts the OnchainAmountIndexer
        // never stored
        const sinceAfterChainGenesis: FormulaTest = (formula) => {
          if (isOnchainAmountFormula(formula)) {
            const chainSince = chainSinceTimestamps.get(formula.chain)
            if (chainSince !== undefined) {
              assert(
                formula.sinceTimestamp >= chainSince,
                `sinceTimestamp ${formula.sinceTimestamp} on chain ${formula.chain} predates chain.sinceTimestamp ${chainSince} for token ${token.id}`,
              )
            }
          }
        }

        // chain.untilTimestamp (set when a project is archived) is not applied
        // at runtime, so an onchain leg without its own cutoff keeps polling
        // the stopped chain's RPC forever, and a circulatingSupply leg keeps
        // counting the token on a chain that no longer exists. Regenerate
        // tvs.json after archiving.
        const untilBeforeChainCutoff: FormulaTest = (formula) => {
          if (
            isOnchainAmountFormula(formula) ||
            formula.type === 'circulatingSupply'
          ) {
            const chainUntil = chainUntilTimestamps.get(formula.chain)
            if (chainUntil !== undefined) {
              assert(
                formula.untilTimestamp !== undefined &&
                  formula.untilTimestamp <= chainUntil,
                `Chain ${formula.chain} stopped at ${chainUntil} but token ${token.id} has untilTimestamp ${formula.untilTimestamp}. Run pnpm tvs:generate ${project.id} in packages/backend`,
              )
            }
          }
        }

        // first argument of diff should have the earliest sinceTimestamp
        const diffWithHasCorrectSince: FormulaTest = (formula) => {
          if (formula.type === 'calculation' && formula.operator === 'diff') {
            const firstSince = getFormulaSinceTimestamp(formula.arguments[0])
            for (const arg of formula.arguments) {
              const since = getFormulaSinceTimestamp(arg)
              assert(
                firstSince <= since,
                `Wrong sinceTimestamp of diff formula for token ${token.id}`,
              )
            }
          }
        }

        const commonTests = [
          untilLaterThanSince,
          hasCorrectNumberOfArguments,
          noMixedArguments,
          chainIsSupported,
          sinceAfterChainGenesis,
          untilBeforeChainCutoff,
          diffWithHasCorrectSince,
        ]

        testRecursive(token.amount, [noValueFormula, ...commonTests])
        testRecursive(token.valueForProject, [...commonTests])
        testRecursive(token.valueForSummary, [...commonTests])
      }
    })
  }
})

describe('tvs incident checks on current config', () => {
  it('finds no TVS data incident in current config', () => {
    const violations = checkTvsConfigs(
      getProjects(),
      generated.tokens.map((token) => GeneratedToken.parse(token)),
    )
    expect(violations.map((violation) => violation.message)).toEqual([])
  })
})

function testRecursive(
  formula: Formula | undefined,
  tests: ((formula: Formula) => void)[],
) {
  if (!formula) {
    return
  }

  for (const test of tests) {
    test(formula)
  }

  if (formula.type === 'value') {
    testRecursive(formula.amount, tests)
  }
  if (formula.type === 'calculation') {
    for (const arg of formula.arguments) {
      testRecursive(arg, tests)
    }
  }
}

function getFormulaSinceTimestamp(formula: Formula): number {
  let sinceTimestamp = Number.POSITIVE_INFINITY

  const getFormulaSinceTimestampRecursive = (formula: Formula) => {
    if (isAmountFormula(formula)) {
      sinceTimestamp = Math.min(
        sinceTimestamp,
        (formula as AmountFormula).sinceTimestamp,
      )
    }

    if (formula.type === 'value') {
      sinceTimestamp = Math.min(
        sinceTimestamp,
        (formula.amount as AmountFormula).sinceTimestamp,
      )
    }

    if (formula.type === 'calculation') {
      for (const arg of formula.arguments) {
        getFormulaSinceTimestampRecursive(arg)
      }
    }
  }

  getFormulaSinceTimestampRecursive(formula)

  return sinceTimestamp
}
