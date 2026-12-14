import type { EthereumStakingCompaniesDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import type { LiquidStakingStatsEntry } from './getLiquidStakingEntries'
import { PREVIEW_STAKING_COMPANIES_SNAPSHOT } from './previewStakingCompaniesSnapshot'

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
  /** In ETH, at the dataset's own total, its token's ETH included. */
  eth: number
  /**
   * Of `eth`, the part that only stake attributed by a heuristic adds, such
   * as graffiti, relay registrations or exchange withdrawal addresses.
   */
  inferredEth: number
  /** Of all ETH staked on Ethereum, its token's ETH included. */
  stakedEthShare: number
  /**
   * Of all ETH staked, the part outside its token: what it holds of the
   * other stakers.
   */
  outsideTokenShare: number
  /** Its token the page lists on its own, part of `eth`. */
  token?: StakingCompanyToken
}

export interface StakingCompanyToken {
  name: string
  /** In ETH, at the dataset's own total. */
  eth: number
  /** Of all ETH staked on Ethereum. */
  stakedEthShare: number
}

/** Below this part of all staked ETH, a company stays with the other stakers. */
const MIN_SHARE = 0.005
/** Older data is hidden: the stake moves too much to show it as current. */
const MAX_AGE = 7 * UnixTime.DAY
/**
 * Protocols are listed by their tokens, or left with the other stakers when
 * not listed; either way they are not a company.
 */
const PROTOCOL_KINDS = new Set([
  'protocol',
  'liquid_staking_protocol',
  'liquid_restaking_protocol',
  'liquid_staking',
  'liquid_restaking',
])
/** Tokens the page lists on their own, by the company that issues them. */
const TOKENS_BY_ISSUER: Record<string, string> = {
  coinbase: 'cbeth',
  binance: 'wbeth',
}

export type StakingCompaniesEntry = Pick<
  LiquidStakingStatsEntry,
  'id' | 'name' | 'shortName' | 'stakedEthShare'
>

/** From the latest daily snapshot; none when there is none or it is stale. */
export function getStakingCompanies(
  entries: StakingCompaniesEntry[],
): Promise<StakingCompanies | undefined> {
  if (env.MOCK) {
    return Promise.resolve(
      toStakingCompanies(getMockSnapshot(), entries, UnixTime.now()),
    )
  }
  // PREVIEW ONLY: a fixed real snapshot, read as of its own time so the
  // seven-day limit does not hide it while researchers review the preview.
  const snapshot = PREVIEW_STAKING_COMPANIES_SNAPSHOT
  return Promise.resolve(
    toStakingCompanies(snapshot, entries, snapshot.epochTimestamp),
  )
}

/**
 * The companies large enough to show, each with the ETH behind a token of
 * theirs that the page already lists, kept apart so it is not counted twice.
 */
export function toStakingCompanies(
  snapshot: EthereumStakingCompaniesDailyRecord | undefined,
  entries: StakingCompaniesEntry[],
  now: number,
): StakingCompanies | undefined {
  if (
    !snapshot ||
    snapshot.totalEth <= 0 ||
    now - snapshot.epochTimestamp > MAX_AGE
  ) {
    return undefined
  }
  const companies = snapshot.companies
    .flatMap((company): StakingCompanyShare[] => {
      // Without a kind it may be a protocol the page lists, counted twice.
      if (!company.kind || PROTOCOL_KINDS.has(company.kind)) return []
      const tokenId = TOKENS_BY_ISSUER[company.id]
      const token = entries.find((entry) => entry.id === tokenId)
      const tokenShare = token ? token.stakedEthShare?.value : 0
      // Without the token's share, the part outside it is unknown.
      if (tokenShare === undefined) return []
      const tokenEth = tokenShare * snapshot.totalEth
      // The token's ETH and the traced stake overlap: the larger counts.
      const eth = Math.max(company.eth + company.inferredEth, tokenEth)
      const share = eth / snapshot.totalEth
      if (share < MIN_SHARE) return []
      return [
        {
          id: company.id,
          name: company.name,
          kind: company.kind.replaceAll('_', ' '),
          eth,
          inferredEth: eth - Math.max(company.eth, tokenEth),
          stakedEthShare: share,
          outsideTokenShare: (eth - tokenEth) / snapshot.totalEth,
          ...(token &&
            tokenShare > 0 && {
              token: {
                name: token.shortName ?? token.name,
                eth: tokenEth,
                stakedEthShare: tokenShare,
              },
            }),
        },
      ]
    })
    .sort((a, b) => b.stakedEthShare - a.stakedEthShare)
  if (companies.length === 0) return undefined
  return { timestamp: snapshot.epochTimestamp, companies }
}

function getMockSnapshot(): EthereumStakingCompaniesDailyRecord {
  const epochTimestamp = UnixTime(
    UnixTime.toStartOf(UnixTime.now(), 'day') - 12 * UnixTime.HOUR,
  )
  const company = (
    id: string,
    name: string,
    kind: string,
    eth: number,
    inferredEth = 0,
  ) => ({
    id,
    name,
    kind,
    eth,
    validators: Math.round(eth / 32),
    inferredEth,
    inferredValidators: Math.round(inferredEth / 32),
  })
  return {
    timestamp: UnixTime.toStartOf(epochTimestamp, 'day'),
    epoch: 493_425,
    epochTimestamp,
    totalEth: 34_000_000,
    attributedEth: 13_000_000,
    companies: [
      company('bitmine', 'BitMine', 'treasury_company', 4_120_000),
      company('coinbase', 'Coinbase', 'exchange', 2_980_000, 660_000),
      company('figment', 'Figment', 'staking_provider', 330_000, 1_540_000),
      // Attributed by heuristics only, as with the real data.
      company('kraken', 'Kraken', 'exchange', 0, 1_250_000),
      // Below its mock wBETH (1M ETH), as with the real data.
      company('binance', 'Binance', 'exchange', 760_000),
      company('everstake', 'Everstake', 'staking_provider', 417_000, 320_000),
      company('okx', 'OKX', 'exchange', 627_000),
      company(
        'liquid-collective',
        'Liquid Collective',
        'liquid_staking_protocol',
        212_000,
      ),
      company('gemini', 'Gemini', 'exchange', 180_000),
      company('kiln', 'Kiln', 'staking_provider', 145_000),
    ],
  }
}
