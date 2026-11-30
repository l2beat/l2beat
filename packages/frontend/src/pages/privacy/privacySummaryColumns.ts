import type { PrivacyExitChannel } from '@l2beat/config'

/** Summary table column tooltips, also quoted by the methodology page. */
export const PRIVACY_COLUMN_DESCRIPTIONS = {
  trustedSetup:
    "Trusted setup used by the project's proving system and its risk.",
  exitWindow:
    'Time a user has before anyone else can move their funds or block their exit.',
  walkawayTest:
    'The walkaway test says whether users can still fully use the protocol if every centralized participant disappears.',
  reproducibility:
    'Whether all source code needed to audit the protocol and participate in it is published and can be used locally.',
} as const

/**
 * The exit window's channels: the tag after the value and the methodology's
 * definitions. The tag is a short label, so it renders in caps.
 */
export const PRIVACY_EXIT_CHANNEL_UI: Record<
  PrivacyExitChannel,
  { label: string; description: string }
> = {
  onchain: {
    label: 'Onchain',
    description:
      'the deployed code and everyone it gives a power to, such as multisigs, signers, sequencers and provers.',
  },
  app: {
    label: 'App',
    description:
      "the code of the app that holds the user's keys, and anyone who holds a share of them.",
  },
  servers: {
    label: 'Servers',
    description:
      "what the app signs or pays on a server's word, like a transaction, an address or a quote, and whoever holds funds in transit.",
  },
}
