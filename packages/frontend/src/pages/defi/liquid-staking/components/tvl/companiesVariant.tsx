// PREVIEW ONLY, not to be merged: ways to show the staking companies in the
// staked breakdown, switched on the page so researchers can compare them.
import { useSyncExternalStore } from 'react'
import { cn } from '~/utils/cn'

export const COMPANIES_VARIANTS = [
  {
    id: 'two-lines',
    label: 'A. Two lines',
    description: 'Every company, its kind on a second line beside the chart',
  },
  {
    id: 'one-line',
    label: 'B. One line',
    description: 'Every company on one line, its kind in the tooltip',
  },
  {
    id: 'top-three',
    label: 'C. Top 3 + more',
    description: 'The three largest on one line, the rest behind "more"',
  },
  {
    id: 'collapsed',
    label: 'D. Collapsed',
    description: 'Closed by default, opened under Other stakers',
  },
  {
    id: 'bar-only',
    label: 'E. Bar only',
    description: 'No rows: the grey segments of the bar, each with a tooltip',
  },
] as const

export type CompaniesVariant = (typeof COMPANIES_VARIANTS)[number]['id']

const PARAM = 'companies'
const DEFAULT: CompaniesVariant = 'two-lines'
const listeners = new Set<() => void>()

function read(): CompaniesVariant {
  const value = new URLSearchParams(window.location.search).get(PARAM)
  return (
    COMPANIES_VARIANTS.find((variant) => variant.id === value)?.id ?? DEFAULT
  )
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function choose(variant: CompaniesVariant) {
  const url = new URL(window.location.href)
  url.searchParams.set(PARAM, variant)
  window.history.replaceState(window.history.state, '', url)
  for (const listener of listeners) listener()
}

/** From the page's `?companies=` parameter, so a variant can be linked. */
export function useCompaniesVariant(): CompaniesVariant {
  return useSyncExternalStore(subscribe, read, () => DEFAULT)
}

export function CompaniesVariantSwitcher() {
  const current = useCompaniesVariant()
  return (
    <div className="-translate-x-1/2 fixed bottom-3 left-1/2 z-50 flex max-w-[calc(100vw-24px)] items-center gap-1 overflow-x-auto rounded-full border border-divider bg-surface-primary p-1 shadow-lg">
      <span className="shrink-0 px-2 font-semibold text-[11px] text-secondary uppercase tracking-[0.06em]">
        Preview: companies
      </span>
      {COMPANIES_VARIANTS.map((variant) => (
        <button
          key={variant.id}
          type="button"
          title={variant.description}
          onClick={() => choose(variant.id)}
          aria-pressed={variant.id === current}
          className={cn(
            'shrink-0 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 font-medium text-label-value-12 text-secondary transition-colors hover:text-primary',
            variant.id === current && 'bg-surface-secondary text-primary',
          )}
        >
          {variant.label}
        </button>
      ))}
    </div>
  )
}
