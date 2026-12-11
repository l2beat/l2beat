import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { cn } from '~/utils/cn'

/** The charts' colour for the same flows */
export function DirectionSwatch({
  direction,
}: {
  direction: RecentBn254Flow['direction']
}) {
  return (
    <span
      className={cn(
        'size-3 shrink-0 rounded-sm',
        direction === 'deposit'
          ? 'bg-(--chart-deposits)'
          : 'bg-(--chart-withdrawals)',
      )}
    />
  )
}
