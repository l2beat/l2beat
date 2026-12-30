/**
 * The frame transactions guide's opening and its contents line. Research's
 * copy, following EIP-8141 at the commit `EIP_8141_SPEC` pins. Prose is
 * Markdown.
 */

export const GUIDE_TITLE = 'How frame transactions work (EIP-8141)'

/** The page's description, also its metadata's. */
export const GUIDE_DESCRIPTION =
  'How EIP-8141 frame transactions work: execution lifecycle, proof frames, worked examples, gas accounting, public mempool rules, developer checklist, open questions, and devnets.'

export const INTRO = [
  'Today, every Ethereum transaction hardcodes a single secp256k1 signature check and a single top-level call. Frame transactions (EIP-8141) replace that fixed template with an ordered list of independent calls, called **frames**, that separate verifying a signature, approving execution, paying for gas, and running calls.',
  'Because the account’s own code decides what counts as a valid authorization, any account can switch to a post-quantum signature scheme, batch multiple calls atomically, or let a third-party sponsor pay its gas. Unlike ERC-4337, validation runs natively without bundlers or an EntryPoint contract, and unlike EIP-7702, accounts are no longer tied to an ECDSA key.',
].join('\n\n')

export const STATUS =
  'Draft specification scheduled for Bogotá (formerly paired with Heze as Hegotá). Names, gas costs, and reserved verifier addresses may still change.'

/** The guide's sections, for its contents line, their anchors and headings. */
export const GUIDE_SECTIONS = {
  lifecycle: {
    id: 'lifecycle',
    title: 'Lifecycle',
    heading: 'Transaction lifecycle',
  },
  examples: { id: 'examples', title: 'Walkthroughs', heading: 'Walkthroughs' },
  builder: {
    id: 'builder',
    title: 'Build your own',
    heading: 'Build your own',
  },
  proofs: { id: 'proofs', title: 'Proof frames', heading: 'Proof frames' },
  mempool: {
    id: 'mempool',
    title: 'Mempool rules',
    heading: 'Public mempool rules',
  },
  checklist: {
    id: 'checklist',
    title: 'Checklist',
    heading: 'Wallet and app checklist',
  },
  opcodes: { id: 'opcodes', title: 'Opcodes', heading: 'New opcodes' },
  fields: {
    id: 'fields',
    title: 'Format changes',
    heading: 'Transaction format changes',
  },
  gas: { id: 'gas', title: 'Gas', heading: 'Gas' },
  openQuestions: {
    id: 'open-questions',
    title: 'Open questions',
    heading: 'Open questions',
  },
  timeline: {
    id: 'timeline',
    title: 'Timeline and devnets',
    heading: 'Timeline and devnets',
  },
} as const

/** The guide splits into three parts, each opened by a heading. */
export const GUIDE_PARTS = {
  developers: {
    label: 'For wallet and app developers',
    description:
      'What you need to handle to relay transactions through the public mempool and verify claims safely.',
  },
  protocol: {
    label: 'Spec details and protocol status',
    description:
      'Transaction format changes, gas accounting, active core-dev debates, and live devnets.',
  },
}
