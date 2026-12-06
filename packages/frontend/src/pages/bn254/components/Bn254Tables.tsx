import { formatCurrency } from '@l2beat/shared-pure'
import {
  type ColumnDef,
  type ColumnHelper,
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'
import { BasicTable, type BasicTableRow } from '~/components/table/BasicTable'
import { ExitWindowCell } from '~/components/table/cells/ExitWindowCell'
import { ProjectNameCell } from '~/components/table/cells/ProjectNameCell'
import { StageCell } from '~/components/table/cells/stage/StageCell'
import { TableValueCell } from '~/components/table/cells/TableValueCell'
import { TwoRowCell } from '~/components/table/cells/TwoRowCell'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { sortStages } from '~/components/table/sorting/sortStages'
import {
  adjustTableValue,
  sortTableValues,
} from '~/components/table/sorting/sortTableValues'
import { TableLink } from '~/components/table/TableLink'
import { EM_DASH } from '~/consts/characters'
import { useTable } from '~/hooks/useTable'
import type {
  Bn254PrivacyEntry,
  Bn254ProverEntry,
  Bn254ScalingEntry,
  Bn254TvsValue,
} from '~/server/features/bn254/buildBn254Exposure'
import { BN254_TOOLTIPS } from '../bn254Copy'

type Entry = Bn254PrivacyEntry | Bn254ScalingEntry

function getEntryColumns<T extends Entry>(columnHelper: ColumnHelper<T>) {
  return [
    ...getCommonProjectColumns(columnHelper, (entry) => entry.href),
    columnHelper.accessor((entry) => entry.name, {
      id: 'name',
      header: 'Name',
      enableHiding: false,
      cell: (ctx) => (
        <TableLink href={ctx.row.original.href}>
          <ProjectNameCell
            project={{
              ...ctx.row.original,
              detailsHref: ctx.row.original.href,
            }}
          />
        </TableLink>
      ),
      meta: { cellClassName: 'pl-4', headClassName: 'pl-4' },
    }),
    columnHelper.display({
      id: 'proofSystem',
      header: 'Proof\nsystem',
      cell: (ctx) => <ProverList provers={ctx.row.original.provers} />,
      meta: { tooltip: BN254_TOOLTIPS.proofSystem },
    }),
  ] as const
}

function getTvsColumn<T extends Entry>(columnHelper: ColumnHelper<T>) {
  return columnHelper.accessor((entry) => entry.tvs.value, {
    id: 'tvs',
    header: 'TVS',
    cell: (ctx) => <TvsValue tvs={ctx.row.original.tvs} />,
    sortUndefined: 'last',
    meta: { align: 'right', tooltip: BN254_TOOLTIPS.tvs },
  })
}

const privacyHelper = createColumnHelper<Bn254PrivacyEntry>()
const privacyColumns = [
  ...getEntryColumns(privacyHelper),
  privacyHelper.accessor((e) => adjustTableValue(e.onchainExitWindow), {
    id: 'onchainExitWindow',
    header: 'Onchain\nexit window',
    cell: (ctx) => (
      <TableValueCell
        value={ctx.row.original.onchainExitWindow}
        href={`${ctx.row.original.href}#exit-window`}
      />
    ),
    sortingFn: (a, b) =>
      sortTableValues(
        a.original.onchainExitWindow,
        b.original.onchainExitWindow,
      ),
    meta: { tooltip: BN254_TOOLTIPS.onchainExitWindow },
  }),
  privacyHelper.accessor((e) => e.ellipticCurveBreak?.value, {
    id: 'ellipticCurveBreak',
    header: 'After an\nEC break',
    cell: (ctx) => (
      <TableValueCell
        value={ctx.row.original.ellipticCurveBreak}
        emptyMode="no-info"
      />
    ),
    sortUndefined: 'last',
    meta: { tooltip: BN254_TOOLTIPS.ellipticCurveBreak },
  }),
  getTvsColumn(privacyHelper),
]

const scalingHelper = createColumnHelper<Bn254ScalingEntry>()
const scalingColumns = [
  ...getEntryColumns(scalingHelper),
  scalingHelper.accessor((e) => e.stage, {
    id: 'stage',
    header: 'Stage',
    cell: (ctx) => {
      const { stage, href, isAppchain, statuses } = ctx.row.original
      return (
        <StageCell
          href={`${href}#stage`}
          stageConfig={stage}
          isAppchain={isAppchain}
          emergencyWarning={statuses?.emergencyWarning}
        />
      )
    },
    sortingFn: sortStages,
    meta: { tooltip: BN254_TOOLTIPS.stage },
  }),
  scalingHelper.accessor((e) => adjustTableValue(e.stateValidation), {
    id: 'stateValidation',
    header: 'State\nvalidation',
    cell: (ctx) => (
      <TableValueCell
        value={ctx.row.original.stateValidation}
        href={`${ctx.row.original.href}#state-validation`}
      />
    ),
    sortingFn: (a, b) =>
      sortTableValues(a.original.stateValidation, b.original.stateValidation),
    meta: { tooltip: BN254_TOOLTIPS.stateValidation },
  }),
  scalingHelper.accessor((e) => adjustTableValue(e.proposerFailure), {
    id: 'proposerFailure',
    header: 'Proposer\nfailure',
    cell: (ctx) => (
      <TableValueCell
        value={ctx.row.original.proposerFailure}
        href={`${ctx.row.original.href}#operator`}
      />
    ),
    sortingFn: (a, b) =>
      sortTableValues(a.original.proposerFailure, b.original.proposerFailure),
    meta: { tooltip: BN254_TOOLTIPS.proposerFailure },
  }),
  scalingHelper.accessor((e) => adjustTableValue(e.exitWindow), {
    id: 'exitWindow',
    header: 'Exit\nwindow',
    cell: (ctx) => {
      const exitWindow = ctx.row.original.exitWindow
      return exitWindow ? (
        <ExitWindowCell
          value={exitWindow}
          href={`${ctx.row.original.href}#exit-window`}
        />
      ) : (
        <Empty />
      )
    },
    sortDescFirst: true,
    sortUndefined: 'last',
    sortingFn: (a, b) =>
      sortTableValues(a.original.exitWindow, b.original.exitWindow),
    meta: { tooltip: BN254_TOOLTIPS.exitWindow },
  }),
  getTvsColumn(scalingHelper),
]

const proverHelper = createColumnHelper<Bn254ProverEntry>()
const proverColumns = [
  ...getCommonProjectColumns(proverHelper, (entry) => entry.href),
  proverHelper.accessor('name', {
    header: 'Name',
    enableHiding: false,
    cell: (ctx) => (
      <TableLink href={ctx.row.original.href}>
        <span className="font-bold text-label-value-15 md:text-label-value-16">
          {ctx.getValue()}
        </span>
      </TableLink>
    ),
    meta: { cellClassName: 'pl-4', headClassName: 'pl-4' },
  }),
  proverHelper.accessor((e) => e.curves.join(', '), {
    id: 'curves',
    header: 'Curves',
    cell: (ctx) => (
      <span className="font-medium text-sm">
        {ctx.getValue() || 'None (hash-based)'}
      </span>
    ),
    meta: { tooltip: BN254_TOOLTIPS.curves },
  }),
  proverHelper.accessor('numberOfProjects', {
    header: 'Projects',
    cell: (ctx) => (
      <span className="font-medium text-sm">{ctx.getValue()}</span>
    ),
    meta: { align: 'right', tooltip: BN254_TOOLTIPS.numberOfProjects },
  }),
  proverHelper.accessor('tvs', {
    header: 'TVS',
    cell: (ctx) => (
      <TvsValue tvs={{ value: ctx.getValue(), syncWarning: undefined }} />
    ),
    sortUndefined: 'last',
    meta: { align: 'right', tooltip: BN254_TOOLTIPS.tvs },
  }),
]

export function Bn254PrivacyTable({
  entries,
}: {
  entries: Bn254PrivacyEntry[]
}) {
  return (
    <SortedTable
      id="Bn254PrivacyTable"
      data={entries}
      columns={privacyColumns}
    />
  )
}

export function Bn254ScalingTable({
  entries,
}: {
  entries: Bn254ScalingEntry[]
}) {
  return (
    <SortedTable
      id="Bn254ScalingTable"
      data={entries}
      columns={scalingColumns}
    />
  )
}

export function Bn254ProverTable({ entries }: { entries: Bn254ProverEntry[] }) {
  return (
    <SortedTable id="Bn254ProverTable" data={entries} columns={proverColumns} />
  )
}

/** Every table on the page opens sorted by value secured, largest first. */
function SortedTable<T extends BasicTableRow>({
  id,
  data,
  columns,
}: {
  id: string
  data: T[]
  // biome-ignore lint/suspicious/noExplicitAny: columns mix accessor value types
  columns: ColumnDef<T, any>[]
}) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'tvs', desc: true },
  ])
  const table = useTable(id, {
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting, columnPinning: { left: ['#', 'logo'] } },
    onSortingChange: setSorting,
  })
  return <BasicTable table={table} />
}

function ProverList({ provers }: { provers: Entry['provers'] }) {
  const bn254 = provers.filter((p) => p.usesBn254)
  const other = provers.filter((p) => !p.usesBn254)
  return (
    <TwoRowCell>
      <TwoRowCell.First className="font-medium">
        <ProverLinks provers={bn254} />
      </TwoRowCell.First>
      {other.length > 0 && (
        <TwoRowCell.Second>
          Also: <ProverLinks provers={other} />
        </TwoRowCell.Second>
      )}
    </TwoRowCell>
  )
}

function ProverLinks({ provers }: { provers: Entry['provers'] }) {
  return provers.map((prover, i) => (
    <span key={prover.id}>
      {i > 0 && ', '}
      <a href={prover.href} className="underline-offset-2 hover:underline">
        {prover.name}
      </a>
    </span>
  ))
}

function TvsValue({ tvs }: { tvs: Bn254TvsValue }) {
  if (tvs.value === undefined) return <Empty />
  return (
    <span className="font-medium text-sm tabular-nums">
      {formatCurrency(tvs.value, 'usd')}
    </span>
  )
}

function Empty() {
  return <div className="text-secondary text-xs">{EM_DASH}</div>
}
