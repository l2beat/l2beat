import { assert, UnixTime } from '@l2beat/shared-pure'
import type { GeneratedToken } from '../tokens/types'
import {
  type AmountFormula,
  type BaseProject,
  type Formula,
  isOnchainAmountFormula,
  type TvsToken,
} from '../types'
import { getEscrowAddresses } from './tvsFormulas'

/**
 * Offline checks for the TVS data incidents that kept recurring: a token
 * starting before its price, market cap or readable supply exists (a spike or
 * a stuck indexer), a leg counting past a cutoff, and one amount counted twice
 * in a project. They read only config: the tvs.json files, project configs and
 * tokens/generated.json, which records each token's deployment and first
 * CoinGecko price when it is generated.
 */
export function checkTvsConfigs(
  projects: TvsCheckProject[],
  generatedTokens: GeneratedToken[],
): TvsViolation[] {
  const index = buildIndex(projects, generatedTokens)
  const violations: TvsViolation[] = []

  for (const project of projects) {
    if (project.tvsConfig === undefined) {
      continue
    }
    const ownEscrows = getEscrowCutoffs(project)
    const countedLegs: CountedLeg[] = []
    for (const token of project.tvsConfig) {
      const legs = getTokenLegs(token)
      for (const leg of legs) {
        const location = { projectId: project.id, tokenId: token.id, leg }
        violations.push(...checkLegStart(location, index))
        violations.push(...checkLegEnd(location, index, ownEscrows))
        if (leg.isCounted) {
          countedLegs.push({ tokenId: token.id, leg })
        }
      }
      violations.push(
        ...checkPricesFromTokenStart(project.id, token, legs, index),
      )
      violations.push(...checkConstantsOutliveChains(project.id, token, legs))
    }
    violations.push(...checkCountedTwice(project.id, countedLegs))
  }
  violations.push(...checkArchivedChainsHaveCutoff(projects))
  return violations
}

export type TvsCheckProject = Pick<
  BaseProject,
  'id' | 'archivedAt' | 'chainConfig' | 'escrows' | 'tvsConfig'
>

export type TvsCheckName =
  | 'startsBeforePrice'
  | 'startsBeforeMarketCap'
  | 'startsBeforeDeployment'
  | 'outlivesToken'
  | 'outlivesEscrow'
  | 'outlivesOnchainLegs'
  | 'archivedChainWithoutCutoff'
  | 'countedTwice'

export interface TvsViolation {
  check: TvsCheckName
  projectId: string
  /** Undefined when the fix is on the project config, not on a token. */
  tokenId: string | undefined
  /** The field to fix, e.g. `amount.arguments[1].untilTimestamp`. */
  field: string
  /** The field's current value, undefined when unset or not a timestamp. */
  value: number | undefined
  message: string
}

/** An amount formula of a token, with where it sits and how it is priced. */
export interface TokenLeg {
  /** JSON path inside the token, e.g. `amount.arguments[1]`. */
  path: string
  formula: AmountFormula
  priceId: string
  /** Whether it adds to the project total: not a diff subtrahend, not a
   * min/max argument (a cap or floor), and not an amount replaced by
   * valueForProject or a valueForSummary leg. */
  isCounted: boolean
}

interface CheckIndex {
  /** First CoinGecko price per price id, from tokens priced by it. */
  firstPrice: Map<string, UnixTime>
  /** First point with a price and market cap, per circulatingSupply id. */
  firstMarketCap: Map<string, UnixTime>
  /** Keyed by `chain:lowercase address`. */
  tokens: Map<string, GeneratedToken>
}

interface LegLocation {
  projectId: string
  tokenId: string
  leg: TokenLeg
}

interface CountedLeg {
  tokenId: string
  leg: TokenLeg
}

interface StackEntry {
  formula: Formula
  path: string
  priceId: string
  isCounted: boolean
}

