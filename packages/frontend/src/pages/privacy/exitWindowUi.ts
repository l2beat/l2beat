import type { PrivacyExitChannelId } from '@l2beat/config'
import {
  PRIVACY_EXIT_WINDOW_ANCHOR,
  PRIVACY_METHODOLOGY_PATH,
} from './methodology/paths'

/**
 * Copy of the Exit window section, shared by the HTML and the markdown. Every
 * project page loads this file. Importing a file here that project pages did
 * not load before, like the column descriptions or the walkaway test, costs
 * each of them one more JS chunk (e2e/nav-perf).
 */
export const EXIT_WINDOW = {
  title: 'Exit window',
  intro:
    'The time a user has on each channel before anyone else can move their funds or block their exit. The shortest sets the exit window.',
  methodologyLink: 'How we rate each channel',
  methodologyHref: `${PRIVACY_METHODOLOGY_PATH}#${PRIVACY_EXIT_WINDOW_ANCHOR}`,
  /** In the order the methodology defines them. */
  channels: [
    { id: 'onchain', label: 'Onchain' },
    { id: 'app', label: 'App' },
    { id: 'servers', label: 'Servers' },
  ] satisfies { id: PrivacyExitChannelId; label: string }[],
} as const
