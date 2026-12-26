import { TOKENS_TABLE_FLOWS_LIMIT } from '../consts'
import type {
  TokenData,
  TokenDataWithoutFlows,
  TokenFlowData,
  TopTokenData,
} from '../types'
import { getTopItems, type TopItems } from './getTopItems'

/*
 * A busy token has hundreds of flows, so sending them all would make them most
 * of an answer. These helpers cut them to what is shown. Flows come sorted by
 * volume, so the first ones are the busiest.
 */

export function withTableFlows<T extends { flows: TokenFlowData[] }>(
  token: T,
): T {
  return { ...token, flows: token.flows.slice(0, TOKENS_TABLE_FLOWS_LIMIT) }
}

export function withoutFlows({
  flows: _,
  ...token
}: TokenData): TokenDataWithoutFlows {
  return token
}

export function getTopTokens(
  tokens: TokenData[],
  limit: number,
): TopItems<TopTokenData> {
  const { items, remainingCount } = getTopItems(tokens, limit)
  return { items: items.map(withBusiestFlow), remainingCount }
}

export function getTopTokensWithoutFlows(
  tokens: TokenData[],
  limit: number,
): TopItems<TokenDataWithoutFlows> {
  const { items, remainingCount } = getTopItems(tokens, limit)
  return { items: items.map(withoutFlows), remainingCount }
}

function withBusiestFlow(token: TokenData): TopTokenData {
  const [busiest] = token.flows
  return { ...token, flows: busiest ? [busiest] : [] }
}