/** Every amount formula of a token, depth first, in config order. */
export function getTokenLegs(token: TvsToken): TokenLeg[] {
  const legs: TokenLeg[] = []
  const stack: StackEntry[] = []
  const roots: [Formula | undefined, string, boolean][] = [
    [token.valueForSummary, 'valueForSummary', false],
    [token.valueForProject, 'valueForProject', true],
    [token.amount, 'amount', token.valueForProject === undefined],
  ]
  for (const [formula, path, isCounted] of roots) {
    if (formula !== undefined) {
      stack.push({ formula, path, priceId: token.priceId, isCounted })
    }
  }

  while (stack.length > 0) {
    const entry = stack.pop()
    assert(entry !== undefined, 'Stack checked non-empty')
    const { formula, path } = entry
    if (formula.type === 'value') {
      stack.push({
        ...entry,
        formula: formula.amount,
        path: `${path}.amount`,
        priceId: formula.priceId,
      })
    } else if (formula.type === 'calculation') {
      assert(formula.arguments.length > 0, `Empty calculation at ${path}`)
      for (let i = formula.arguments.length - 1; i >= 0; i--) {
        // tvs:generate sums a preminted token's min(circulatingSupply,
        // escrow) per escrow, so a min argument repeats without adding.
        const isAdded =
          formula.operator === 'sum' || (formula.operator === 'diff' && i === 0)
        stack.push({
          formula: formula.arguments[i],
          path: `${path}.arguments[${i}]`,
          priceId: entry.priceId,
          isCounted: entry.isCounted && isAdded,
        })
      }
    } else {
      legs.push({ ...entry, formula })
    }
  }
  return legs
}

function buildIndex(
  projects: TvsCheckProject[],
  generatedTokens: GeneratedToken[],
): CheckIndex {
  const chainNames = new Map<number, string>()
  for (const project of projects) {
    const chain = project.chainConfig
    // The first chain per id wins, as in getGeneratedTokenList.
    if (chain?.chainId !== undefined && !chainNames.has(chain.chainId)) {
      chainNames.set(chain.chainId, chain.name)
    }
  }

  const index: CheckIndex = {
    firstPrice: new Map(),
    firstMarketCap: new Map(),
    tokens: new Map(),
  }
  for (const token of generatedTokens) {
    // A circulatingSupply token's listing is its first market cap. Its price
    // can start earlier, but generated.json records no earlier time, so for
    // an id listed only that way the market cap stands in for the first
    // price. That can flag a leg that does have a price: start it at the
    // market cap, or record the price start when the token is generated.
    keepEarliest(index.firstPrice, token)
    if (token.supply === 'circulatingSupply') {
      keepEarliest(index.firstMarketCap, token)
    }

    const chain = chainNames.get(token.chainId)
    if (chain !== undefined && token.address !== undefined) {
      const key = tokenKey(chain, token.address)
      assert(!index.tokens.has(key), `Duplicate generated token ${key}`)
      index.tokens.set(key, token)
    }
  }
  return index
}

/** Entries of one id generated in different years can disagree. The
 * earliest is the claim with the fewest false alarms. */
function keepEarliest(starts: Map<string, UnixTime>, token: GeneratedToken) {
  const known = starts.get(token.coingeckoId)
  if (known === undefined || token.coingeckoListingTimestamp < known) {
    starts.set(token.coingeckoId, token.coingeckoListingTimestamp)
  }
}

/**
 * ValueService prices the token's amount with its priceId, and every value
 * formula with its own, at each timestamp from the token's earliest leg on
 * (getTokenSyncRange), asserting the price exists. So every price id a token
 * uses needs a price from the token's start, not only from its own leg's.
 */
function checkPricesFromTokenStart(
  projectId: string,
  token: TvsToken,
  legs: TokenLeg[],
  index: CheckIndex,
): TvsViolation[] {
  assert(legs.length > 0, `Token ${token.id} has no amount`)
  let first = legs[0]
  for (const leg of legs) {
    if (leg.formula.sinceTimestamp < first.formula.sinceTimestamp) {
      first = leg
    }
  }
  const start = first.formula.sinceTimestamp
  const priceIds = new Set([token.priceId, ...legs.map((leg) => leg.priceId)])

  const violations: TvsViolation[] = []
  for (const priceId of priceIds) {
    const firstPrice = index.firstPrice.get(priceId)
    if (firstPrice === undefined || start >= firstPrice) {
      continue
    }
    if (isReportedAsMarketCap(first, priceId, index)) {
      continue
    }
    violations.push(
      violation(
        'startsBeforePrice',
        { projectId, tokenId: token.id, leg: first },
        `${first.path}.sinceTimestamp is ${time(start)}, the token's first timestamp, before the first CoinGecko price of "${priceId}" at ${time(firstPrice)} (coingeckoListingTimestamp in tokens/generated.json). Without a price TVS spikes or its indexer stalls. Set sinceTimestamp to ${firstPrice} or later.`,
      ),
    )
  }
  return violations
}

