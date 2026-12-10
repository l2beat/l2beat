import type {
  EthSupplyOverview,
  EthSupplyRecordDay,
} from '~/server/features/eth-supply/types'
import { formatMonthYear, formatTimestamp } from '~/utils/dates'
import { formatEth } from '~/utils/economicsFormat'
import { Figure, Tile, type TileArea, TileTitle } from './ui'

/** The largest single-day burn and issuance, each over all of its data. */
export function RecordsTile({
  area,
  records,
}: {
  area: TileArea
  records: EthSupplyOverview['records']
}) {
  return (
    <Tile area={area} label="Record days">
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
