import type { TrustedSetup } from '@l2beat/config'

const STRENGTH: Record<TrustedSetup['risk'], number> = {
  red: 0,
  yellow: 1,
  green: 2,
  'N/A': 3,
}

/** Sorts trusted setups from the weakest to the strongest. */
export function compareTrustedSetups(
  a: Pick<TrustedSetup, 'risk'>,
  b: Pick<TrustedSetup, 'risk'>,
): number {
  return STRENGTH[a.risk] - STRENGTH[b.risk]
}
