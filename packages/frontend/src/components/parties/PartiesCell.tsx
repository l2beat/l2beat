import type { PartyProperty } from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipHtmlCopyOnly,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PizzaRosetteIcon } from '~/components/rosette/pizza/PizzaRosetteIcon'
import { RiskAnalysisUnderReview } from '~/components/rosette/RiskAnalysisUnderReview'
import { RiskValue } from '~/components/rosette/RiskValue'
import { TableLink } from '~/components/table/TableLink'
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { PARTIES } from './partiesUi'
import {
  countRatings,
  PARTY_PROPERTIES,
  PARTY_RISK,
  type PartyRosetteValue,
} from './partyDetails'

interface Props {
  isUnderReview: boolean
  /** Shows the numbers that order the summary next to the rosette. */
  withCounts?: boolean
  iconClassName?: string
  linkClassName?: string
  scope?: string
  values: PartyRosetteValue[]
  /** The project page. */
  href: string
}

/** The Sovereignty rosette, linking to its section on the project page. */
export function PartiesCell({
  values,
  scope,
  href,
  isUnderReview,
  withCounts,
  iconClassName,
  linkClassName,
}: Props) {
  const { red, yellow } = countRatings(values)
  return (
    <Tooltip contentInHtml>
      <TooltipTrigger asChild disabledOnTouch>
        <TableLink
          href={`${href}#${PARTIES.sectionId}`}
          aria-label={PARTIES.title}
          className={linkClassName}
        >
          <PizzaRosetteIcon
            values={values}
            className={cn('size-6 md:size-8', iconClassName)}
            isUnderReview={isUnderReview}
            background={false}
            disableSectionLinking
          />
          {withCounts && !isUnderReview && (
            <span className="ml-2 hidden w-12 text-left font-medium text-label-value-12 text-secondary leading-4 md:block">
              {red} red
              <br />
              {yellow} yellow
            </span>
          )}
        </TableLink>
      </TooltipTrigger>
      <TooltipContent fitContent collisionPadding={16}>
        {isUnderReview ? (
          <RiskAnalysisUnderReview title={PARTIES.title} />
        ) : (
          <>
            {scope && (
              <p className="mb-2 max-w-80 text-paragraph-13">{scope}</p>
            )}
            <PowerTable values={values} />
          </>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

const properties = Object.keys(PARTY_PROPERTIES) as PartyProperty[]

function PowerTable({ values }: { values: PartyRosetteValue[] }) {
  return (
    <table className="text-left">
      <thead>
        <tr>
          <th className="pr-4 text-heading-16">{PARTIES.title}</th>
          {properties.map((property) => (
            <th key={property} className="px-2 text-center text-label-value-14">
              {PARTY_PROPERTIES[property]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {values.map((value) => (
          <tr key={value.name}>
            <th scope="row" className="pt-2.5 pr-4">
              <RiskValue {...value} />
              {value.sentiment !== 'UnderReview' && (
                <TooltipHtmlCopyOnly>
                  <p>{value.description}</p>
                </TooltipHtmlCopyOnly>
              )}
            </th>
            {properties.map((property) => {
              const risk = value.powers[property]?.sentiment ?? 'neutral'
              return (
                <td key={property} className="pt-2.5 text-center">
                  <span className="sr-only">{PARTY_RISK[risk]}</span>
                  {risk === 'UnderReview' || risk === 'neutral' ? (
                    <span aria-hidden="true" className="text-secondary">
                      {risk === 'UnderReview' ? '?' : '–'}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mx-auto block size-3 rounded-xs',
                        sentimentToOpaqueBgColor(risk),
                      )}
                    />
                  )}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
