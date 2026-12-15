import express from 'express'
import { externalLinks } from '~/consts/externalLinks'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  API_MIGRATION_GUIDE_PATH,
  formatSunsetDate,
  OLD_PUBLIC_API_PATH,
  OLD_PUBLIC_API_SUNSET_AT,
  PUBLIC_API_DOCS_URL,
  PUBLIC_API_URL,
} from '~/consts/publicApi'
import {
  RENAME_ANNOUNCEMENT_PATH,
  SITE_NAME_WITH_FORMER,
} from '~/consts/siteName'
import { env } from '~/env'
import { BN254_FLOWS_PATH } from '~/pages/privacy/bn254-flows/bn254Advisory'
import {
  type LinkListSection,
  type MarkdownLink,
  renderLinkListMarkdown,
} from '~/server/markdown/listPageMarkdown'
import {
  MARKDOWN_CONTENT_TYPE,
  serveMarkdownIfPreferred,
} from '~/server/markdown/markdownAlternate'
import type { STATIC_PAGE_PATHS } from '~/server/pagePaths'
import { isServedAsMarkdown } from '~/utils/getMarkdownAlternatePath'
import type { MarkdownAlternatePath } from './MarkdownAlternatesRouter'

/**
 * Entry point for AI agents, following the llms.txt spec (https://llmstxt.org):
 * a short curated map of the site that fits in context, with detail behind
 * the links. Project lists live in the markdown alternates, not here.
 *
 * The same map is the markdown version of the homepage, which agents ask for
 * with Accept: text/markdown to find their way around the site.
 */
export function createLlmsTxtRouter() {
  const router = express.Router()
  const body = renderLinkListMarkdown(
    LLMS_TXT,
    [
      ...PAGE_SECTIONS,
      MARKDOWN_PAGES_SECTION,
      API_SECTION,
      OPTIONAL_SECTION,
    ].map(withoutUnservedMarkdown),
  )

  router.get('/llms.txt', (_req, res) => {
    res.header('Content-Type', MARKDOWN_CONTENT_TYPE).send(body)
  })

  router.get(
    '/',
    serveMarkdownIfPreferred(() => Promise.resolve(body)),
  )

  return router
}

const LLMS_TXT = {
  title: SITE_NAME_WITH_FORMER,
  summary:
    'ETHBEAT is an independent analytics and research website about Ethereum scaling and privacy. It tracks layer 2s and layer 3s, data availability layers, interoperability protocols and zero-knowledge proving systems, assessing their risks, maturity stages, value secured, activity, liveness and costs. It also reviews privacy protocols on Ethereum and its layer 2s: what each one hides and from whom, anonymity sets, trusted setups and exit windows. Risk assessments are backed by on-chain contract discovery and all project data is open source.',
  notes: [
    'Important notes:',
    '',
    '- Links ending in .md are markdown: summary pages list every tracked project with its page URL, and the Markdown pages section covers single projects. The other links are HTML pages.',
    '- Prefer the .md URLs: page URLs also answer Accept: text/markdown, but an edge cache may serve them as HTML.',
    '- Slugs and interop token ids are case-sensitive: use them exactly as listed.',
    `- {slug} in page paths is the last segment of a project page URL, e.g. arbitrum for ${PRODUCTION_ORIGIN}/layer2s/projects/arbitrum.`,
    `- {projectId} in API paths is a project id, not a slug: ${PUBLIC_API_URL}/v1/projects lists both for every project. They can differ, e.g. slug op-mainnet, id optimism.`,
    '- "Stage" is the rollup maturity level (Stage 0, 1 or 2) defined by the stages framework linked below.',
    '',
    'When to use ETHBEAT:',
    '',
    '- To answer which layer 2s exist, how mature they are (stage), what their risks are and how they compare.',
    '- To get current or historical total value secured, activity, liveness or cost figures for a layer 2, via the pages or the JSON API (see Public API).',
    '- To check where a layer 2 posts its data and how secure that data availability layer and its bridge are.',
    '- To look up which proving system, stack or ecosystem a project uses, or the definitions behind ETHBEAT terms.',
    '- To review or compare privacy protocols on Ethereum (privacy pools, shielded pools and ledgers, stealth addresses, confidential tokens): what each one hides and from which adversary, anonymity set sizes, trusted setups and exit windows. Start from /privacy/summary.md, then /privacy/projects/{slug}.md for one protocol.',
    '- Not for token prices, exchange data, wallet balances or anything outside Ethereum scaling, privacy and their infrastructure.',
  ].join('\n'),
}

