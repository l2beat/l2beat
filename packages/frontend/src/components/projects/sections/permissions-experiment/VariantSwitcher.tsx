import { cn } from '~/utils/cn'
import { SECTION_VARIANTS, type SectionVariant } from './linkIndex'

/**
 * Prototype-only switcher (ETH-15290). Plain links, so each variant is a
 * full server render and the URL can be shared.
 */
export function VariantSwitcher({
  current,
  sectionId,
}: {
  current: SectionVariant
  sectionId: string
}) {
  return (
    <nav
      aria-label="Layout prototype"
      className="mb-6 flex flex-wrap items-center gap-1.5 rounded-lg border border-divider border-dashed p-2"
    >
      <span className="mr-1 font-semibold text-label-value-12 uppercase">
        Prototype layout
      </span>
      {SECTION_VARIANTS.map((v) => (
        <a
          key={v.id}
          href={`?pcv=${v.id}#${sectionId}`}
          aria-current={v.id === current ? 'true' : undefined}
          className={cn(
            'rounded px-2 py-1 font-medium text-label-value-13',
            v.id === current
              ? 'bg-brand text-white'
              : 'bg-surface-secondary text-primary hover:bg-surface-tertiary',
          )}
        >
          {v.label}
        </a>
      ))}
    </nav>
  )
}
