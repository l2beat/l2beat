import type { NetworkStaking } from '../ethereum/staking/getNetworkStaking'

/** One UTC day. Amounts are in ETH. */
export interface EthSupplyDay {
  timestamp: number
  /** At the start of the day */
  supplyAtStart: number
  /** Net consensus-layer issuance: validator rewards less penalties */
  issuance: number
  /** EIP-1559 base fees and EIP-4844 blob fees */
  burn: number
  /** At the start of the day */
  ethPriceUsd: number | null
}

/** The day with the highest value in a series. */
export interface EthSupplyRecordDay {
  timestamp: number
  value: number
  /** The series' first day */
  since: number
}

/** The known supply the series is walked from. */
export interface EthSupplyAnchor {
  /** The supply is at the start of this day */
  timestamp: number
  totalSupply: number
  source: { name: string; url: string }
}

export interface EthSupplyStaking extends NetworkStaking {
  /** At the ETH price as the snapshot's day starts */
  ethStakedUsd: number | null
}

export interface EthSupplyOverview {
  /** Consecutive days, oldest first */
  days: EthSupplyDay[]
  /** The last day is further behind than the indexers' usual lag */
  isStale: boolean
  anchor: EthSupplyAnchor
  records: {
    mostBurned: EthSupplyRecordDay | undefined
    mostIssued: EthSupplyRecordDay | undefined
  }
  staking: EthSupplyStaking | undefined
}
