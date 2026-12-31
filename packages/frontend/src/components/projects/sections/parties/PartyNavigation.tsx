import type { ProjectParties } from '@l2beat/config'
import upperFirst from 'lodash/upperFirst'
import { getPartyBlockId, PARTY_RISK } from '~/components/parties/partyDetails'
import { PIZZA_PATHS } from '~/components/rosette/pizza/pizzaPaths'
import { cn } from '~/utils/cn'
import { sentimentToFillColor, sentimentToTextColor } from '~/utils/sentiment'

// Labels follow the slices clockwise from the lower left. Keep the text
// horizontal and give the short names the same touch area as the long ones.
const LABELS = [
  { x: 110, y: 121, anchor: 'end' },
  { x: 101, y: 62, anchor: 'end' },
  { x: 160, y: 13, anchor: 'middle' },
  { x: 219, y: 62, anchor: 'start' },
  { x: 210, y: 121, anchor: 'start' },
] as const

export function PartyNavigation({
  parties,
  isUnderReview,
}: {
  parties: ProjectParties
  isUnderReview?: boolean
}) {
  return (
    <nav aria-label="Sovereignty details" className="w-80 max-w-full shrink-0">
      <svg
        viewBox="0 0 320 144"
        className="block w-full [&:has(a:focus-visible)_a:not(:focus-visible)_path]:opacity-30 hover:[&:has(a:hover)_a:not(:hover)_path]:opacity-30"
      >
        {parties.slices.map((slice, i) => {
          const label = LABELS[i]
          if (!label) return null
          const { x, y, anchor } = label
          const sentiment = isUnderReview ? 'UnderReview' : slice.sentiment
          return (
            <a
              key={slice.id}
              href={`#${getPartyBlockId(slice.id)}`}
              aria-label={`${slice.label}: ${isUnderReview ? 'Under review' : slice.value}`}
              className="group/slice cursor-pointer"
            >
              <title>{upperFirst(slice.description)}</title>
              <path
                transform="translate(106 29) scale(.6)"
                d={PIZZA_PATHS[i]}
                className={cn(
                  'motion-safe:transition-opacity',
                  sentimentToFillColor(sentiment),
                )}
              />
              <rect
                x={x - (anchor === 'end' ? 100 : anchor === 'middle' ? 50 : 0)}
                y={y - 13}
                width={100}
                height={anchor === 'middle' ? 32 : 36}
                fill="transparent"
              />
              <text
                x={x}
                y={y}
                textAnchor={anchor}
                className="fill-primary font-semibold text-[13px] uppercase tracking-wide group-hover/slice:underline group-focus-visible/slice:underline"
              >
                {slice.label}
              </text>
              <text
                x={x}
                y={y + 16}
                textAnchor={anchor}
                className={cn(
                  'fill-current font-medium text-[13px] opacity-0 group-hover/slice:opacity-100 group-focus-visible/slice:opacity-100',
                  sentimentToTextColor(sentiment, { vibrant: true }),
                )}
              >
                {isUnderReview ? 'Under review' : PARTY_RISK[sentiment]}
              </text>
            </a>
          )
        })}
      </svg>
    </nav>
  )
}
