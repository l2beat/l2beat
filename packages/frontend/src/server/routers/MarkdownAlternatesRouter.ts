import express from 'express'
import { SITE_NAME_WITH_FORMER } from '~/consts/siteName'
import {
  LIQUID_STAKING_DESCRIPTION,
  PRIVACY_SUMMARY_DESCRIPTION,
  ZK_CATALOG_DESCRIPTION,
} from '~/consts/summaryPageDescriptions'
import { BN254_DESCRIPTION } from '~/pages/bn254/bn254Copy'
import { getBn254ListSections } from '~/server/markdown/list-pages/getBn254ListSections'
import { getInteropListSections } from '~/server/markdown/list-pages/getInteropListSections'
import { getLiquidStakingListSections } from '~/server/markdown/list-pages/getLiquidStakingListSections'
import { getOssificationListSections } from '~/server/markdown/list-pages/getOssificationListSections'
import { getPrivacyListSections } from '~/server/markdown/list-pages/getPrivacyListSections'
import { getScalingListSections } from '~/server/markdown/list-pages/getScalingListSections'
import { getZkListSections } from '~/server/markdown/list-pages/getZkListSections'
import {
  type LinkListSection,
  renderLinkListMarkdown,
} from '~/server/markdown/listPageMarkdown'
import {
  serveMarkdown,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import { TRUSTED_SETUP_FRAMEWORK_LINK } from '~/server/markdown/zkSectionBodies'
import {
  LIST_PAGES_WITH_MARKDOWN,
  type ListPageWithMarkdown,
} from '~/utils/getMarkdownAlternatePath'

/**
 * Markdown versions of the pages that list what ETHBEAT tracks, at the page
 * URL plus `.md` as the llms.txt spec recommends. llms.txt links here instead
 * of listing every project itself, so it stays small enough to fit in context
 * while an agent can still map a project name to its page.
 *
 * The page URL itself answers with the same markdown when Accept prefers it,
 * and falls through to the HTML page otherwise.
 */
export function createMarkdownAlternatesRouter(
  alternates: MarkdownAlternate[] = MARKDOWN_ALTERNATES,
) {
  const router = express.Router()

  for (const alternate of alternates) {
    const getMarkdown = async () =>
      renderLinkListMarkdown(alternate, await alternate.getSections())

    router.get(alternate.path, serveMarkdown(getMarkdown))
    router.get(
      toPagePath(alternate.path),
      serveMarkdownIfPreferred(getMarkdown),
    )
  }

  return router
}

function toPagePath(alternatePath: MarkdownAlternatePath) {
  return alternatePath.slice(0, -'.md'.length)
}

export type MarkdownAlternatePath = `${ListPageWithMarkdown}.md`

export interface MarkdownAlternate {
  path: MarkdownAlternatePath
  title: string
  summary: string
  /** The intro the HTML page shows above its table. */
  notes?: string
  getSections: () => Promise<LinkListSection[]>
}

/** Keyed by the registry, so every list page registered as having markdown gets its document. */
const LIST_PAGE_DOCUMENTS: Record<
  ListPageWithMarkdown,
  Omit<MarkdownAlternate, 'path'>
> = {
  '/layer2s/summary': {
    title: `Scaling projects on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Every layer 2 and layer 3 tracked by ETHBEAT, with category, stage, stack and host chain. Each link is the project page.',
    getSections: getScalingListSections,
  },
  '/zk-catalog': {
    title: `ZK catalog on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Zero-knowledge proving systems used by tracked projects, with their creators, trusted setups and onchain verifiers.',
    notes: [
      ZK_CATALOG_DESCRIPTION,
      '',
      `Trusted setup risks (green, yellow, red) follow the ${TRUSTED_SETUP_FRAMEWORK_LINK}.`,
    ].join('\n'),
    getSections: getZkListSections,
  },
  '/bn254': {
    title: `BN254 exposure on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Projects whose proofs are verified over the BN254 elliptic curve, grouped by who can change the contracts that hold funds, with the value each secures and its published risk assessment.',
    notes: BN254_DESCRIPTION,
    getSections: getBn254ListSections,
  },
  '/privacy/summary': {
    title: `Privacy protocols on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Privacy protocols on Ethereum and its layer 2s tracked by ETHBEAT, with their category and exit window.',
    notes: PRIVACY_SUMMARY_DESCRIPTION,
    getSections: getPrivacyListSections,
  },
  '/interop/summary': {
    title: `Interoperability protocols on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Cross-chain protocols tracked by ETHBEAT, with their type and the bridge types they use.',
    notes:
      'Token pages live at /tokens/{id}/{issuer}/{symbol}, where {id} is case-sensitive and alone identifies the token. Token ids come from the database, so they are not listed here: take them from the token links on the protocol pages.',
    getSections: getInteropListSections,
  },
  '/defi/liquid-staking': {
    title: `Liquid staking protocols on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'Ethereum liquid staking protocols tracked by ETHBEAT, with their minting, node operator, backing, oracle, exit and upgrade risks.',
    notes: LIQUID_STAKING_DESCRIPTION,
    getSections: getLiquidStakingListSections,
  },
  '/ossification': {
    title: `Ossification on ${SITE_NAME_WITH_FORMER}`,
    summary:
      'How long the critical contracts of each tracked project have gone unchanged, and how much value they secured meanwhile, with the exit window where the project has one.',
    notes: [
      "Ossification measures how battle-tested the code securing a project is: the share of recorded code-bug exploits ([published, onchain-verified dataset](https://github.com/l2beat/ossification-dataset)) whose exploited code was younger than the project's critical contracts are today. The clock starts at the ossification genesis, and every critical change resets it. Battle-tested exposure is the value they secured over the unchanged period, in USD-years.",
      '',
      'Ossification is not calculated while any critical contract lacks verified source code. Critical changes per year count the trailing 36 months, or the time since the ossification genesis if shorter. The exit window is how long users have to leave before a permitted critical change takes effect; it does not affect ossification.',
    ].join('\n'),
    getSections: getOssificationListSections,
  },
}

/** The registry already leaves out pages that are switched off, which would be 404s. */
export const MARKDOWN_ALTERNATES: MarkdownAlternate[] =
  LIST_PAGES_WITH_MARKDOWN.map((page) => ({
    path: `${page}.md`,
    ...LIST_PAGE_DOCUMENTS[page],
  }))
