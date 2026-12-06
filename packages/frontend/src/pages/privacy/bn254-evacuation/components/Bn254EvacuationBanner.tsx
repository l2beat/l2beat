import { CustomLink } from '~/components/link/CustomLink'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { BN254_ADVISORY, BN254_EVACUATION_PATH } from '../bn254Advisory'

/**
 * Points from the privacy summary to the tracker. A status signal, so it
 * leads the section it sits in.
 */
export function Bn254EvacuationBanner({ className }: { className?: string }) {
  return (
    <PrimaryCard asChild className={cn('block', className)}>
      <CustomLink
        variant="plain"
        underline={false}
        href={BN254_EVACUATION_PATH}
        className="group flex items-center justify-between gap-4"
      >
        <span className="flex flex-col gap-1">
          <span className="font-medium text-2xs text-brand-deep uppercase">
            BN254 advisory{DOT_SEPARATOR}
            {formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'date' })}
          </span>
          <span className="font-semibold text-heading-18 underline-offset-4 group-hover:underline md:text-heading-20">
            Track what BN254 privacy protocols hold since the advisory
          </span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-secondary transition-colors group-hover:bg-divider">
          <ArrowRightIcon className="size-4 fill-current" />
        </span>
      </CustomLink>
    </PrimaryCard>
  )
}
