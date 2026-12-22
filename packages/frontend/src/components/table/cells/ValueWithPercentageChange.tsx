import type { ReactNode } from 'react'
import { PercentChange } from '~/components/PercentChange'
import {
  PERIOD_LABEL,
  type PercentageChangePeriod,
} from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'

interface Props {
  children: ReactNode
  change: number | undefined
  className?: string
  changeClassName?: string
  containerClassName?: string
  changeContainerClassName?: string
  changePeriod?: PercentageChangePeriod
  showPeriod?: boolean
  /** What the change is compared to, where that is no period. */
  changeTooltip?: ReactNode
  disabledOnTouch?: boolean
}

export function ValueWithPercentageChange({
  children,
  change,
  className,
  containerClassName,
  changeClassName,
  changeContainerClassName,
  changePeriod,
  showPeriod,
  changeTooltip,
  disabledOnTouch,
}: Props) {
  const delta = change !== undefined && (
    <PercentChange
      value={change}
      className={cn('font-medium', changeContainerClassName)}
      textClassName={changeClassName}
      period={changePeriod}
      tooltip={changeTooltip}
      disabledOnTouch={disabledOnTouch}
    />
  )
  return (
    <div className={cn('flex flex-wrap items-center', containerClassName)}>
      <span className={cn('mr-1 font-bold md:text-base', className)}>
        {children}
      </span>
      {delta && showPeriod && changePeriod ? (
        <span className="inline-flex items-baseline gap-1 whitespace-nowrap">
          {delta}
          <span className="font-medium text-secondary text-xs">
            / {PERIOD_LABEL[changePeriod]}
          </span>
        </span>
      ) : (
        delta
      )}
    </div>
  )
}
