import type { PrivacyAdversaryId } from '@l2beat/config'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { WATCHERS } from '../trips/trips'
import type { Trip, Verdict } from '../trips/types'
import { VERDICT_TEXT, VerdictDot } from './marks'

/** The five verdicts. Opening one also lights up its stops on the map. */
export function WatcherPanel({
  trip,
  other,
  watcher,
  onWatcher,
}: {
  trip: Trip
  other: Trip | undefined
  watcher: PrivacyAdversaryId | undefined
  onWatcher: (id: PrivacyAdversaryId) => void
}) {
  return (
    <div>
      <h3 className="text-heading-20">{trip.question}</h3>
      <p className="mt-1 text-paragraph-14 text-secondary">
        Tap a watcher to light up its stops.
        {trip.projected && ' These verdicts are our projection for a design.'}
      </p>
      <ul className="mt-3 border-divider border-t">
        {WATCHERS.map(({ id, name }) => {
          const verdict = trip.verdicts[id]
          const before = other?.verdicts[id]
          const open = watcher === id
          return (
            <li key={id} className="border-divider border-b">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => onWatcher(id)}
                className="flex w-full items-center gap-2.5 py-3 text-left text-label-value-15 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <VerdictDot verdict={verdict} />
                <span className="font-medium">{name}</span>
                <span className="ml-auto text-right">
                  <span
                    className={cn('font-bold', VERDICT_TEXT[verdict.sentiment])}
                  >
                    {verdict.value}
                  </span>
                  {before && before.sentiment !== verdict.sentiment && (
                    <span className="mt-1 block text-label-value-12 text-secondary">
                      {other?.name}: {before.value}
                    </span>
                  )}
                </span>
                <ChevronIcon
                  className={cn(
                    'size-3 shrink-0 fill-secondary transition-transform motion-reduce:transition-none',
                    open && 'rotate-180',
                  )}
                />
              </button>
              {open && <VerdictDetails verdict={verdict} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function VerdictDetails({ verdict }: { verdict: Verdict }) {
  return (
    <div className="flex flex-col gap-2 pb-4 pl-[22px] text-paragraph-14">
      {verdict.note && <p>{verdict.note}</p>}
      {verdict.advised && (
        <p className="text-secondary">
          The review, on the advised trip: {verdict.advised}.
        </p>
      )}
      <p>“{verdict.short}”</p>
      {verdict.asks ? (
        <ul className="list-disc pl-4">
          {verdict.asks.map((ask) => (
            <li key={ask}>{ask}</li>
          ))}
        </ul>
      ) : (
        <p>“{verdict.more}”</p>
      )}
    </div>
  )
}
