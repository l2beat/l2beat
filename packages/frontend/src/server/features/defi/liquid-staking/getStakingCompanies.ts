import {
  STAKING_COMPANIES,
  type StakingCompaniesSnapshot,
} from '@l2beat/config/build/liquid-staking/stakingCompanies'
import type { LiquidStakingStatsEntry } from './getLiquidStakingEntries'

/** The largest stakers outside the protocols the page lists. */
export interface StakingCompanies {
  /** Unix seconds the attribution data runs to. */
  timestamp: number
  /** The largest first. */
  companies: StakingCompanyShare[]
}

export interface StakingCompanyShare {
  id: string
  name: string
  /** What it is, such as "exchange" or "treasury company". */
  kind: string
  eth: number
  /** Of all ETH staked on Ethereum. */
  stakedEthShare: number
  /** Its token the bar shows on its own, left out of this share. */
  withoutToken?: string
}

/** Below this part of all staked ETH, a company stays with the other stakers. */
const MIN_SHARE = 0.005
/** Tokens the bar sizes on their own, by the company that issues them. */
const TOKENS_BY_ISSUER: Record<string, string> = {
  coinbase: 'cbeth',
  binance: 'wbeth',
}

type TokenEntry = Pick<
  LiquidStakingStatsEntry,
  'id' | 'name' | 'shortName' | 'stakedEthShare' | 'operators'
>

/**
 * The companies large enough to draw, without the ETH behind a token of theirs
 * that the bar already shows, so no stake is counted twice.
 */
export function getStakingCompanies(
  entries: TokenEntry[],
  snapshot: StakingCompaniesSnapshot = STAKING_COMPANIES,
): StakingCompanies | undefined {
  if (snapshot.totalEth === 0) return undefined
  const companies = snapshot.companies
    .flatMap((company) => {
      const token = entries.find(
        (entry) => entry.id === TOKENS_BY_ISSUER[company.id],
      )
      // A token sized by its own validators would already be outside this
      // company's attributed stake.
      const tokenShare =
        token && !token.operators ? (token.stakedEthShare?.value ?? 0) : 0
      const share = company.eth / snapshot.totalEth - tokenShare
      if (share < MIN_SHARE) return []
      return [
        {
          id: company.id,
          name: company.name,
          kind: company.kind.replaceAll('_', ' '),
          eth: share * snapshot.totalEth,
          stakedEthShare: share,
          ...(token &&
            tokenShare > 0 && { withoutToken: token.shortName ?? token.name }),
        },
      ]
    })
    .sort((a, b) => b.stakedEthShare - a.stakedEthShare)
  return { timestamp: snapshot.timestamp, companies }
}
