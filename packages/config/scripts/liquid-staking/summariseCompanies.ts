import type {
  StakingCompaniesSnapshot,
  StakingCompany,
} from '../../src/liquid-staking/stakingCompanies'

/** Bases that rest on contracts or recorded evidence, not on a heuristic. */
const CONFIDENT_BASES = new Set(['derived', 'asserted'])
/** Organisations whose validators the page reads from their own contracts. */
const TRACED_ORGANISATIONS = new Set([
  'lido',
  'etherfi',
  'rocket-pool',
  'stakewise',
])
/** Of all staked ETH: smaller organisations are left with the other stakers. */
const MIN_SHARE = 0.001

export interface DatasetManifest {
  licence: string
  through_epoch: number
  through_time: string
}

/**
 * Sums each organisation's validators from the dataset's `validators.csv`,
 * counting only attributions read from contracts or a recorded decision.
 */
export function summariseCompanies(
  manifest: DatasetManifest,
  validatorsCsv: string,
  entitiesCsv: string,
): StakingCompaniesSnapshot {
  const entities = new Map<string, { name: string; kind: string }>()
  for (const row of readCsv(entitiesCsv)) {
    entities.set(row.get('entity'), {
      name: row.get('name'),
      kind: row.get('kind'),
    })
  }

  let totalEth = 0
  let validators = 0
  const byOrganisation = new Map<string, { eth: number; validators: number }>()
  for (const row of readCsv(validatorsCsv)) {
    const eth = Number(row.get('effective_balance_eth'))
    totalEth += eth
    validators++
    const organisation = row.get('organisation')
    if (
      !organisation ||
      TRACED_ORGANISATIONS.has(organisation) ||
      !CONFIDENT_BASES.has(row.get('allocator_basis'))
    ) {
      continue
    }
    const sum = byOrganisation.get(organisation) ?? { eth: 0, validators: 0 }
    sum.eth += eth
    sum.validators++
    byOrganisation.set(organisation, sum)
  }

  const companies: StakingCompany[] = [...byOrganisation]
    .filter(([, sum]) => sum.eth >= totalEth * MIN_SHARE)
    .map(([id, sum]) => ({
      id,
      name: entities.get(id)?.name ?? id,
      kind: entities.get(id)?.kind ?? '',
      eth: sum.eth,
      validators: sum.validators,
    }))
    .sort((a, b) => b.eth - a.eth)

  return {
    source: 'Stakalytics (pintail.xyz/staking)',
    licence: manifest.licence,
    epoch: manifest.through_epoch,
    timestamp: Math.floor(Date.parse(manifest.through_time) / 1000),
    totalEth,
    validators,
    companies,
  }
}

interface CsvRow {
  /** The cell under the header, or an empty string. */
  get(column: string): string
}

/** Rows of a CSV with a header row; cells may be double-quoted. */
export function* readCsv(text: string): Generator<CsvRow> {
  const lines = text.split(/\r?\n/)
  const header = parseCsvLine(lines[0] ?? '')
  const index = new Map(header.map((column, i) => [column, i]))
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]
    if (!line) continue
    const cells = parseCsvLine(line)
    yield {
      get: (column) => {
        const at = index.get(column)
        return at === undefined ? '' : (cells[at] ?? '')
      },
    }
  }
}

export function parseCsvLine(line: string): string[] {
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
