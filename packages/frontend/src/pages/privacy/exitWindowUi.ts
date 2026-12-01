import type { PrivacyExitChannelId } from '@l2beat/config'
import {
  PRIVACY_EXIT_WINDOW_ANCHOR,
  PRIVACY_METHODOLOGY_PATH,
} from './methodology/paths'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from './privacySummaryColumns'

/** Copy of the Exit window section, shared by the HTML and the markdown. */
export const EXIT_WINDOW = {
  sectionId: PRIVACY_COLUMN_SECTION_IDS.exitWindow,
  title: 'Exit window',
  intro: `${PRIVACY_COLUMN_DESCRIPTIONS.exitWindow} The shortest of three channels sets it.`,
  methodologyLink: 'How we rate each channel',
  methodologyHref: `${PRIVACY_METHODOLOGY_PATH}#${PRIVACY_EXIT_WINDOW_ANCHOR}`,
  /** In the order the methodology defines them. */
  channels: [
    { id: 'onchain', label: 'Onchain' },
    { id: 'app', label: 'App' },
    { id: 'servers', label: 'Servers' },
  ] satisfies { id: PrivacyExitChannelId; label: string }[],
} as const