/** Markdown of a page that is switched off (e.g. behind a feature flag) would be a 404. */
function withoutUnservedMarkdown(section: LinkListSection): LinkListSection {
  return { ...section, links: section.links.filter(isServed) }
}

function isServed(link: MarkdownLink) {
  return !isMarkdownPath(link) || isServedAsMarkdown(link.path)
}

function isMarkdownPath(
  link: MarkdownLink,
): link is MarkdownLink & { path: `/${string}.md` } {
  return 'path' in link && link.path.endsWith('.md')
}

/** To list a new page, add one entry to the matching section. */
const PAGE_SECTIONS: LinkListSection[] = [
  {
    heading: 'Scaling (layer 2s and layer 3s)',
    links: [
      {
        name: 'All scaling projects',
        path: markdownAlternate('/layer2s/summary.md'),
        description:
          'Markdown list of every tracked layer 2, layer 3 and ecosystem with category, stage, stack, host chain and page URL.',
      },
      {
        name: 'Summary',
        path: staticPagePath('/layer2s/summary'),
        description:
          'Every tracked layer 2 and layer 3 with its stage, risk rosette, total value secured, category and stack.',
      },
      {
        name: 'Risk analysis',
        path: staticPagePath('/layer2s/risk'),
        description:
          'Per-project risk rosette: state validation, data availability, exit window, sequencer failure and proposer failure.',
      },
      {
        name: 'State validation',
        path: staticPagePath('/layer2s/risk/state-validation'),
        description:
          'How each project proves or challenges its state: proof system, challenge period, verifier and upgrade delays.',
      },
      {
        name: 'Data availability risks',
        path: staticPagePath('/layer2s/risk/data-availability'),
        description:
          'Where each project posts its data and the risks of that choice: layer, bridge, mode and attestations.',
      },
      {
        name: 'Sequencing',
        path: staticPagePath('/layer2s/risk/sequencing'),
        description:
          'Who orders transactions on each project and what users can do if the sequencer fails or censors.',
      },
      {
        name: 'Total value secured (TVS)',
        path: staticPagePath('/layer2s/tvs'),
        description:
          'Value secured by each layer 2, split into native, canonically bridged and externally bridged tokens, with 7- and 30-day changes.',
      },
      {
        name: 'Activity',
        path: staticPagePath('/layer2s/activity'),
        description:
          'Transactions and user operations per second for each layer 2, compared with Ethereum, with 7- and 30-day changes.',
      },
      {
        name: 'Liveness',
        path: staticPagePath('/layer2s/liveness'),
        description:
          'How often each project submits batches, state updates and proofs to Ethereum, with intervals and anomalies.',
      },
      {
        name: 'Costs',
        path: staticPagePath('/layer2s/costs'),
        description:
          'What each project pays Ethereum for calldata, blobs, compute and overhead, in ETH, USD and gas, per transaction or in total.',
      },
      {
        name: 'Archived projects',
        path: staticPagePath('/layer2s/archived'),
        description:
          'Layer 2s and layer 3s that shut down or are no longer tracked, with their last known data.',
      },
      {
        name: 'Stages framework',
        path: staticPagePath('/stages'),
        description:
          'The rollup maturity framework: what a project must satisfy to be Stage 0, Stage 1 or Stage 2.',
      },
      {
        name: 'Native rollups',
        path: staticPagePath('/native-rollups'),
        description:
          "Explainer and tracker for native rollups, which prove their state transitions with Ethereum's own EVM program.",
      },
      {
        name: 'PQAI',
        path: '/pqai.md',
        description:
          'Ethereum’s move off elliptic curves: dashboard of projects and contracts relying on quantum-vulnerable cryptography, Hegotá upgrades, and migration guide.',
      },
      {
        name: 'Frame transactions',
        path: '/pqai/frame-transactions.md',
        description:
          'How EIP-8141 frame transactions work: lifecycle, proof frames, examples, gas, and mempool rules.',
      },
      {
        name: 'leanSPHINCS',
        path: '/pqai/leansphincs.md',
        description:
          'Seven-level guide to leanSPHINCS, the hash-based signature scheme EIP-8141 would verify natively.',
      },
      {
        name: 'Post-Quantum PeerDAS',
        path: '/pqai/peerdas.md',
        description:
          'Six-level guide to EIP-8479 post-quantum blobs: Merkle commitments, LeanDA STARK proofs, eth/76, and L2 DA impact.',
      },
    ],
  },
  {
    heading: 'Interoperability',
    links: [
      {
        name: 'All interop protocols',
        path: markdownAlternate('/interop/summary.md'),
        description:
          'Markdown list of every tracked cross-chain protocol with type, bridge types and page URL.',
      },
      {
        name: 'Summary',
        path: staticPagePath('/interop/summary'),
        description:
          'Cross-chain protocols and token frameworks connecting Ethereum and its layer 2s, with activity and message volumes.',
      },
      {
        name: 'Non-minting bridges',
        path: staticPagePath('/interop/non-minting'),
        description:
          'Protocols that move messages or liquidity without minting new token representations.',
      },
      {
        name: 'Lock-and-mint bridges',
        path: staticPagePath('/interop/lock-and-mint'),
        description:
          'Bridges that lock tokens on one chain and mint a representation on another.',
      },
      {
        name: 'Burn-and-mint bridges',
        path: staticPagePath('/interop/burn-and-mint'),
        description:
          'Bridges that burn tokens on the source chain and mint them on the destination.',
      },
      {
        name: 'Token frameworks',
        path: staticPagePath('/interop/token-frameworks'),
        description:
          'Standards for multi-chain tokens such as xERC20, OFT and NTT, and which tokens use them.',
      },
      {
        name: 'Intent bridges',
        path: staticPagePath('/interop/intent-bridges'),
        description:
          'Protocols where solvers fill user intents across chains and settle afterwards.',
      },
    ],
  },
  {
    heading: 'Privacy',
    links: [
      {
        name: 'All privacy protocols',
        path: markdownAlternate('/privacy/summary.md'),
        description:
          'Markdown list of every tracked privacy protocol with category, exit window and page URL, to compare them or pick one to review.',
      },
      {
        name: 'Summary',
        path: staticPagePath('/privacy/summary'),
        description:
          'Reviews and comparison of privacy protocols on Ethereum and its layer 2s: what each one hides, anonymity set sizes and trust assumptions.',
      },
      {
        name: 'BN254 flows',
        path: `${BN254_FLOWS_PATH}.md`,
        description: 'BN254 privacy protocols since the advisory.',
      },
      {
        name: 'Archived protocols',
        path: staticPagePath('/privacy/archived'),
        description:
          'Privacy protocols that shut down, were drained or were replaced by a newer version, with their last known data.',
      },
    ],
  },
  {
    heading: 'Other trackers',
    links: [
      {
        name: 'ZK catalog',
        path: staticPagePath('/zk-catalog'),
        description:
          'Zero-knowledge proving systems used by tracked projects, with their verifiers, trusted setups, audits and which projects rely on them.',
      },
      {
        name: 'All proving systems',
        path: markdownAlternate('/zk-catalog.md'),
        description:
          'Markdown list of every active proving system in the ZK catalog with creator, trusted setups, verifier counts and page URL.',
      },
      {
        name: 'All liquid staking protocols',
        path: markdownAlternate('/defi/liquid-staking.md'),
        description:
          'Markdown list of every reviewed liquid staking protocol with its risks and page URL; the HTML page adds value locked, share of staked ETH, yield and cost of exit, and lists the protocols not reviewed yet.',
      },
      ...(env.CLIENT_SIDE_OSSIFICATION_ENABLED
        ? [
            {
              name: 'Ossification',
              path: '/ossification' as const,
              description:
                'How battle-tested the critical contracts of each layer 2, layer 3, privacy and DeFi project are: the share of recorded exploits whose code was younger, value secured since the last critical change, critical changes per year and exit window.',
            },
          ]
        : []),
      {
        name: 'All ossification projects',
        path: markdownAlternate('/ossification.md'),
        description:
          'Markdown list of every project on the ossification page with its score, clock start, battle-tested exposure, critical changes per year, exit window and page URL.',
      },
      {
        name: 'Governance',
        path: staticPagePath('/governance'),
        description:
          'ETHBEAT governance research, delegate activity and the projects ETHBEAT holds delegated voting power in.',
      },
      {
        name: 'Multisig report',
        path: staticPagePath('/multisig-report'),
        description:
          'Report on how multisigs are used to govern and upgrade layer 2s.',
      },
    ],
  },
  {
    heading: 'Reference',
    links: [
      {
        name: 'Glossary',
        path: staticPagePath('/glossary'),
        description: 'Definitions of the terms used across ETHBEAT.',
      },
      {
        name: 'FAQ',
        path: staticPagePath('/faq'),
        description:
          'How ETHBEAT works, what it tracks, how TVS and risks are computed and how to get a project listed.',
      },
      {
        name: 'Publications',
        path: staticPagePath('/publications'),
        description:
          'Research, explainers, monthly ecosystem updates and governance reviews published by ETHBEAT.',
      },
      {
        name: 'Changelog',
        path: staticPagePath('/changelog'),
        description:
          'Dated log of changes to the site, its frameworks and its methodology.',
      },
      {
        name: 'About us',
        path: staticPagePath('/about-us'),
        description: 'The mission, team and funding of ETHBEAT.',
      },
      {
        name: 'L2BEAT is now ETHBEAT',
        path: staticPagePath(RENAME_ANNOUNCEMENT_PATH),
        description:
          'The rename from L2BEAT: what changed, what did not, and the old and new URLs.',
      },
    ],
  },
]

