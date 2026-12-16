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
  /**
   * For privacy projects, whose exit window also counts the app and servers,
   * so immutable contracts alone do not make it infinite.
   */
  immutableCore: 'The core contracts are immutable and cannot be paused.',
  notReviewed: {
    circuitBreakers: 'Circuit breakers and rate limits.',
  },
}
