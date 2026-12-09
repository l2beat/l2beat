/** What a contract verifies: the curve or scheme behind the precompile call. */
export type CensusPrimitive =
  | 'secp256k1'
  | 'p256'
  | 'bn254'
  | 'kzg'
  | 'bls12381'
  | 'rsa'
  | 'ed25519'

/**
 * What the calling address is at the snapshot block. `no-code` is a contract
 * created and destroyed in one transaction, so nothing is left of it.
 */
export type CensusCallerRole =
  | 'eip7702'
  | 'multisig'
  | 'smart-account'
  | 'contract'
  | 'no-code'

/**
 * Whose key a contract trusts: the users whose assets move, an operator (keys
 * one organization runs), a committee (keys of independent parties), or no key
 * because it verifies a proof.
 */
export type CensusKeyHolder = 'user' | 'operator' | 'committee' | 'proof'

export interface CensusKey {
  /** Empty when the contract is not assessed yet. */
  holders: CensusKeyHolder[]
  /** What the contract checks. */
  why?: string
  /** ETHBEAT project id. */
  project?: string
  /** A transaction that shows the check, for unverified code. */
  tx?: string
}

export interface CensusUpgradeability {
  /** Whether the contract's code can change. Missing when not assessed yet. */
  upgradeable?: boolean
  /** How we know, in one sentence. */
  basis?: string
  /** A transaction that changed the code. */
  tx?: string
}

export interface CensusContract {
  address: string
  /** Our name for it, else the verified source's (the implementation's for a proxy). */
  name?: string
  primitives: CensusPrimitive[]
  /** Transactions in the window in which this address made a recorded call. */
  transactions: number
  upgradeability: CensusUpgradeability
  key: CensusKey
  /** Filled in for the page from `key.project`. */
  projectLink?: { name: string; href: string }
}

export interface CensusDay {
  /** UTC date, e.g. "2026-12-04". */
  date: string
  transactions: number
  withPreQuantum: number
}

export interface CensusSnapshot {
  /** UTC date the snapshot was built. */
  generatedAt: string
  coverage: {
    fromBlock: number
    toBlock: number
    fromTimestamp: number
    toTimestamp: number
    /** The window the scan is filling; `complete` once it is all scanned. */
    targetDays: number
    complete: boolean
  }
  transactions: {
    total: number
    /** Transactions with at least one recorded call that did not revert. */
    withPreQuantum: number
  }
  primitives: { id: CensusPrimitive; transactions: number; callers: number }[]
  callerRoles: {
    role: CensusCallerRole
    callers: number
    transactions: number
  }[]
  /** One row per UTC day the scan covers in full, oldest first. */
  daily: CensusDay[]
  topContracts: CensusContract[]
  /** Code that EIP-7702 accounts delegate to, by number of accounts. */
  topDelegates: {
    address: string
    name?: string
    accounts: number
    transactions: number
  }[]
}

export const EXPOSURE_CATEGORIES = [
  'sent',
  'delegated',
  'bunkerMode',
  'contracts',
] as const
export type ExposureCategory = (typeof EXPOSURE_CATEGORIES)[number]

/** Accounts and the ETH they hold at one block, by whether a key is onchain. */
export interface ExposureSnapshot {
  /** UTC date the snapshot was built. */
  measuredAt: string
  block: number
  timestamp: number
  /** No code, nonce above zero: has sent a transaction. */
  sent: { accounts: number; ether: number }
  /** EIP-7702 delegated: has signed an authorization. */
  delegated: { accounts: number; ether: number }
  /** Bunker mode: no code, nonce zero, so no signature onchain yet. */
  bunkerMode: { accounts: number; ether: number }
  /** Every other account with code, except the beacon deposit contract. */
  contracts: { accounts: number; ether: number }
}
