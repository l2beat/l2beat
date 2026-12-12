import type { Source } from './sources'

/**
 * The commit of EIP-8141 that the frame transactions and leanSPHINCS
 * explainers follow. When the spec changes, re-read it, update both
 * explainers and move the pin.
 */
const SPEC_COMMIT = '2a8d5a46622e01fe04eb602965c33fdd1cc6d57f'
export const SPEC_DATE = '2026-12-11'
const SPEC_URL = `https://github.com/ethereum/EIPs/blob/${SPEC_COMMIT}/EIPS/eip-8141.md`

/** A section of EIP-8141 at the pinned commit. */
export function eip8141(section: string, anchor: string): Source {
  return { label: `EIP-8141: ${section}`, href: `${SPEC_URL}#${anchor}` }
}

const SPEC_DAY = new Date(SPEC_DATE).toLocaleDateString('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

/** The spec at the pinned commit, named by its date: a hash reads like a block. */
export const SPEC_SOURCE: Source = {
  label: `Spec as of ${SPEC_DAY}`,
  href: SPEC_URL,
}
