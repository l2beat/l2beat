/**
 * Shared CROPS wording, so identical claims read identically everywhere. The
 * license claim is generated from the OSI list instead - see `license`.
 */
export const CROP_NOTES = {
  passesWalkawayTest: (detail?: string) =>
    detail
      ? `Passes the walkaway test: ${detail}`
      : 'Passes the walkaway test.',
  infiniteExitWindow:
    'The core contracts are immutable and cannot be paused, so the exit window is infinite.',
  /** Immutable contracts alone say nothing about app or server control. */
  immutableCore: 'The core contracts are immutable and cannot be paused.',
  notReviewed: {
    circuitBreakers: 'Circuit breakers and rate limits.',
  },
}