const MARKDOWN_PAGES_SECTION: LinkListSection = {
  heading: 'Markdown pages',
  links: [
    {
      name: 'Scaling project',
      path: '/layer2s/projects/{slug}.md',
      description:
        'One layer 2 or layer 3 as markdown: stage and its requirements, risks with sentiments, TVS and activity, technology, permissions and contracts.',
    },
    {
      name: 'Ethereum',
      path: '/projects/ethereum.md',
      description:
        'Ethereum as the data availability layer of the scaling projects: economic security, validators, blob throughput, risks and technology.',
    },
    {
      name: 'Privacy protocol',
      path: '/privacy/projects/{slug}.md',
      description:
        'Full review of one privacy protocol as markdown: what it promises to hide and how that holds against each adversary, trusted setup, exit window, deposits and value locked per asset, governance, permissions and contracts.',
    },
    {
      name: 'Interop protocol',
      path: '/interop/protocols/{slug}.md',
      description:
        'One bridge as markdown: last 24h volume, transfers, top path, transfer time and top token, description, volume by chain, permissions and contracts. Canonical bridges of scaling projects redirect to /layer2s/projects/{slug}.md.',
    },
    {
      name: 'ZK catalog project',
      path: '/zk-catalog/{slug}.md',
      description:
        'One proving system: trusted setup risks, verifier IDs and deployments, program hashes.',
    },
    {
      name: 'Interop token',
      path: '/tokens/{slug}.md',
      description:
        'One token across bridges as markdown: past-day volume, transfers and top path, the protocols moving it, and its onchain deployments with minting bridges. {slug} is the case-sensitive token id, the segment right after /tokens/ in a token page URL; interop protocol pages link their top token.',
    },
    {
      name: 'DeFi project',
      path: '/defi/projects/{slug}.md',
      description:
        'One DeFi protocol as markdown: TVL, category, warnings, description, external dependencies, permissions and contracts.',
    },
  ],
}

