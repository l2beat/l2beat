import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import type { FlowFilter } from './recent-flows-chart/flowMinutes'

export function FlowFilterControl({
  name,
  filter,
  setFilter,
}: {
  name: string
  filter: FlowFilter
  setFilter: (filter: FlowFilter) => void
}) {
  return (
    <RadioGroup
      name={name}
      aria-label="Show"
      value={filter}
      onValueChange={(value) => setFilter(value as FlowFilter)}
    >
      <RadioGroupItem value="all">All</RadioGroupItem>
      <RadioGroupItem value="deposit">Deposits</RadioGroupItem>
      <RadioGroupItem value="withdrawal">Withdrawals</RadioGroupItem>
    </RadioGroup>
  )
}
