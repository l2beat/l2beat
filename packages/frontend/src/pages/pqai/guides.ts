import { FRAME_TRANSACTIONS_PATH, LEANSPHINCS_PATH } from './pqaiPaths'

export interface PqaiGuide {
  title: string
  /** The drawing beside its link at the top of /pqai. */
  illustration: 'frames' | 'tree'
  /** A few words under its link at the top of /pqai. */
  summary: string
  readNext: string
  /** For the sidebar and the phone tabs, where the title would wrap. */
  navTitle?: string
  href: string
  /** After "Read next" in the eyebrow: what the guide covers or how it reads. */
  tag: string
  /** One line on what the reader gets from it. */
  pitch: string
}

/** The PQAI guides, in reading order: frame transactions first, since
 *  leanSPHINCS is the scheme they would verify. Linked from the sidebar, the
 *  top of /pqai and the end of each guide. */
export const PQAI_GUIDES: PqaiGuide[] = [
  {
    title: 'Frame transactions',
    illustration: 'frames',
    summary: 'Proposed signature checks chosen by accounts',
    readNext: 'Proposed account support for leanSPHINCS',
    navTitle: 'Frame txs',
    href: FRAME_TRANSACTIONS_PATH,
    tag: 'EIP-8141',
    pitch:
      'Draft EIP-8141 proposal letting accounts choose their own signature check: lifecycle, proof frames, worked examples, gas, and mempool rules.',
  },
  {
    title: 'leanSPHINCS',
    illustration: 'tree',
    summary: 'Hash-based signatures in seven levels',
    readNext: 'Hashes and trees behind a signature',
    href: LEANSPHINCS_PATH,
    // The guide's level count; a test keeps it in step with the levels.
    tag: '7 levels',
    pitch:
      'The hash-based signature scheme proposed for native verification, from the core idea down to every hash, with a quiz per level.',
  },
]

export function getOtherPqaiGuides(href: string) {
  return PQAI_GUIDES.filter((guide) => guide.href !== href)
}