/**
 * The endpoints of `packages/public-api` that agents need most. Its OpenAPI
 * schema, linked first, is the full and authoritative list.
 */
const API_SECTION: LinkListSection = {
  heading: 'Public API',
  links: [
    {
      name: 'API docs',
      url: PUBLIC_API_DOCS_URL,
      description: `Every endpoint, with the OpenAPI schema at ${PUBLIC_API_URL}/openapi. No API key; rate limited.`,
    },
    {
      name: 'Projects',
      url: `${PUBLIC_API_URL}/v1/projects`,
      description:
        'Every tracked project with id, slug, stage, risks, latest TVS, type and stack; /v1/project/{projectId} returns one. Maps a slug to a project id.',
    },
    {
      name: 'Project tokens',
      url: `${PUBLIC_API_URL}/v1/project/{projectId}/tokens`,
      description:
        'The tokens making up one project TVS, with amounts and USD values.',
    },
    {
      name: 'TVS',
      url: `${PUBLIC_API_URL}/v1/tvs`,
      description:
        'TVS chart summed over every active project; query params: range, excludeAssociatedTokens, excludeRwaRestrictedTokens (defaults to false).',
    },
    {
      name: 'Project TVS',
      url: `${PUBLIC_API_URL}/v1/tvs/{projectId}`,
      description: 'TVS chart for one project; same query params.',
    },
    {
      name: 'Activity',
      url: `${PUBLIC_API_URL}/v1/activity`,
      description:
        'Daily transaction and user operation counts of all active layer 2s and layer 3s; query param: range.',
    },
    {
      name: 'Project activity',
      url: `${PUBLIC_API_URL}/v1/activity/{projectId}`,
      description:
        'The same for one project, or for Ethereum with the id ethereum.',
    },
    {
      name: 'Migration guide',
      path: `${API_MIGRATION_GUIDE_PATH}.md`,
      description: `The old ${OLD_PUBLIC_API_PATH} endpoints stop working on ${formatSunsetDate(OLD_PUBLIC_API_SUNSET_AT)}: how to move to the API above.`,
    },
  ],
}