/** A circulatingSupply leg of the price id it reads answers to the
 * market-cap check, so one early start gives one message. */
function isReportedAsMarketCap(
  leg: TokenLeg,
  priceId: string,
  index: CheckIndex,
): boolean {
  const formula = leg.formula
  if (formula.type !== 'circulatingSupply' || formula.apiId !== priceId) {
    return false
  }
  const firstMarketCap = index.firstMarketCap.get(priceId)
  return firstMarketCap !== undefined && formula.sinceTimestamp < firstMarketCap
}

function checkLegStart(location: LegLocation, index: CheckIndex) {
  const violations: TvsViolation[] = []
  const { leg } = location
  const since = leg.formula.sinceTimestamp

  const formula = leg.formula
  if (formula.type === 'circulatingSupply') {
    const firstMarketCap = index.firstMarketCap.get(formula.apiId)
    if (firstMarketCap !== undefined && since < firstMarketCap) {
      violations.push(
        violation(
          'startsBeforeMarketCap',
          location,
          `${leg.path}.sinceTimestamp is ${time(since)}, before the first CoinGecko market cap of "${formula.apiId}" at ${time(firstMarketCap)} (coingeckoListingTimestamp in tokens/generated.json). Set sinceTimestamp to ${firstMarketCap} or later.`,
        ),
      )
    }
  }

  // deploymentTimestamp is when the token's data first exists: its creation,
  // the first readable totalSupply(), or an override in tokens.jsonc (Base
  // LAPTOP). balanceOf of a token not yet deployed reads as 0
  // (BalanceProvider), which is correct, so balance reads are exempt.
  if (
    formula.type === 'totalSupply' ||
    formula.type === 'starknetTotalSupply' ||
    formula.type === 'circulatingSupply'
  ) {
    const token = index.tokens.get(tokenKey(formula.chain, formula.address))
    if (token !== undefined && since < token.deploymentTimestamp) {
      violations.push(
        violation(
          'startsBeforeDeployment',
          location,
          `${leg.path}.sinceTimestamp is ${time(since)}, before ${formula.chain}:${formula.address} has data at ${time(token.deploymentTimestamp)} (deploymentTimestamp in tokens/generated.json). Set sinceTimestamp to ${token.deploymentTimestamp} or later.`,
        ),
      )
    }
  }
  return violations
}

function checkLegEnd(
  location: LegLocation,
  index: CheckIndex,
  ownEscrows: Map<string, UnixTime>,
) {
  const violations: TvsViolation[] = []
  const { leg } = location
  const formula = leg.formula
  if (!('chain' in formula)) {
    return violations
  }

  if ('address' in formula && formula.address !== 'native') {
    const token = index.tokens.get(tokenKey(formula.chain, formula.address))
    const cutoff = token?.untilTimestamp
    if (cutoff !== undefined && !endsBy(formula, cutoff)) {
      violations.push(
        violation(
          'outlivesToken',
          location,
          `${leg.path}.untilTimestamp is ${optionalTime(formula.untilTimestamp)}, but ${formula.chain}:${formula.address} stops at ${time(cutoff)} (untilTimestamp in tokens/generated.json). Set untilTimestamp to ${cutoff} or earlier.`,
        ),
      )
    }
  }

  // One violation per leg, at its earliest-ending escrow: the fix is one field.
  let ending: { escrow: string; cutoff: UnixTime } | undefined
  for (const escrow of getEscrowAddresses(formula)) {
    const cutoff = ownEscrows.get(tokenKey(formula.chain, escrow))
    if (
      cutoff !== undefined &&
      (ending === undefined || cutoff < ending.cutoff)
    ) {
      ending = { escrow, cutoff }
    }
  }
  if (ending !== undefined && !endsBy(formula, ending.cutoff)) {
    violations.push(
      violation(
        'outlivesEscrow',
        location,
        `${leg.path}.untilTimestamp is ${optionalTime(formula.untilTimestamp)}, but escrow ${formula.chain}:${ending.escrow} stops at ${time(ending.cutoff)} (untilTimestamp in the project's escrows). Set untilTimestamp to ${ending.cutoff} or earlier, or run pnpm tvs:generate ${location.projectId} in packages/backend.`,
      ),
    )
  }
  return violations
}

