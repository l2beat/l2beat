import type { PartySentiment, ProjectParties } from '@l2beat/config'
import sumBy from 'lodash/sumBy'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import {
  getImprovedRosetteValues,
  getPartyImprovements,
  getPartyRosetteValues,
  getPartyStep,
  IMPROVEMENTS,
  PARTY_PROPERTIES,
  PARTY_RISK,
} from '~/components/parties/partyDetails'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import type { RosetteValue } from '~/components/rosette/types'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { openLinkedDetails } from '../openLinkedDetails'

/** What the project can change, per role, and the colour each change earns. */
export function PartyImprovements({ parties }: { parties: ProjectParties }) {
  const roles = getPartyImprovements(parties)
  const count = sumBy(roles, ({ next, later }) => next.length + later.length)
  if (count === 0) return null

  return (
    <details
      ref={openLinkedDetails}
      id={IMPROVEMENTS.detailsId}
      className="group/improvements mt-4 scroll-mt-section-nav rounded-lg border border-divider"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-2.5 marker:hidden hover:bg-surface-secondary [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 grow flex-wrap items-center justify-between gap-x-4 gap-y-0.5">
          <strong className="text-paragraph-14">{IMPROVEMENTS.title}</strong>
          <span className="flex items-center gap-3">
            <span className="text-paragraph-13 text-secondary">
              {count === 1 ? '1 change' : `${count} changes`}
            </span>
            <span className="flex items-center gap-1.5">
              <Rosette
                title={IMPROVEMENTS.today}
                values={getPartyRosetteValues(parties)}
              />
              <ArrowRightIcon className="size-3 fill-current" />
              <Rosette
                title={IMPROVEMENTS.after}
                values={getImprovedRosetteValues(parties)}
              />
            </span>
          </span>
        </span>
        <ChevronIcon className="size-3.5 shrink-0 transition-transform group-open/improvements:rotate-180" />
      </summary>
      <p className="border-divider border-t px-4 pt-3 text-paragraph-14">
        {IMPROVEMENTS.intro}{' '}
        <CustomLink href={IMPROVEMENTS.report.url}>
          {IMPROVEMENTS.report.title}
        </CustomLink>
        .
      </p>
      <ul className="divide-y divide-divider">
        {roles.map((role) => {
          const step = getPartyStep(role)
          return (
            <li key={role.id} className="px-4 py-3">
              <h3 className="flex items-center gap-1.5 font-bold text-label-value-15">
                {role.label}
                <Step from={role.from} to={role.to} />
              </h3>
              {step && (
                <p className="mt-1 text-paragraph-13 text-secondary">{step}</p>
              )}
              <Changes changes={role.next} />
              {role.later.length > 0 && (
                <>
                  <h4 className="mt-3 font-medium text-label-value-13">
                    {IMPROVEMENTS.later}
                  </h4>
                  <Changes changes={role.later} />
                </>
              )}
            </li>
          )
        })}
      </ul>
    </details>
  )
}

function Changes({
  changes,
}: {
  changes: ReturnType<typeof getPartyImprovements>[number]['next']
}) {
  return (
    <ul>
      {changes.map((change) => (
        <li key={change.text} className="mt-2 flex items-start gap-2 md:gap-4">
          <ul className="w-26 shrink-0">
            {change.powers.map(({ property, from, to }) => (
              <li
                key={property}
                className="flex h-5 items-center gap-1.5 font-semibold text-label-value-12 uppercase tracking-wide"
              >
                <Step from={from} to={to} />
                {PARTY_PROPERTIES[property]}
              </li>
            ))}
          </ul>
          <div className="min-w-0 grow text-paragraph-14 md:text-paragraph-15">
            {change.start && (
              <strong className="mb-1 block font-semibold text-label-value-12 uppercase leading-5 tracking-wide">
                {IMPROVEMENTS.start}
              </strong>
            )}
            <Markdown inline>{change.text}</Markdown>
          </div>
        </li>
      ))}
    </ul>
  )
}

function Step({ from, to }: { from: PartySentiment; to: PartySentiment }) {
  const label = `${PARTY_RISK[from]} to ${PARTY_RISK[to]}`
  return (
    <span className="flex items-center gap-1" title={label}>
      <Stick sentiment={from} />
      <ArrowRightIcon className="size-2.5 fill-current" />
      <Stick sentiment={to} />
      <span className="sr-only">{label}</span>
    </span>
  )
}

function Rosette({ title, values }: { title: string; values: RosetteValue[] }) {
  return (
    <span title={title}>
      <PizzaRosetteIcon
        values={values}
        className="size-6"
        background={false}
        disableSectionLinking
      />
      <span className="sr-only">{title}</span>
    </span>
  )
}

function Stick({ sentiment }: { sentiment: PartySentiment }) {
  return (
    <span
      className={cn(
        'h-4 w-1 shrink-0 rounded-full',
        sentimentToOpaqueBgColor(sentiment),
      )}
    />
  )
}
