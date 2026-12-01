import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import type { TechnologyContract } from '../ContractEntry'
import { type SectionVariant, useLinkIndex } from './linkIndex'
import {
  delaySeconds,
  type ParsedDescription,
  parseDiscoveryDescription,
  shortDelay,
} from './parseDiscoveryDescription'
import {
  AddressLinks,
  accountKind,
  ChainHeader,
  type ChainLinkData,
  EntityLink,
  EntryBody,
  EntryHeader,
  type EntryKind,
  EntryName,
  KindBadge,
  StatusMarks,
} from './parts'
import {
  ContractsTable as TablesContracts,
  PermissionsTable as TablesPermissions,
} from './TablesVariant'

type ExperimentVariant = Exclude<SectionVariant, 'current'>

interface Parsed {
  entry: TechnologyContract
  parsed: ParsedDescription
}

function withParsed(entries: TechnologyContract[]): Parsed[] {
  return entries.map((entry) => ({
    entry,
    parsed: parseDiscoveryDescription(entry.description),
  }))
}

function plural(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`
}

/* ================= Permissions ================= */

export function PermissionsVariant({
  variant,
  permissionsByChain,
  chainLinks,
}: {
  variant: ExperimentVariant
  permissionsByChain: Record<
    string,
    { roles: TechnologyContract[]; actors: TechnologyContract[] }
  >
  chainLinks?: Record<string, ChainLinkData>
}) {
  return (
    <div className="space-y-10">
      {Object.entries(permissionsByChain).map(([chain, { roles, actors }]) => {
        const all = withParsed([...roles, ...actors])
        return (
          <div key={chain}>
            <ChainHeader
              chain={chain}
              link={chainLinks?.[chain]}
              count={plural(all.length, 'permission')}
            />
            {variant === 'map' && <ControlMap chain={chain} actors={all} />}
            {variant === 'table' ? (
              <TablesPermissions chain={chain} roles={roles} actors={actors} />
            ) : variant === 'compact' ? (
              <CompactList entries={all} kind="permission" />
            ) : (
              <CardList entries={all} kind="permission" />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ================= Contracts ================= */

export function ContractsVariant({
  variant,
  contracts,
  chainLinks,
}: {
  variant: ExperimentVariant
  contracts: Record<string, TechnologyContract[]>
  chainLinks?: Record<string, ChainLinkData>
}) {
  return (
    <div className="space-y-10">
      {Object.entries(contracts).map(([chain, list]) => {
        const all = withParsed(list)
        return (
          <div key={chain}>
            <ChainHeader
              chain={chain}
              link={chainLinks?.[chain]}
              count={plural(all.length, 'contract')}
            />
            {variant === 'table' ? (
              <TablesContracts chain={chain} contracts={list} />
            ) : variant === 'compact' ? (
              <CompactList entries={all} kind="contract" />
            ) : (
              <CardList entries={all} kind="contract" />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ================= A · Linked cards ================= */

function CardList({ entries, kind }: { entries: Parsed[]; kind: EntryKind }) {
  return (
    <div>
      {entries.map(({ entry, parsed }) => (
        <div
          key={entry.id}
          className="border-divider border-b py-5 last:border-b-0"
        >
          <EntryHeader entry={entry} kind={kind} parsed={parsed} />
          <div className="mt-2">
            <EntryBody entry={entry} kind={kind} parsed={parsed} />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ================= C · Compact rows ================= */

function permissionSummary(parsed: ParsedDescription): string[] {
  const parts: string[] = []
  const upgradeCount = parsed.upgrades.reduce((n, g) => n + g.targets.length, 0)
  if (upgradeCount > 0) {
    const delays = parsed.upgrades.map((g) => shortDelay(g.delay)).join(' or ')
    parts.push(`Upgrades ${plural(upgradeCount, 'contract')} (${delays})`)
  }
  if (parsed.interacts.length > 0) {
    parts.push(`Acts on ${plural(parsed.interacts.length, 'contract')}`)
  }
  if (parsed.memberOf.length > 0) {
    parts.push(`Signer of ${parsed.memberOf.join(', ')}`)
  }
  return parts
}

function contractSummary(entry: TechnologyContract, parsed: ParsedDescription) {
  const parts: string[] = []
  // The fastest upgrader is the one a user has least time to react to.
  const by = [...(entry.upgradeableBy ?? [])].sort(
    (a, b) => delaySeconds(a.delay) - delaySeconds(b.delay),
  )
  if (by.length > 0) {
    const first = by[0]
    if (first) {
      parts.push(
        `Upgradeable by ${first.name} (${shortDelay(first.delay)})${by.length > 1 ? ` +${by.length - 1}` : ''}`,
      )
    }
  }
  if (parsed.roles.length > 0) parts.push(plural(parsed.roles.length, 'role'))
  if (entry.escrow) {
    parts.push(
      entry.escrow.tokens === '*'
        ? 'Holds all tokens'
        : `Holds ${entry.escrow.tokens.join(', ')}`,
    )
  }
  return parts
}

function CompactList({
  entries,
  kind,
}: {
  entries: Parsed[]
  kind: EntryKind
}) {
  return (
    <div className="mt-3">
      {entries.map(({ entry, parsed }) => {
        const summary =
          kind === 'permission'
            ? permissionSummary(parsed)
            : contractSummary(entry, parsed)
        return (
          <details
            key={entry.id}
            className="group border-divider border-b last:border-b-0"
          >
            <summary className="flex cursor-pointer list-none items-start gap-3 py-3 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <EntryName entry={entry} />
                  {kind === 'permission' && (
                    <KindBadge>{accountKind(entry, parsed)}</KindBadge>
                  )}
                  {entry.escrow && (
                    <span className="rounded bg-brand px-1.5 py-px font-semibold text-label-value-12 text-white uppercase">
                      Escrow
                    </span>
                  )}
                  <StatusMarks entry={entry} />
                </div>
                {summary.length > 0 && (
                  <p className="mt-0.5 text-label-value-14">
                    {summary.join(DOT_SEPARATOR)}
                  </p>
                )}
              </div>
              <ChevronIcon className="mt-1.5 size-3 shrink-0 fill-current transition-transform group-open:rotate-180" />
            </summary>
            <div className="pb-4">
              <div className="mb-2 flex flex-wrap gap-x-2">
                <AddressLinks entry={entry} />
              </div>
              <EntryBody entry={entry} kind={kind} parsed={parsed} />
            </div>
          </details>
        )
      })}
    </div>
  )
}

/* ================= D · Control map ================= */

interface Cell {
  upgrade?: string[]
  acts?: number
  roles?: { role: string; ultimate: boolean }[]
}

function ControlMap({ chain, actors }: { chain: string; actors: Parsed[] }) {
  const index = useLinkIndex()
  const chainContracts = index.contractsByChain.get(chain) ?? []
  const contractRoles = chainContracts.map((c) => ({
    name: c.name,
    roles: parseDiscoveryDescription(c.description).roles,
  }))

  const cells = new Map<string, Map<string, Cell>>()
  const cellFor = (contract: string, actor: string) => {
    let row = cells.get(contract)
    if (!row) {
      row = new Map()
      cells.set(contract, row)
    }
    let cell = row.get(actor)
    if (!cell) {
      cell = {}
      row.set(actor, cell)
    }
    return cell
  }

  for (const { entry, parsed } of actors) {
    for (const group of parsed.upgrades) {
      for (const target of group.targets) {
        const cell = cellFor(target.name, entry.name)
        cell.upgrade = [...(cell.upgrade ?? []), shortDelay(group.delay)]
      }
    }
    for (const group of parsed.interacts) {
      const cell = cellFor(group.target, entry.name)
      cell.acts = (cell.acts ?? 0) + group.actions.length
    }
    for (const contract of contractRoles) {
      for (const role of contract.roles) {
        const direct = role.holders.includes(entry.name)
        const ultimate = role.ultimately.includes(entry.name)
        if (direct || ultimate) {
          const cell = cellFor(contract.name, entry.name)
          cell.roles = [...(cell.roles ?? []), { role: role.role, ultimate }]
        }
      }
    }
  }

  const order = chainContracts.map((c) => c.name)
  const rows = [...cells.keys()].sort((a, b) => {
    const ia = order.indexOf(a)
    const ib = order.indexOf(b)
    return (ia === -1 ? 1e9 : ia) - (ib === -1 ? 1e9 : ib)
  })
  const columns = actors.filter(({ entry }) =>
    rows.some((r) => cells.get(r)?.has(entry.name)),
  )
  if (rows.length === 0 || columns.length === 0) return null

  return (
    <div className="mt-4 mb-6">
      <p className="mb-2 text-paragraph-15">
        Who controls which contract. A row is a contract, a column is a
        permission holder.
      </p>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-label-value-13">
        <span className="flex items-center gap-1.5">
          <UpgradeMark /> can replace the code
        </span>
        <span className="flex items-center gap-1.5">
          <ActsMark n={2} /> can call restricted functions
        </span>
        <span className="flex items-center gap-1.5">
          <span className="font-mono">role</span> holds the role (
          <span className="font-mono">role*</span> through another contract)
        </span>
      </div>
      <div className="overflow-x-auto rounded-lg border border-divider">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-divider border-b bg-surface-secondary/60">
              <th className="sticky left-0 z-10 w-[1%] min-w-[180px] whitespace-nowrap bg-surface-secondary px-3 py-2 align-bottom font-medium text-[13px] uppercase">
                Contract
              </th>
              {columns.map(({ entry, parsed }) => (
                <th
                  key={entry.id}
                  className="min-w-[130px] border-divider border-l px-3 py-2 align-bottom font-normal"
                >
                  <div className="flex flex-col items-start gap-1">
                    <KindBadge>{accountKind(entry, parsed)}</KindBadge>
                    <EntityLink
                      name={entry.name}
                      prefer="actor"
                      className="font-semibold text-label-value-14"
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row} className="border-divider border-b last:border-b-0">
                <th className="sticky left-0 z-10 bg-surface-primary px-3 py-1.5 font-medium text-label-value-14">
                  <EntityLink name={row} prefer="contract" />
                </th>
                {columns.map(({ entry }) => {
                  const cell = cells.get(row)?.get(entry.name)
                  return (
                    <td
                      key={entry.id}
                      className="border-divider border-l px-3 py-1.5 align-top text-label-value-13"
                    >
                      {cell && <MapCell cell={cell} />}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 font-semibold text-label-value-12 uppercase">
        Details
      </p>
    </div>
  )
}

function UpgradeMark() {
  return (
    <span className="rounded bg-primary px-1.5 py-px font-semibold text-label-value-12 text-primary-invert uppercase">
      Upgrade
    </span>
  )
}

function ActsMark({ n }: { n: number }) {
  return (
    <span className="rounded border border-primary px-1.5 py-px font-semibold text-label-value-12 uppercase">
      Acts ×{n}
    </span>
  )
}

function MapCell({ cell }: { cell: Cell }) {
  return (
    <div className="flex flex-col items-start gap-1">
      {cell.upgrade && (
        <span className="flex flex-wrap items-center gap-1">
          <UpgradeMark />
          <span className="whitespace-nowrap">
            {[...new Set(cell.upgrade)].join(' or ')}
          </span>
        </span>
      )}
      {cell.acts && <ActsMark n={cell.acts} />}
      {cell.roles && (
        <span className={cn('font-mono')}>
          {cell.roles
            .map((r) => `${r.role}${r.ultimate ? '*' : ''}`)
            .join(', ')}
        </span>
      )}
    </div>
  )
}
