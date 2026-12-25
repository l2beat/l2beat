import type {
  ProjectLiquidStakingContracts,
  ProjectLiquidStakingMarketQuote,
} from '@l2beat/config'
import type { ProjectId, UnixTime } from '@l2beat/shared-pure'

export interface LiquidStakingProjectConfig {
  configurationId: string
  projectId: ProjectId
  sinceTimestamp: UnixTime
  contracts: ProjectLiquidStakingContracts
  marketQuotes: ProjectLiquidStakingMarketQuote[]
}

export interface LiquidStakingConfig {
  sinceTimestamp: UnixTime
  projects: LiquidStakingProjectConfig[]
}

/** Finds the last Ethereum block at or before a timestamp. */
export interface EthereumBlockFinder {
  getBlockNumberAtOrBefore(timestamp: UnixTime): Promise<number>
}

export interface SharedBlockFinder extends EthereumBlockFinder {
  /** Lets lookups of these hours take the block a past snapshot stored. */
  reuseStoredBlocks(from: UnixTime, to: UnixTime): void
}
