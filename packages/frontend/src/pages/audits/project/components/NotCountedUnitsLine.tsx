import { useState } from 'react'
import { ChevronIcon } from '~/icons/Chevron'
import type {
  AuditReading,
  AuditsUnitEntry,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { UnitRow } from './UnitRow'

/**
 * The units of a source that are left out of the counts, collapsed into one
 * line: interfaces always, library code while libraries are hidden. Opening
 * the line lists them as full rows.
 */
export function NotCountedUnitsLine({
  slug,
  units,
  reading,
}: {
  slug: string
  units: AuditsUnitEntry[]
  reading?: AuditReading
}) {
  const [open, setOpen] = useState(false)
  if (units.length === 0) return null
  const interfaces = units.filter((unit) => unit.notCounted).length
  const libraries = units.length - interfaces
  const parts = [
    interfaces > 0 && plural(interfaces, 'interface', 'interfaces'),
    libraries > 0 && plural(libraries, 'library unit', 'library units'),
  ].filter((part) => part !== false)
  return (
    <div className="border-divider border-t">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-1.5 bg-not-counted-stripes px-3 py-1.5 text-left text-secondary text-xs hover:text-primary"
      >
        <ChevronIcon
          className={cn(
            'size-2.5 shrink-0 transition-transform',
            open ? 'rotate-0' : '-rotate-90',
          )}
        />
        <span className="font-medium">Not counted ({units.length}):</span>
        <span>{parts.join(', ')}</span>
      </button>
      {open &&
        units.map((unit) => (
          <UnitRow key={unit.id} slug={slug} unit={unit} reading={reading} />
        ))}
    </div>
  )
}

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`
}
