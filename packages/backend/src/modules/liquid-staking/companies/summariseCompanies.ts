import type { StakingCompanyRecord } from '@l2beat/database'
import { StakalyticsDataError } from './StakalyticsClient'

/**
 * Attributions read from a protocol's contracts or from a recorded decision.
 * Those by a heuristic (graffiti, fee recipients, clustering) are `inferred`
 * and left out, so each organisation's stake is a floor.
 */
const CONFIDENT_BASES = new Set(['derived', 'asserted'])
/** Organisations whose validators the page reads from their own contracts. */
const TRACED_ORGANISATIONS = new Set([
  'lido',
  'etherfi',
  'rocket-pool',
  'stakewise',
])
/**
 * Of all staked ETH. Smaller organisations are left out of the snapshot. The
 * page shows fewer, so it can change its own threshold without a backfill.
 */
export const MIN_STORED_SHARE = 0.001

export interface Entity {
  name: string
  kind: string
}

export interface CompaniesSummary {
  /** Effective balance of every validator in the file, in ETH. */
  totalEth: number
  /** Of it, what passes the basis and organisation filters, in ETH. */
  attributedEth: number
  /** Data rows read. */
  validators: number
  /** Each with at least MIN_STORED_SHARE of `totalEth`, the largest first. */
  companies: StakingCompanyRecord[]
}

/** The entities.csv file: each entity's name and kind. */
export async function readEntities(
  lines: AsyncIterable<string>,
): Promise<Map<string, Entity>> {
  const entities = new Map<string, Entity>()
  for await (const row of readCsv(lines, ['entity', 'name', 'kind'])) {
    entities.set(row.entity, { name: row.name, kind: row.kind })
  }
  return entities
}

/**
 * Sums each organisation's validators in the validators.csv file, counting
 * only confident attributions outside the protocols the page reads itself.
 */
export async function summariseCompanies(
  lines: AsyncIterable<string>,
  entities: Map<string, Entity>,
): Promise<CompaniesSummary> {
  let totalEth = 0
  let attributedEth = 0
  let validators = 0
  const byOrganisation = new Map<string, { eth: number; validators: number }>()
  for await (const row of readCsv(lines, [
    'effective_balance_eth',
    'organisation',
    'allocator_basis',
  ])) {
    const eth = Number(row.effective_balance_eth)
    if (!row.effective_balance_eth || !Number.isFinite(eth) || eth < 0) {
      throw new StakalyticsDataError('Stakalytics balance is not a number', {
        row: validators + 1,
        value: row.effective_balance_eth,
      })
    }
    totalEth += eth
    validators++

    const organisation = row.organisation
    if (
      !organisation ||
      TRACED_ORGANISATIONS.has(organisation) ||
      !CONFIDENT_BASES.has(row.allocator_basis)
    ) {
      continue
    }
    attributedEth += eth
    const sum = byOrganisation.get(organisation) ?? { eth: 0, validators: 0 }
    sum.eth += eth
    sum.validators++
    byOrganisation.set(organisation, sum)
  }

  const companies = [...byOrganisation]
    .filter(([, sum]) => sum.eth >= totalEth * MIN_STORED_SHARE)
    .map(([id, sum]) => ({
      id,
      name: entities.get(id)?.name ?? id,
      kind: entities.get(id)?.kind ?? '',
      eth: sum.eth,
      validators: sum.validators,
    }))
    .sort((a, b) => b.eth - a.eth)

  return { totalEth, attributedEth, validators, companies }
}

/**
 * The rows of a CSV with a header row, as the cells under `columns`. A cell
 * may be double-quoted, but not span lines. A header without one of
 * `columns` means the format changed, so it throws.
 */
export async function* readCsv<T extends string>(
  lines: AsyncIterable<string>,
  columns: T[],
): AsyncGenerator<Record<T, string>> {
  let indices: number[] | undefined
  for await (const line of lines) {
    if (!indices) {
      const header = parseCsvLine(line)
      indices = columns.map((column) => header.indexOf(column))
      const missing = columns.filter((_, i) => indices?.[i] === -1)
      if (missing.length > 0) {
        throw new StakalyticsDataError('Stakalytics columns missing', {
          missing,
          header,
        })
      }
      continue
    }
    if (!line) continue
    const cells = parseCsvLine(line)
    const row = {} as Record<T, string>
    columns.forEach((column, i) => {
      row[column] = cells[indices?.[i] ?? -1] ?? ''
    })
    yield row
  }
  if (!indices) {
    throw new StakalyticsDataError('Stakalytics file is empty')
  }
}

export function parseCsvLine(line: string): string[] {
  // The validators file quotes nothing, and has 750k lines.
  if (!line.includes('"')) return line.split(',')
  const cells: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (quoted) {
      if (char === '"' && line[i + 1] === '"') {
        cell += '"'
        i++
      } else if (char === '"') {
        quoted = false
      } else {
        cell += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ',') {
      cells.push(cell)
      cell = ''
    } else {
      cell += char
    }
  }
  cells.push(cell)
  return cells
}
