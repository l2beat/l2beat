import { formatInteger } from '@l2beat/shared-pure'
import { Badge, badgeVariants } from '~/components/badge/Badge'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { Callout } from '~/components/Callout'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { anonymitySetCoverageNote } from '~/components/projects/sections/sectionCopy'
import { UserIcon } from '~/icons/User'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import { trimTrailingZeros } from '~/utils/trimTrailingZeros'
import { getAnonymitySetSyncingNote } from './summary/components/anonymitySetTooltip'

interface Props {
  anonymitySet: PrivacyAnonymitySetSummary
  variant: 'table' | 'header'
}

export function PrivacyAnonymitySetValue({ anonymitySet, variant }: Props) {
  if (anonymitySet.status === 'syncing') {
    return (
      <Badge type="gray" size="small">
        Syncing
      </Badge>
    )
  }
  if (anonymitySet.status === 'unavailable') {
    return <NoDataBadge />
  }
  if (anonymitySet.status === 'not-applicable') {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={badgeVariants({ type: 'gray', size: 'small' })}
          >
            N/A
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-[320px]">
          {anonymitySet.description}
        </TooltipContent>
      </Tooltip>
    )
  }
  if (anonymitySet.status === 'too-small') {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={badgeVariants({ type: 'gray', size: 'small' })}
          >
            Too small
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-[320px]">
          Too few users to track exactly.
        </TooltipContent>
      </Tooltip>
    )
  }

  const { series } = anonymitySet
  const formatted = formatInteger(anonymitySet.value)
  // The header drops padded zeros like its other counts; the table keeps its format.
  const displayValue =
    variant === 'header' ? trimTrailingZeros(formatted) : formatted
  const syncingNote = getAnonymitySetSyncingNote(anonymitySet)
  const coverageNote = anonymitySetCoverageNote(
    anonymitySet.coverage,
    ANONYMITY_SET_WINDOW_DAYS,
  )

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={
            variant === 'header'
              ? 'inline-flex flex-col max-md:items-end max-md:text-right md:items-start md:gap-1 md:text-left'
              : 'inline-flex flex-col items-end justify-center text-right'
          }
          aria-label={
            series.headlineLabel === undefined
              ? displayValue
              : `${displayValue}, ${series.headlineLabel}`
          }
        >
          <span
            className={
              variant === 'header'
                ? 'tabular-nums leading-none'
                : 'font-medium text-xs leading-[15px] md:text-sm md:leading-[1.2]'
            }
          >
            {displayValue}
          </span>
          {series.headlineLabel !== undefined && (
            <span
              className={
                variant === 'header'
                  ? 'whitespace-pre-line font-medium text-paragraph-12 text-secondary leading-normal'
                  : 'whitespace-pre-line text-[13px] text-secondary leading-[14px] md:text-xs md:leading-[15px]'
              }
            >
              {series.headlineLabel}
            </span>
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent className="max-w-[380px]">
        <span className="text-heading-16 tabular-nums">{displayValue}</span>
        <p className="mt-1 text-primary">{series.description}</p>
        {syncingNote !== undefined && (
          <p className="mt-2 text-secondary">{syncingNote}</p>
        )}
        {coverageNote !== undefined && (
          <p className="mt-2 text-secondary">{coverageNote}</p>
        )}
        <Callout
          compact
          className="mt-2"
          color="purple"
          icon={<UserIcon className="fill-purple-450" />}
          body={
            <div className="flex flex-col gap-2 text-primary">
              <div className="flex flex-col gap-1">
                <span className="font-medium">
                  How to reach an anonymity set of {displayValue}:
                </span>
                <ol className="ml-4 list-decimal space-y-1">
                  {series.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <p className="border-purple-450/30 border-t pt-2">
                {variant === 'header'
                  ? 'Network, browser and RPC choices matter too. See How to stay private below.'
                  : 'Network, browser and RPC choices matter too. Each project page gives its advice under How to stay private.'}
              </p>
            </div>
          }
        />
      </TooltipContent>
    </Tooltip>
  )
}
