import { assert } from '@l2beat/shared-pure'
import { useRef } from 'react'
import { useEventListener } from '~/hooks/useEventListener'
import { useOnClickOutside } from '~/hooks/useOnClickOutside'
import { cn } from '~/utils/cn'
import { sentimentToFillColor } from '~/utils/sentiment'
import { useRosetteTooltipContext } from '../RosetteTooltipContext'
import type { RosetteValue } from '../types'
import { PizzaElementLink } from './PizzaElementLink'
import { PIZZA_PATHS } from './pizzaPaths'

interface Props {
  values: RosetteValue[]
  isUnderReview?: boolean
  className?: string
  background?: 'header' | 'surface' | false
  disableSectionLinking?: boolean
}

export function PizzaRosetteIcon({
  values,
  className,
  isUnderReview,
  background = 'header',
  disableSectionLinking,
}: Props) {
  const context = useRosetteTooltipContext()
  const svgRef = useRef(null)

  const [first, second, third, fourth, fifth] = values
  const setSelectedRisk = context?.setSelectedRisk
  const selectedRisk = context?.selectedRisk

  useOnClickOutside(svgRef, () => setSelectedRisk?.(undefined))
  useEventListener('scroll', () => setSelectedRisk?.(undefined))

  assert(first && second && third && fourth && fifth, 'Invalid number of risks')

  const selectRisk = (risk: RosetteValue) => {
    setSelectedRisk?.(risk)
  }

  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      aria-label="Rosette showing risk summary"
      ref={svgRef}
      onMouseLeave={() => setSelectedRisk?.(undefined)}
      onBlur={(e) => {
        if (
          !(
            e.relatedTarget instanceof Node &&
            e.currentTarget.contains(e.relatedTarget)
          )
        ) {
          setSelectedRisk?.(undefined)
        }
      }}
      className={className}
    >
      <defs>
        <clipPath id="outer-clip">
          <rect width="180" height="180" rx="90" />
        </clipPath>
        <clipPath id="inner-clip">
          <rect
            x="73.0898"
            y="-23.5745"
            width="162.422"
            height="162.422"
            rx="81.2112"
            transform="rotate(36.4535 73.0898 -23.5745)"
          />
        </clipPath>
      </defs>

      <g clipPath="url(#outer-clip)">
        {background && (
          <circle
            cx="90"
            cy="90"
            r="90"
            className={cn(
              'stroke-2 stroke-divider',
              background === 'header' && 'fill-header-secondary',
              background === 'surface' && 'fill-surface-secondary',
            )}
          />
        )}
        <g clipPath="url(#inner-clip)">
          <PizzaElementLink
            elementValue={first}
            disableSectionLinking={disableSectionLinking}
            onFocus={() => selectRisk(first)}
          >
            <path
              d={PIZZA_PATHS[0]}
              className={cn(
                'transition-opacity',
                sentimentToFillColor(first.sentiment ?? 'neutral'),
                isUnderReview && sentimentToFillColor('UnderReview'),
                selectedRisk &&
                  selectedRisk.name !== first.name &&
                  'opacity-20',
              )}
              onMouseEnter={() => selectRisk(first)}
              onTouchStart={() => selectRisk(first)}
            />
          </PizzaElementLink>

          <PizzaElementLink
            elementValue={second}
            disableSectionLinking={disableSectionLinking}
            onFocus={() => selectRisk(second)}
          >
            <path
              d={PIZZA_PATHS[1]}
              className={cn(
                'transition-opacity',
                sentimentToFillColor(second.sentiment ?? 'neutral'),
                isUnderReview && sentimentToFillColor('UnderReview'),
                selectedRisk &&
                  selectedRisk.name !== second.name &&
                  'opacity-20',
              )}
              onMouseEnter={() => selectRisk(second)}
              onTouchStart={() => selectRisk(second)}
            />
          </PizzaElementLink>

          <PizzaElementLink
            elementValue={third}
            disableSectionLinking={disableSectionLinking}
            onFocus={() => selectRisk(third)}
          >
            <path
              d={PIZZA_PATHS[2]}
              className={cn(
                'transition-opacity',
                sentimentToFillColor(third.sentiment ?? 'neutral'),
                isUnderReview && sentimentToFillColor('UnderReview'),
                selectedRisk &&
                  selectedRisk.name !== third.name &&
                  'opacity-20',
              )}
              onMouseEnter={() => selectRisk(third)}
              onTouchStart={() => selectRisk(third)}
            />
          </PizzaElementLink>

          <PizzaElementLink
            elementValue={fourth}
            disableSectionLinking={disableSectionLinking}
            onFocus={() => selectRisk(fourth)}
          >
            <path
              d={PIZZA_PATHS[3]}
              className={cn(
                'transition-opacity',
                sentimentToFillColor(fourth.sentiment ?? 'neutral'),
                isUnderReview && sentimentToFillColor('UnderReview'),
                selectedRisk &&
                  selectedRisk.name !== fourth.name &&
                  'opacity-20',
              )}
              onMouseEnter={() => selectRisk(fourth)}
              onTouchStart={() => selectRisk(fourth)}
            />
          </PizzaElementLink>

          <PizzaElementLink
            elementValue={fifth}
            disableSectionLinking={disableSectionLinking}
            onFocus={() => selectRisk(fifth)}
          >
            <path
              d={PIZZA_PATHS[4]}
              className={cn(
                'transition-opacity',
                sentimentToFillColor(fifth.sentiment ?? 'neutral'),
                isUnderReview && sentimentToFillColor('UnderReview'),
                selectedRisk &&
                  selectedRisk.name !== fifth.name &&
                  'opacity-20',
              )}
              onMouseEnter={() => selectRisk(fifth)}
              onTouchStart={() => selectRisk(fifth)}
            />
          </PizzaElementLink>

          {isUnderReview ? (
            <>
              <path
                d="M83.072 109a2.64 2.64 0 01-1.871-.79 2.64 2.64 0 01-.765-1.883c.034-7.129.263-10.001 1.69-13.465a30.4 30.4 0 018.212-10.887 36.4 36.4 0 006.776-7.321A10.7 10.7 0 0098.88 69.4a7.15 7.15 0 00-2.041-5.875 7.13 7.13 0 00-5.866-2.045c-5.35 0-7.322 4.108-7.83 8.166a2.666 2.666 0 01-2.62 2.395H64.638a2.66 2.66 0 01-2.636-2.77c.37-10.486 2.944-15.075 7.957-19.708C75.035 44.872 81.403 43 90.973 43c9.768 0 16.055 1.848 21.017 6.215a24.7 24.7 0 016.172 8.873 24.8 24.8 0 011.804 10.663 24.15 24.15 0 01-2.581 10.922 42.9 42.9 0 01-8.565 10.866l-4.916 4.686a16.4 16.4 0 00-4.931 11.351 2.64 2.64 0 01-2.615 2.423z"
                fill="#FFC107"
              />
              <path
                d="M90 138c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12"
                fill="#FFC107"
              />
            </>
          ) : null}
        </g>
      </g>
    </svg>
  )
}
