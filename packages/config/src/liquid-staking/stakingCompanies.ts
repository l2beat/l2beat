import snapshot from './stakingCompanies.json'

/**
 * The organisations that stake the most ETH outside the protocols whose
 * validators we read ourselves, from the Stakalytics attributed validator set
 * by `pnpm --filter @l2beat/config liquid-staking:companies`.
 */
export interface StakingCompaniesSnapshot {
  /** Who attributed the validators, credited as its licence asks. */
  source: string
  licence: string
  /** The beacon epoch the data runs to. */
  epoch: number
  /** Unix seconds of that epoch. */
  timestamp: number
  /** Effective balance of every active validator in the data, in ETH. */
  totalEth: number
  validators: number
  /** The largest first. */
  companies: StakingCompany[]
}

export interface StakingCompany {
  /** The dataset's organisation id. */
  id: string
  name: string
  /** The dataset's kind, such as exchange or treasury_company. */
  kind: string
  /**
   * Effective balance of the validators attributed to it from contracts or
   * recorded evidence, in ETH. Stake attributed by a heuristic is left out,
   * so this is a floor.
   */
  eth: number
  validators: number
}

export const STAKING_COMPANIES = snapshot as StakingCompaniesSnapshot
