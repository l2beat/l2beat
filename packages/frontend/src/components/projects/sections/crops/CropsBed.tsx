import { useEffect, useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '~/components/core/Collapsible'
import { CropFindings } from '~/components/garden/CropFindings'
import { CropPlant } from '~/components/garden/CropPlant'
import { CROP_INK } from '~/components/garden/cropPalette'
import type { GardenListing, ResolvedCrops } from '~/components/garden/crops'
import {
  CROP_COLUMNS,
  type CropEntry,
  getCropStatusText,
  toCropEntries,
} from '~/components/garden/crops'
import { useEntranceHold } from '~/components/garden/useEntranceHold'
import { ChevronIcon } from '~/icons/Chevron'
import { CROPS_REVIEW_ID } from '~/pages/garden/paths'
import { cn } from '~/utils/cn'
import { gardenVerdictText } from '../sectionCopy'

// Layout follows the section's own width (container queries), because the
// side nav collapsing under 1200px makes a landscape tablet wider than a 13"
// laptop.

/** Seconds between neighbouring plants; longer and the last one feels late. */
const STAGGER = 0.05

const REVIEW_HASH = `#${CROPS_REVIEW_ID}`

/**
 * The four plants with only their names and ratings. The findings stay closed
 * until asked for, so the picture is not buried in text.
 */
export function CropsBed({
  crops,
  listing,
  ossification,
}: {
  crops: ResolvedCrops
  listing: GardenListing
  ossification: string[]
}) {
  const inGarden = listing === 'listed'
  const entries = toCropEntries(crops, ossification)
  const entranceHold = useEntranceHold()
  const [isOpen, setIsOpen] = useState(false)

  // The CROPS guide links straight to the review, so it must not land on a closed one.
  useEffect(() => {
    const openIfLinked = () => {
      if (window.location.hash === REVIEW_HASH) setIsOpen(true)
    }
    openIfLinked()
    window.addEventListener('hashchange', openIfLinked)
    return () => window.removeEventListener('hashchange', openIfLinked)
  }, [])

  return (
    <Collapsible
      id={CROPS_REVIEW_ID}
      open={isOpen}
      onOpenChange={setIsOpen}
      className="@container scroll-mt-section-nav-card"
    >
      <p
        className={cn(
          'font-bold text-heading-20 leading-tight',
          inGarden ? 'text-garden-accent' : 'text-primary',
        )}
      >
        {gardenVerdictText(listing)}
      </p>
      <div
        className={cn(
          'relative mt-4 overflow-hidden rounded-xl border',
          inGarden
            ? 'border-garden-border'
            : 'border-divider dark:border-transparent',
          entranceHold,
        )}
      >
        <Backdrop inGarden={inGarden} />
        <div className="relative grid grid-cols-4 items-end pt-10">
          {entries.map((entry, index) => (
            <Plant key={entry.definition.key} entry={entry} index={index} />
          ))}
        </div>
        <Soil />
      </div>
      <div className="mt-3 grid grid-cols-4 @min-[520px]:gap-x-3 gap-x-1 text-center">
        {entries.map((entry) => (
          <CropRating key={entry.definition.key} entry={entry} />
        ))}
      </div>
      <CollapsibleTrigger className="mt-5 flex cursor-pointer items-center gap-1.5 font-medium text-link text-paragraph-15 hover:underline">
        {isOpen ? 'Hide the full review' : 'Dig into the full review'}
        <ChevronIcon className="group-data-[state=open]/Collapsible:-rotate-180 size-3 fill-current transition-transform duration-200" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-3 divide-y divide-divider border-divider border-t">
          {entries.map((entry) => (
            <CropReview key={entry.definition.key} entry={entry} />
          ))}
        </div>
      </CollapsibleContent>
      {CROP_COLUMNS.map(
        ({ key, shortNote }) =>
          shortNote && (
            <p
              key={key}
              className="mt-4 text-pretty text-paragraph-13 text-secondary"
            >
              {shortNote}
            </p>
          ),
      )}
    </Collapsible>
  )
}

function Plant({ entry, index }: { entry: CropEntry; index: number }) {
  const { evaluation } = entry
  return (
    <div
      // The name and rating stand right below as text.
      aria-hidden
      // The mound's centre sits 11.5% of the plant's height above its base;
      // shifting by that buries the lower half in the soil, so it reads as planted.
      className="flex translate-y-[11.5%] justify-center"
    >
      <CropPlant
        status={evaluation.status}
        sentiment={evaluation.sentiment}
        delay={index * STAGGER}
        width={86}
        soil="plain"
        className="@max-[519.9px]:[&>svg]:h-[71px] @max-[519.9px]:[&>svg]:w-[60px]"
      />
    </div>
  )
}

function CropRating({ entry }: { entry: CropEntry }) {
  return (
    <div>
      <p className="font-bold @min-[520px]:text-paragraph-15 text-xs leading-tight">
        {entry.definition.label}
      </p>
      <CropStatus entry={entry} className="mt-1" />
    </div>
  )
}

function CropReview({ entry }: { entry: CropEntry }) {
  return (
    <div className="grid @min-[620px]:grid-cols-[180px_minmax(0,1fr)] gap-x-6 gap-y-2 py-4">
      <div>
        <h3 className="font-bold text-paragraph-15 leading-tight">
          {entry.definition.label}
        </h3>
        <CropStatus entry={entry} className="mt-1" />
      </div>
      <CropFindings
        evaluation={entry.evaluation}
        ossification={entry.ossification}
      />
    </div>
  )
}

function CropStatus({
  entry: { evaluation },
  className,
}: {
  entry: CropEntry
  className?: string
}) {
  return (
    <p
      className={cn(
        'font-bold text-xs uppercase leading-tight',
        CROP_INK[evaluation.sentiment],
        className,
      )}
    >
      {getCropStatusText(evaluation.status, evaluation.sentiment)}
    </p>
  )
}

function Backdrop({ inGarden }: { inGarden: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        'absolute inset-0',
        inGarden ? 'bg-garden-sky' : 'bg-surface-secondary/40',
      )}
    >
      <svg
        className="absolute inset-x-0 bottom-0 h-10 w-full"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0 40 C200 15 380 55 600 32 C820 10 1000 50 1200 28 L1200 60 L0 60 Z"
          className={
            inGarden
              ? 'fill-garden-border/60'
              : 'fill-surface-secondary dark:fill-surface-secondary/60'
          }
        />
      </svg>
    </div>
  )
}

function Soil() {
  return (
    <div
      aria-hidden
      className="relative h-3 w-full bg-garden-soil [background-image:radial-gradient(circle_at_10%_60%,rgba(0,0,0,.08)_1px,transparent_1.5px),radial-gradient(circle_at_60%_30%,rgba(0,0,0,.08)_1px,transparent_1.5px)] [background-size:22px_12px,17px_12px]"
    />
  )
}
