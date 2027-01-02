import { formatActivityCount } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { InfoIcon } from '~/icons/Info'
import {
  type ActivityMetric,
  useActivityMetricContext,
} from '~/pages/layer2s/activity/components/ActivityMetricContext'
import type { L2ActivityEntry } from '~/server/features/layer2s/activity/getL2ActivityEntries'
import { useTRPC } from '~/trpc/React'

interface Props {
  entries: L2ActivityEntry[]
}

export function L2RecategorizedActivityStats({ entries }: Props) {
  const trpc = useTRPC()
  const { metric } = useActivityMetricContext()

  const { data: stats } = useQuery(
    trpc.activity.chartStats.queryOptions({
      filter: {
        type: 'projects',
        projectIds: entries.map((entry) => entry.id),
      },
    }),
  )
  const values = stats?.[metric]
  const categories = [
    'rollups',
    'validiumsAndOptimiums',
    'others',
    'ethereum',
  ] as const
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 border-divider border-y py-3 text-xs tabular-nums">
      {categories.map((key) => (
        <div key={key} className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-sm"
            style={{ background: statsMeta[key].color }}
          />
          {statsMeta[key].label}
          <strong>{values ? formatActivityCount(values[key]) : '—'}</strong>
        </div>
      ))}
      {values && values.scalingFactor > 0 && (
        <p className="w-full text-secondary leading-5">
          Over the last 7 days, Ethereum and rollups processed{' '}
          <strong className="text-primary">
            {Number(values.scalingFactor.toFixed(2))}×
          </strong>{' '}
          as many {metric === 'tps' ? 'transactions' : 'user operations'} as
          Ethereum alone. <ScalingFactorTooltip metric={metric} />
        </p>
      )}
    </div>
  )
}

const statsMeta = {
  rollups: {
    label: 'Rollups',
    // As in the charts above, where rollups are the pink series.
    color: 'var(--chart-pink)',
  },
  validiumsAndOptimiums: {
    label: 'Validiums & Optimiums',
    color: 'var(--chart-cyan)',
  },
  others: {
    label: 'Others',
    color: 'var(--chart-yellow)',
  },
  ethereum: {
    label: 'Ethereum',
    color: 'var(--chart-ethereum)',
  },
}

function ScalingFactorTooltip({ metric }: { metric: ActivityMetric }) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label="About the scaling factor">
        <InfoIcon className="size-3 fill-link" />
      </TooltipTrigger>
      <TooltipContent>
        <div className="flex flex-col gap-2">
          <div className="font-semibold">What is the scaling factor?</div>
          <div>
            It compares 7 days of{' '}
            {metric === 'tps' ? 'transactions' : 'user operations'} on Ethereum
            and the selected rollups with Ethereum alone.
          </div>
          <div className="font-bold text-sm">
            (Ethereum + rollups) / Ethereum
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
