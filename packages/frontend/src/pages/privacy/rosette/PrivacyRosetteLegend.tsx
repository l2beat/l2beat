import { CustomLink } from '~/components/link/CustomLink'
import { PARTY_RATING } from '~/components/parties/partyDetails'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import type { RosetteValue } from '~/components/rosette/types'
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { PRIVACY_METHODOLOGY_PATH } from '../methodology/paths'

const LEGEND = [
  {
    sentiment: 'good',
    label: 'Low risk',
    description: 'You face little or no risk from this party.',
  },
  {
    sentiment: 'warning',
    label: 'Limited protection',
    description: 'You may need a fallback or have only partial protection.',
  },
  {
    sentiment: 'bad',
    label: 'High risk',
    description:
      'A party can expose a secret, block an action or take control of your funds or account.',
  },
] as const
const EXAMPLE_ROSETTE: RosetteValue[] = [
  'Public',
  'App',
  'Servers',
  'Keyholders',
  'Codebreaker',
].map((name, i) => ({
  name,
  value: '',
  sentiment: LEGEND[i % 3]?.sentiment ?? 'good',
}))
export function PrivacyRosetteLegend({ className }: { className?: string }) {
  return (
    <PrimaryCard
      className={cn('flex items-start gap-3 lg:items-center', className)}
    >
      <PizzaRosetteIcon
        values={EXAMPLE_ROSETTE}
        className="size-10 shrink-0"
        background={false}
        disableSectionLinking
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:gap-8">
        <div className="lg:w-64 lg:shrink-0">
          <h2 className="font-semibold text-heading-16">Sovereignty</h2>
          <p className="mt-1 text-pretty text-label-value-13 text-secondary leading-4">
            {PARTY_RATING} Open a rosette to see each power. A dash means it
            does not apply. A question mark means it is still under review.{' '}
            <CustomLink href={PRIVACY_METHODOLOGY_PATH}>
              Read the methodology
            </CustomLink>
          </p>
        </div>
        <ul className="grid min-w-0 flex-1 gap-x-6 gap-y-2 md:grid-cols-3">
          {LEGEND.map(({ sentiment, description, label }) => (
            <li
              key={sentiment}
              className="flex items-start gap-2 text-label-value-13 text-secondary leading-4"
            >
              <span
                className={cn(
                  'mt-[3px] size-2.5 shrink-0 rounded-xs',
                  sentimentToOpaqueBgColor(sentiment),
                )}
              />
              <span>
                <span className="font-medium text-primary">{label}</span>{' '}
                {description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </PrimaryCard>
  )
}
