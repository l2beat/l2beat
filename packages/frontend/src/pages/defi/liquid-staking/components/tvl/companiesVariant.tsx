// PREVIEW ONLY, not to be merged: ways to show the staking companies in the
// staked breakdown, switched on the page so researchers can compare them.
import { useSyncExternalStore } from 'react'
import { cn } from '~/utils/cn'

export const COMPANIES_VARIANTS = [
  {
    id: 'now',
    label: 'Now',
    description:
      'As in the PR: the protocols, then Other stakers with the companies under it',
  },
  {
    id: 'grouped',
    label: 'A. One list',
    description:
      'One scrolling list: the protocols, then Other stakers as a checkbox with the companies under it',
  },
  {
    id: 'ranked',
    label: 'B. Ranked',
    description:
      'Protocols and companies ranked together in the bar and the list, with a checkbox for all other stakers',
  },
  {
    id: 'ranked-bars',
    label: 'C. Ranked + bars',
    description: 'B, with a bar on every row to compare the stakes',
  },
] as const

export type CompaniesVariant = (typeof COMPANIES_VARIANTS)[number]['id']

const PARAM = 'companies'
const DEFAULT: CompaniesVariant = 'now'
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
