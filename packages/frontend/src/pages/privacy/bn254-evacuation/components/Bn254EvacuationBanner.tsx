import { CustomLink } from '~/components/link/CustomLink'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { BN254_EVACUATION_PATH } from '../bn254Advisory'
import { Bn254WarningCard } from './Bn254WarningCard'

/**
 * Points from the privacy summary to the tracker. A status signal, so it
 * leads the section it sits in.
 */
export function Bn254EvacuationBanner({ className }: { className?: string }) {
  return (
    <CustomLink
      variant="plain"
      underline={false}
      href={BN254_EVACUATION_PATH}
      className={className}
    >
      <Bn254WarningCard
        dateMode="date"
        className="group relative pr-18 md:pr-20"
      >
        <span className="font-semibold text-heading-18 underline-offset-4 group-hover:underline md:text-heading-20">
          Track what BN254 privacy protocols hold since the advisory
        </span>
        <span className="-translate-y-1/2 absolute top-1/2 right-4 grid size-10 place-items-center rounded-full bg-warning/15 transition-colors group-hover:bg-warning/25 md:right-6">
          <ArrowRightIcon className="size-4 fill-current" />
        </span>
      </Bn254WarningCard>
    </CustomLink>
  )
}