/**
 * A const or circulatingSupply leg reads no chain, so a chain cutoff does not
 * end it. Once every onchain leg of its token has ended, it alone keeps
 * counting: Forknet's const minuend counted 2^128 ETH after archival. Judged
 * per token: ValueService returns a const whatever its range, so its
 * untilTimestamp only works by ending the token's sync range
 * (getTokenSyncRange), and that needs every leg of the token to end.
 */
function checkConstantsOutliveChains(
  projectId: string,
  token: TvsToken,
  legs: TokenLeg[],
): TvsViolation[] {
  const end = getOnchainEnd(legs)
  if (end === undefined || end === 'open') {
    return []
  }
  const violations: TvsViolation[] = []
  for (const leg of legs) {
    if (!isOnchainAmountFormula(leg.formula) && !endsBy(leg.formula, end)) {
      violations.push(
        violation(
          'outlivesOnchainLegs',
          { projectId, tokenId: token.id, leg },
          `${leg.path}.untilTimestamp is ${optionalTime(leg.formula.untilTimestamp)}, but every onchain leg of the token ends by ${time(end)}. Set untilTimestamp to ${end} or earlier.`,
        ),
      )
    }
  }
  return violations
}

/** The last end of the onchain legs, 'open' if one has none, undefined if
 * there are no onchain legs. */
function getOnchainEnd(legs: TokenLeg[]): UnixTime | 'open' | undefined {
  let end: UnixTime | undefined
  for (const leg of legs) {
    if (isOnchainAmountFormula(leg.formula)) {
      const until = leg.formula.untilTimestamp
      if (until === undefined) {
        return 'open'
      }
      end = end === undefined ? until : UnixTime(Math.max(end, until))
    }
  }
  return end
}

/**
 * Two counted legs reading the same amount at the same time count it twice,
 * as the duplicate Arbitrum sUSDS token did. Both ends of a range are
 * inclusive, as in isAmountFormulaActive.
 */
function checkCountedTwice(
  projectId: string,
  countedLegs: CountedLeg[],
): TvsViolation[] {
  const bySource = new Map<string, CountedLeg[]>()
  for (const counted of countedLegs) {
    for (const source of getAmountSources(counted.leg.formula)) {
      const same = bySource.get(source)
      if (same === undefined) {
        bySource.set(source, [counted])
      } else {
        same.push(counted)
      }
    }
  }

  const violations: TvsViolation[] = []
  for (const [source, same] of bySource) {
    for (let i = 0; i < same.length; i++) {
      for (let j = i + 1; j < same.length; j++) {
        if (rangesOverlap(same[i].leg.formula, same[j].leg.formula)) {
          violations.push(countedTwice(projectId, source, same[i], same[j]))
        }
      }
    }
  }
  return violations
}

function countedTwice(
  projectId: string,
  source: string,
  first: CountedLeg,
  second: CountedLeg,
): TvsViolation {
  return {
    check: 'countedTwice',
    projectId,
    tokenId: second.tokenId,
    field: second.leg.path,
    value: undefined,
    message: `${projectId} ${second.tokenId}: ${second.leg.path} counts ${source}, which ${first.tokenId} ${first.leg.path} already counts in an overlapping time range. Remove the duplicate, or end one range before the other starts.`,
  }
}

/**
 * The cutoff check in tvs.test.ts enforces chainConfig.untilTimestamp, so an
 * archived project whose chain has none slips past it, as Form did.
 */
