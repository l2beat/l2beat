import type { AuditReading } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'

/**
 * How a section of the project page reads the audit reports and what code
 * it counts. Protocol-only code leaves out well-known external libraries
 * and reads the reports strictly; the relaxed report reading leaves the
 * libraries out too and also counts code a report only implies; with libs
 * is the strict reading of everything deployed. The readings themselves are
 * in docs/superpowers/specs/2026-11-17-audit-scope-explicitness-design.md.
 */
export type AuditsReadingMode = 'protocolOnly' | 'relaxed' | 'withLibs'

export const AUDITS_READING_MODES: AuditsReadingMode[] = [
  'protocolOnly',
  'relaxed',
  'withLibs',
]

export const AUDITS_READING_MODE_META: Record<
  AuditsReadingMode,
  { label: string; description: string }
> = {
  protocolOnly: {
    label: 'Protocol-only code',
    description:
      'Only code that an audit report explicitly includes counts as audited. The code of well-known external libraries (OpenZeppelin, Solady, solmate, Safe, forge-std) is left out.',
  },
  relaxed: {
    label: 'Relaxed report reading',
    description:
      'Also counts code that no report names, when code a report does name depends on it. The code of well-known external libraries is left out.',
  },
  withLibs: {
    label: 'With libs (strict)',
    description:
      'Only code that an audit report explicitly includes counts as audited, and library code is counted like the rest.',
  },
}

/** The reading of the scope a mode is built on. */
export function toAuditReading(mode: AuditsReadingMode): AuditReading {
  return mode === 'relaxed' ? 'relaxed' : 'strict'
}

export function leavesOutLibraries(mode: AuditsReadingMode): boolean {
  return mode !== 'withLibs'
}

/** The three-way choice of a section, with what the choice means beside it. */
export function AuditsReadingModeToggle({
  mode,
  setMode,
  className,
}: {
  mode: AuditsReadingMode
  setMode: (mode: AuditsReadingMode) => void
  className?: string
}) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-x-4 gap-y-2', className)}
    >
      <fieldset className="inline-flex flex-wrap rounded-md border border-divider p-0.5">
        <legend className="sr-only">Reading of the audit reports</legend>
        {AUDITS_READING_MODES.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            onClick={() => setMode(option)}
            className={cn(
              'whitespace-nowrap rounded px-3 py-1 font-medium text-[13px]',
              mode === option
                ? 'bg-brand text-white'
                : 'text-primary hover:bg-surface-secondary',
            )}
          >
            {AUDITS_READING_MODE_META[option].label}
          </button>
        ))}
      </fieldset>
      <span className="text-[13px] text-secondary">
        {AUDITS_READING_MODE_META[mode].description}
      </span>
    </div>
  )
}
