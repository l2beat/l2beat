import type { TvsToken } from '@l2beat/config'
import { env } from '~/env'
import { getInteropTokenUrl } from '~/pages/interop/utils/getInteropTokenUrl'
import { getTokenDb } from '~/server/tokenDb'

export interface EscrowToken {
  symbol: string
  chain: string
  address: string
  escrowAddress: string
}

const CATEGORY_ORDER = ['ether', 'stablecoin', 'btc']

/**
 * The tokens TVS counts in each escrow, read from the project's TVS config.
 * Escrow balances often sit inside a `calculation` (e.g. a sum over two
 * escrows), so the formula is walked. Ether, stablecoins and BTC come first:
 * a capped list of icons should show the tokens people look for.
 */
export function getEscrowTokens(tvsConfig: TvsToken[] | undefined) {
  const result: EscrowToken[] = []
  const ranked = [...(tvsConfig ?? [])].sort(
    (a, b) => rank(a.category) - rank(b.category),
  )
  for (const token of ranked) {
    visit(token.amount, (formula) => {
      result.push({
        symbol: token.displaySymbol ?? token.symbol,
        chain: formula.chain,
        address: formula.address.toString(),
        escrowAddress: formula.escrowAddress.toString(),
      })
    })
  }
  return result
}

function rank(category: string) {
  const i = CATEGORY_ORDER.indexOf(category)
  return i === -1 ? CATEGORY_ORDER.length : i
}

type Formula = TvsToken['amount']
type EscrowFormula = Extract<Formula, { type: 'balanceOfEscrow' }>

function visit(formula: unknown, onEscrow: (f: EscrowFormula) => void) {
  if (typeof formula !== 'object' || formula === null) return
  const f = formula as { type?: string; arguments?: unknown[] }
  if (f.type === 'balanceOfEscrow') {
    onEscrow(formula as EscrowFormula)
  } else if (f.type === 'calculation') {
    for (const argument of f.arguments ?? []) visit(argument, onEscrow)
  }
}

export function escrowTokenKey(
  chain: string,
  escrowAddress: string,
  symbol: string,
) {
  return `${chain}:${escrowAddress.toLowerCase()}:${symbol}`
}

/**
 * Token page links for the tokens held in escrows, keyed by
 * `escrowTokenKey`. Empty on mock data: the token database is not mocked.
 */
export async function getEscrowTokenLinks(
  tvsConfig: TvsToken[] | undefined,
): Promise<Map<string, string>> {
  const tokens = getEscrowTokens(tvsConfig)
  if (env.MOCK || tokens.length === 0) return new Map()

  const rows = await getTokenDb().deployedToken.getByChainAndAddress(
    tokens.map((t) => ({ chain: t.chain, address: t.address })),
  )
  const byAddress = new Map<string, string>()
  for (const { deployedToken, abstractToken } of rows) {
    const href = abstractToken && getInteropTokenUrl(abstractToken)
    if (href) {
      byAddress.set(
        `${deployedToken.chain}:${deployedToken.address.toLowerCase()}`,
        href,
      )
    }
  }

  const result = new Map<string, string>()
  for (const t of tokens) {
    const href = byAddress.get(`${t.chain}:${t.address.toLowerCase()}`)
    if (href)
      result.set(escrowTokenKey(t.chain, t.escrowAddress, t.symbol), href)
  }
  return result
}
