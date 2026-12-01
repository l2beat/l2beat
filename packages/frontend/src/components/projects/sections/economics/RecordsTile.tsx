import type {
  EthSupplyOverview,
  EthSupplyRecordDay,
} from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { formatEth, formatMonthYear } from './format'
import { Figure, Tile, TileTitle } from './ui'

/** The largest single-day burn and issuance, each over all of its data. */
export function RecordsTile({
  records,
}: {
  records: EthSupplyOverview['records']
}) {
  return (
    <Tile area="records" label="Record days">
      <TileTitle>Record days</TileTitle>
      <div className="grid @lg:grid-cols-2 grid-cols-1 gap-x-6 gap-y-5">
        <Record label="Most burned" record={records.mostBurned} />
        <Record label="Most issued" record={records.mostIssued} />
      </div>
    </Tile>
  )
}

function Record({
  label,
  record,
}: {
  label: string
  record: EthSupplyRecordDay | undefined
}) {
  if (!record) return null
  return (
    <Figure
      label={`${label} since ${formatMonthYear(record.since)}`}
      value={formatEth(record.value)}
      unit="ETH"
      sub={formatTimestamp(record.timestamp)}
    />
  )
}