const OPTIONAL_SECTION: LinkListSection = {
  heading: 'Optional',
  links: [
    {
      name: 'Source code and project configs',
      url: externalLinks.github,
      description:
        'The ETHBEAT monorepo: frontend, backend, and every project config with risks, contracts, permissions and discovery history.',
    },
    {
      name: 'Governance forum',
      url: externalLinks.forum,
      description: 'Discussion of ETHBEAT governance research and delegation.',
    },
    {
      name: 'Medium',
      url: externalLinks.medium,
      description: 'Long-form articles and framework announcements.',
    },
    {
      name: 'X',
      url: externalLinks.x,
      description: 'Announcements and short updates.',
    },
    {
      name: 'Donate',
      path: staticPagePath('/donate'),
      description: 'How to support ETHBEAT as a public good.',
    },
    {
      name: 'Terms of service',
      path: staticPagePath('/terms-of-service'),
      description: 'Terms of use for the site and its data.',
    },
  ],
}

/** Typed against the page list, so removing a page breaks the build instead of leaving a dead link here. */
function staticPagePath(path: (typeof STATIC_PAGE_PATHS)[number]) {
  return path
}

/** Typed against the alternates, and a test checks each one is actually served. */
function markdownAlternate(path: MarkdownAlternatePath) {
  return path
}