function checkArchivedChainsHaveCutoff(
  projects: TvsCheckProject[],
): TvsViolation[] {
  const openChains = new Map<string, string[]>()
  for (const project of projects) {
    const chain = project.chainConfig
    if (project.archivedAt !== undefined && chain !== undefined) {
      if (chain.untilTimestamp === undefined) {
        openChains.set(chain.name, [])
      }
    }
  }

  for (const project of projects) {
    for (const token of project.tvsConfig ?? []) {
      for (const leg of getTokenLegs(token)) {
        const formula = leg.formula
        if ('chain' in formula && formula.untilTimestamp === undefined) {
          openChains.get(formula.chain)?.push(`${project.id}/${token.id}`)
        }
      }
    }
  }

  const violations: TvsViolation[] = []
  for (const project of projects) {
    const chain = project.chainConfig
    const readers = chain === undefined ? undefined : openChains.get(chain.name)
    if (project.archivedAt !== undefined && readers && readers.length > 0) {
      violations.push({
        check: 'archivedChainWithoutCutoff',
        projectId: project.id,
        tokenId: undefined,
        field: 'chainConfig.untilTimestamp',
        value: undefined,
        message: `${project.id} is archived at ${time(project.archivedAt)}, but chainConfig.untilTimestamp is unset, so TVS keeps reading chain ${chain?.name} in ${[...new Set(readers)].join(', ')}. Set chainConfig.untilTimestamp (usually to archivedAt), then run pnpm tvs:generate ${project.id} in packages/backend.`,
      })
    }
  }
  return violations
}

/** Amounts a leg reads, one per escrow, so overlapping reads compare equal. */
function getAmountSources(formula: AmountFormula): string[] {
  switch (formula.type) {
    case 'balanceOfEscrow':
    case 'balanceOfEscrows':
    case 'starknetBalanceOf':
      return getEscrowAddresses(formula).map(
        (escrow) =>
          `the balance of ${formula.chain}:${lower(formula.address)} in ${lower(escrow)}`,
      )
    case 'ethLockboxShare':
      return [
        `the share of ${lower(formula.portalAddress)} in ${formula.chain}:${lower(formula.escrowAddress)}`,
      ]
    case 'totalSupply':
    case 'starknetTotalSupply':
      return [`the supply of ${formula.chain}:${lower(formula.address)}`]
    case 'circulatingSupply':
      return [`the circulating supply of ${formula.apiId}`]
    case 'const':
      return []
  }
}

/**
 * An escrow address can have several entries, e.g. one per token list. It
 * stops only when every entry has, at the latest of their cutoffs.
 */
function getEscrowCutoffs(project: TvsCheckProject): Map<string, UnixTime> {
  const cutoffs = new Map<string, UnixTime | undefined>()
  for (const escrow of project.escrows ?? []) {
    const key = tokenKey(escrow.chain, escrow.address)
    const until = escrow.untilTimestamp
    if (!cutoffs.has(key)) {
      cutoffs.set(key, until)
    } else {
      const known = cutoffs.get(key)
      const isOpen = known === undefined || until === undefined
      cutoffs.set(key, isOpen ? undefined : UnixTime(Math.max(known, until)))
    }
  }

  const ended = new Map<string, UnixTime>()
  for (const [key, cutoff] of cutoffs) {
    if (cutoff !== undefined) {
      ended.set(key, cutoff)
    }
  }
  return ended
}

function endsBy(formula: AmountFormula, cutoff: UnixTime): boolean {
  return (
    formula.untilTimestamp !== undefined && formula.untilTimestamp <= cutoff
  )
}

function rangesOverlap(first: AmountFormula, second: AmountFormula): boolean {
  const firstEnd = first.untilTimestamp ?? Number.POSITIVE_INFINITY
  const secondEnd = second.untilTimestamp ?? Number.POSITIVE_INFINITY
  return first.sinceTimestamp <= secondEnd && second.sinceTimestamp <= firstEnd
}

function violation(
  check: TvsCheckName,
  location: LegLocation,
  detail: string,
): TvsViolation {
  const field = detail.slice(0, detail.indexOf(' '))
  assert(field.startsWith(location.leg.path), `Detail must open with ${field}`)
  const formula = location.leg.formula
  assert(field.endsWith('Timestamp'), 'Leg violations name a timestamp')
  return {
    check,
    projectId: location.projectId,
    tokenId: location.tokenId,
    field,
    value: field.endsWith('.sinceTimestamp')
      ? formula.sinceTimestamp
      : formula.untilTimestamp,
    message: `${location.projectId} ${location.tokenId}: ${detail}`,
  }
}

function tokenKey(chain: string, address: string): string {
  return `${chain}:${lower(address)}`
}

function lower(address: string): string {
  return address.toLowerCase()
}

function time(timestamp: number): string {
  return `${timestamp} (${new Date(timestamp * 1000).toISOString()})`
}

function optionalTime(timestamp: number | undefined): string {
  return timestamp === undefined ? 'unset' : time(timestamp)
}
