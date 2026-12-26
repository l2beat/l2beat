import compact from 'lodash/compact'
import type { NavGroup, NavLink } from '~/components/nav/types'
import { env } from '~/env'
import { BlobsIcon } from '~/icons/pages/Blobs'
import { BridgesIcon } from '~/icons/pages/Bridges'
import { CropsIcon } from '~/icons/pages/Crops'
import { GasFeesIcon } from '~/icons/pages/GasFees'
import { HomeIcon } from '~/icons/pages/Home'
import { L2Icon } from '~/icons/pages/L2'
import { LiquidStakingIcon } from '~/icons/pages/LiquidStaking'
import { PqaiIcon } from '~/icons/pages/Pqai'
import { PrivacyIcon } from '~/icons/pages/Privacy'
import { TokensIcon } from '~/icons/pages/Tokens'
import { ZkCatalogIcon } from '~/icons/pages/ZkCatalog'
import { ShieldIcon } from '~/icons/Shield'
import { GARDEN_PATH } from '~/pages/garden/paths'
import { PQAI_GUIDES } from '~/pages/pqai/guides'
import { PQAI_PATH } from '~/pages/pqai/pqaiPaths'

export const navGroups: NavGroup[] = compact<NavGroup>([
  {
    type: 'single',
    title: 'Home',
    match: 'home',
    href: '/',
    icon: (
      <HomeIcon className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active" />
    ),
  },
  env.CLIENT_SIDE_GARDEN_ENABLED && {
    type: 'single',
    title: 'The CROPS guide',
    shortTitle: 'CROPS',
    match: 'crops',
    href: GARDEN_PATH,
    icon: (
      <CropsIcon
        className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active"
        aria-hidden
      />
    ),
  },
  {
    type: 'multiple',
    title: 'Privacy',
    match: 'privacy',
    icon: (
      <PrivacyIcon
        className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active"
        aria-hidden
      />
    ),
    links: [
      [
        {
          title: 'Summary',
          href: '/privacy/summary',
        },
        {
          title: 'BN254 flows',
          href: '/privacy/bn254-flows',
          launchedOn: '2026-12-06',
        },
      ],
      [
        {
          title: 'Archived',
          href: '/privacy/archived',
        },
      ],
    ],
  },
  {
    type: 'multiple',
    title: 'Layer 2s',
    match: 'layer2s',
    icon: (
      <L2Icon className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active" />
    ),
    links: compact<NavLink[]>([
      [
        {
          title: 'Summary',
          href: '/layer2s/summary',
        },
        {
          title: 'Risk analysis',
          shortTitle: 'Risks',
          href: '/layer2s/risk',
          subLinks: [
            {
              title: 'Overview',
              href: '/layer2s/risk',
              exactMatch: true,
            },
            {
              title: 'State validation',
              href: '/layer2s/risk/state-validation',
            },
            {
              title: 'Data availability',
              shortTitle: 'DA',
              href: '/layer2s/risk/data-availability',
            },
            {
              title: 'Sequencing',
              href: '/layer2s/risk/sequencing',
            },
          ],
        },
        {
          title: 'Value secured',
          shortTitle: 'Value',
          href: '/layer2s/tvs',
        },
        {
          title: 'Activity',
          href: '/layer2s/activity',
        },
        {
          title: 'Liveness',
          href: '/layer2s/liveness',
        },
        {
          title: 'Costs',
          href: '/layer2s/costs',
        },
      ],
      [
        {
          title: 'Archived',
          href: '/layer2s/archived',
        },
      ],
      [
        {
          title: 'Compare',
          href: '/layer2s/compare',
        },
      ],
    ]),
  },
  {
    type: 'single',
    title: 'Liquid staking',
    match: 'defi',
    href: '/defi/liquid-staking',
    launchedOn: '2026-12-01',
    // Shown while the page is off, so the domain is visible, but not a link.
    disabled: !env.CLIENT_SIDE_DEFI_ENABLED,
    icon: (
      <LiquidStakingIcon
        className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active"
        aria-hidden
      />
    ),
  },
  // Behind a flag, and not listed until it is on.
  env.CLIENT_SIDE_POST_QUANTUM_ENABLED && {
    type: 'multiple',
    title: 'PQAI',
    match: 'pqai',
    launchedOn: '2026-12-16',
    icon: (
      <PqaiIcon
        className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active"
        aria-hidden
      />
    ),
    links: [
      [
        {
          title: 'Summary',
          href: PQAI_PATH,
          // The guides' paths start with it.
          exactMatch: true,
        },
      ],
      PQAI_GUIDES.map((guide) => ({
        title: guide.navTitle ?? guide.title,
        href: guide.href,
      })),
    ],
  },
  {
    type: 'multiple',
    section: 'more',
    title: 'Security',
    // Its pages share no path; the nav also matches them by their links.
    match: 'zk-catalog',
    disableMobileTabs: true,
    icon: (
      <ZkCatalogIcon className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active" />
    ),
    links: [
      [
        {
          title: 'ZK Catalog',
          href: '/zk-catalog',
        },
        // Behind a flag: listed, but not a link.
        {
          title: 'Ossification',
          href: '/ossification',
          disabled: !env.CLIENT_SIDE_OSSIFICATION_ENABLED,
        },
      ],
    ],
  },
  {
    type: 'multiple',
    section: 'more',
    title: 'Interop',
    match: 'interop',
    icon: (
      <BridgesIcon className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active" />
    ),
    links: [
      [
        {
          title: 'Summary',
          href: '/interop/summary',
        },
        {
          title: 'Token frameworks',
          href: '/interop/token-frameworks',
        },
        {
          title: 'Intent bridges',
          href: '/interop/intent-bridges',
        },
      ],
    ],
  },
  {
    type: 'single',
    section: 'more',
    title: 'Audits',
    match: 'audits',
    href: '/audits',
    icon: (
      <ShieldIcon className="size-5 transition-colors duration-300 group-data-[active=true]:stroke-nav-active" />
    ),
  },
  env.CLIENT_SIDE_TOKENS_PAGE && {
    type: 'single',
    section: 'more',
    title: 'Tokens',
    match: 'tokens',
    href: '/tokens',
    icon: (
      <TokensIcon
        className="transition-colors duration-300 group-data-[active=true]:stroke-nav-active"
        aria-hidden
      />
    ),
  },
  env.CLIENT_SIDE_BLOBS_PAGE && {
    type: 'single',
    section: 'more',
    title: 'Blobs',
    match: 'blobs',
    href: '/blobs',
    icon: (
      <BlobsIcon className="transition-colors duration-300 group-data-[active=true]:fill-nav-active" />
    ),
  },
  env.CLIENT_SIDE_GAS_FEES_PAGE && {
    type: 'single',
    section: 'more',
    title: 'Gas fees',
    match: 'gas-fees',
    href: '/gas-fees',
    icon: (
      <GasFeesIcon className="transition-colors duration-300 group-data-[active=true]:fill-nav-active" />
    ),
  },
  {
    type: 'single',
    section: 'more',
    title: 'Publications',
    match: 'publications',
    href: '/publications',
    // "And more" rows draw no icon.
    icon: null,
  },
])
