import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'

export type PrivacyFlowsMetric = 'count' | 'value'

interface Props {
  metric: PrivacyFlowsMetric
  setMetric: (metric: PrivacyFlowsMetric) => void
}

export function PrivacyFlowsMetricControls({ metric, setMetric }: Props) {
  return (
    <RadioGroup
      name="privacyFlowsMetric"
      aria-label="Deposits and withdrawals unit"
      value={metric}
      onValueChange={(value) => setMetric(value as PrivacyFlowsMetric)}
    >
      <RadioGroupItem value="count">Count</RadioGroupItem>
      <RadioGroupItem value="value">USD</RadioGroupItem>
    </RadioGroup>
  )
}
