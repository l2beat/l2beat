import { CropFindings, CropNote } from '~/components/garden/CropFindings'
import { CropPlant } from '~/components/garden/CropPlant'
import { CROP_INK, CROP_SWATCH } from '~/components/garden/cropPalette'
import type { GardenListing, ResolvedCrops } from '~/components/garden/crops'
import {
  type CropEntry,
  getCropStatusText,
  toCropEntries,
} from '~/components/garden/crops'
import { useEntranceHold } from '~/components/garden/useEntranceHold'
import { cn } from '~/utils/cn'
import { gardenVerdictText } from '../sectionCopy'

export function CropsBed({
  crops,
  listing,
  ossification,
}: {
  crops: ResolvedCrops
  listing: GardenListing
  ossification: string[]
}) {
  const entries = toCropEntries(crops, ossification)
  const entranceHold = useEntranceHold()

  return (
    <div className={cn('@container', entranceHold)}>
      <Verdict listing={listing} entries={entries} />
      <div className="mt-4 divide-y divide-divider border-divider border-y">
        {entries.map((entry, index) => (
          <CropRow key={entry.definition.key} entry={entry} index={index} />
        ))}
      </div>
      {entries.map(({ definition }) => (
        <CropNote
          key={definition.key}
          note={definition.note}
          className="mt-4 text-pretty @min-[520px]:text-paragraph-13 text-paragraph-14"
        />
      ))}
    </div>
  )
}

function CropRow({ entry, index }: { entry: CropEntry; index: number }) {
  const { definition, evaluation, ossification } = entry
  return (
    <div className="grid @min-[640px]:grid-cols-[250px_1fr] items-start @min-[640px]:gap-6 gap-3 py-5">
      <div className="flex items-center gap-3">
        <CropPlant
          status={evaluation.status}
          sentiment={evaluation.sentiment}
          delay={index * 0.05}
          motion="grow"
          width={36}
          className="-ml-1 shrink-0"
        />
        <div>
          <h3 className="mb-0.5 text-heading-16">{definition.label}</h3>
          <p
            className={cn(
              'font-semibold text-paragraph-14',
              evaluation.sentiment === 'warning'
                ? 'text-warning dark:text-crop-warning-ink'
                : CROP_INK[evaluation.sentiment],
            )}
          >
            {getCropStatusText(evaluation.status, evaluation.sentiment)}
          </p>
        </div>
      </div>
      <div className="space-y-4 text-pretty text-paragraph-14">
        <CropFindings evaluation={evaluation} ossification={ossification} />
      </div>
    </div>
  )
}

/** The verdict as a headline, with a swatch per crop so the tally can be read at a glance. */
function Verdict({
  listing,
  entries,
}: {
  listing: GardenListing
  entries: CropEntry[]
}) {
  const goodCount = entries.filter(
    (e) => e.evaluation.sentiment === 'good',
  ).length
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <p
        className={cn(
          'font-bold text-heading-18 leading-tight',
          listing === 'listed' ? 'text-garden-accent' : 'text-primary',
        )}
      >
        {gardenVerdictText(listing)}
      </p>
      <div className="flex items-center gap-2">
        <span className="@min-[520px]:text-paragraph-13 text-paragraph-14 text-secondary">
          {goodCount} of {entries.length} rated good
        </span>
        <span className="flex gap-1" aria-hidden>
          {entries.map((entry) => (
            <span
              key={entry.definition.key}
              title={entry.definition.label}
              className={cn(
                'h-2 w-5 rounded-sm',
                CROP_SWATCH[entry.evaluation.sentiment],
              )}
            />
          ))}
        </span>
      </div>
    </div>
  )
}
