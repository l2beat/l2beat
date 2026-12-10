/** Summary table column tooltips, also quoted by the methodology page. */
export const PRIVACY_COLUMN_DESCRIPTIONS = {
  trustedSetup:
    "Trusted setup used by the project's proving system and its risk.",
  exitWindow:
    'Time a user has before anyone else can move their funds or block their exit.',
  walkawayTest:
    'The walkaway test says whether users can still fully use the protocol if every centralized participant disappears.',
  reproducibility:
    'Whether the deployed contracts, verifiers, enclave images and the reference app rebuild from public source and match what runs.',
} as const

/** The project page sections behind a value, which its table cell and the page's stat link to. */
export const PRIVACY_COLUMN_SECTION_IDS = {
  trustedSetup: 'trusted-setups',
  exitWindow: 'exit-window',
} as const
