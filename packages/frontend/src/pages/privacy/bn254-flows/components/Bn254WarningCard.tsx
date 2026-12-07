import type { ReactNode } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { BN254_ADVISORY } from '../bn254Advisory'

/** The advisory's warning look, shared by the tracker and the link to it. */
export function Bn254WarningCard({
  dateMode,
  className,
  children,
}: {
  dateMode: 'date' | 'datetime'
  className?: string
  children: ReactNode
}) {
  return (
    <PrimaryCard
      className={cn(
        // Tints light enough for the eyebrow and the link to read on them.
        'flex gap-3 bg-[color-mix(in_srgb,var(--surface-warning)_20%,var(--surface-primary))] dark:bg-[color-mix(in_srgb,var(--surface-warning)_16%,var(--surface-primary))]',
        className,
      )}
    >
      <RoundedWarningIcon sentiment="warning" className="size-6 shrink-0" />
      <div className="flex grow flex-col gap-1">
        <span className="font-medium text-2xs text-warning uppercase leading-6">
          BN254 advisory{DOT_SEPARATOR}
          {formatTimestamp(BN254_ADVISORY.timestamp, { mode: dateMode })}
        </span>
        {children}
      </div>
    </PrimaryCard>
  )
}
