import { env } from '~/env'
import type { SearchBarEntry } from './types'

export const searchBarPages = withIndex([
  {
    category: 'other',
    name: 'Audits',
    href: '/audits/summary',
    tags: ['pages', 'audits', 'security'],
  },
  {
    category: 'other',
    name: 'Home',
    href: '/',
    tags: ['pages'],
  },
  {
    category: 'l2',
    name: 'Summary',
    tags: ['pages', 'scaling'],
    href: '/layer2s/summary',
  },
  {
    category: 'l2',
    name: 'Risk analysis',
    tags: ['pages', 'scaling', 'risks'],
    href: '/layer2s/risk',
  },
  {
    category: 'l2',
    name: 'Value secured',
    tags: ['pages', 'scaling', 'tvs', 'tvl'],
    href: '/layer2s/tvs',
  },
  {
    category: 'l2',
    name: 'Activity',
    tags: ['pages', 'scaling'],
    href: '/layer2s/activity',
  },
  {
    category: 'l2',
    name: 'Compare projects',
    tags: ['pages', 'scaling', 'layer2s', 'compare'],
    href: '/layer2s/compare',
  },
  {
    category: 'l2',
    name: 'Data availability',
    tags: ['pages', 'scaling'],
    href: '/layer2s/risk/data-availability',
  },
  {
    category: 'l2',
    name: 'State validation',
    tags: ['pages', 'scaling', 'risks'],
    href: '/layer2s/risk/state-validation',
  },
  {
    category: 'l2',
    name: 'Sequencing',
    tags: ['pages', 'scaling'],
    href: '/layer2s/risk/sequencing',
  },
  {
    category: 'l2',
    name: 'Liveness',
    tags: ['pages', 'scaling'],
    href: '/layer2s/liveness',
  },
  {
    category: 'l2',
    name: 'Costs',
    tags: ['pages', 'scaling'],
    href: '/layer2s/costs',
  },
  {
    category: 'l2',
    name: 'Archived',
    tags: ['pages', 'scaling'],
    href: '/layer2s/archived',
  },
  {
    category: 'interop',
    name: 'Summary',
    tags: ['pages', 'interop', 'interoperability'],
    href: '/interop/summary',
  },
  {
    category: 'interop',
    name: 'Non-minting',
    tags: ['pages', 'interop', 'interoperability', 'non-minting'],
    href: '/interop/non-minting',
  },
  {
    category: 'interop',
    name: 'Lock & Mint',
    tags: ['pages', 'interop', 'interoperability', 'lock-and-mint'],
    href: '/interop/lock-and-mint',
  },
  {
    category: 'interop',
    name: 'Burn & Mint',
    tags: ['pages', 'interop', 'interoperability', 'burn-and-mint'],
    href: '/interop/burn-and-mint',
  },
  {
    category: 'interop',
    name: 'Intent bridges',
    tags: ['pages', 'interop', 'interoperability', 'intent-bridges'],
    href: '/interop/intent-bridges',
  },
  ...(env.CLIENT_SIDE_TOKENS_PAGE
    ? [
        {
          category: 'other' as const,
          name: 'Tokens',
          tags: ['pages', 'tokens', 'interop'],
          href: '/tokens',
        },
      ]
    : []),
  ...(env.CLIENT_SIDE_BLOBS_PAGE
    ? [
        {
          category: 'other' as const,
          name: 'Blobs',
          href: '/blobs',
          tags: ['pages', 'blobs', 'da', 'data', 'availability'],
        },
      ]
    : []),
  ...(env.CLIENT_SIDE_GAS_FEES_PAGE
    ? [
        {
          category: 'other' as const,
          name: 'Gas fees',
          href: '/gas-fees',
          tags: ['pages', 'gas', 'fees', 'costs', 'transaction', 'tips'],
        },
        {
          category: 'other' as const,
          name: 'How much did I overpay?',
          href: '/gas-fees/overpay',
          tags: [
            'pages',
            'gas',
            'fees',
            'tips',
            'overpay',
            'address',
            'ens',
            'gwei',
          ],
        },
      ]
    : []),
  {
    category: 'zkCatalog',
    name: 'ZK Catalog',
    href: '/zk-catalog',
    tags: ['pages', 'zk', 'catalog'],
  },
  ...(env.CLIENT_SIDE_DEFI_ENABLED
    ? [
        {
          category: 'defi' as const,
          name: 'Liquid Staking',
          href: '/defi/liquid-staking',
          tags: ['pages', 'defi', 'liquid', 'staking', 'lst'],
        },
      ]
    : []),
  ...(env.CLIENT_SIDE_OSSIFICATION_ENABLED
    ? [
        {
          category: 'other' as const,
          name: 'Ossification',
          href: '/ossification',
          tags: ['pages', 'ossification', 'upgrades', 'security'],
        },
      ]
    : []),
  ...(env.CLIENT_SIDE_POST_QUANTUM_ENABLED
    ? [
        {
          category: 'other' as const,
          name: 'PQAI',
          href: '/pqai',
          tags: [
            'pages',
            'pq',
            'pqai',
            'quantum',
            'post-quantum',
            'cryptography',
            'security',
          ],
        },
        {
          category: 'other' as const,
          name: 'Frame transactions',
          href: '/pqai/frame-transactions',
          tags: [
            'pages',
            'pqai',
            'frame transactions',
            'eip-8141',
            'post-quantum',
            'account abstraction',
          ],
        },
        {
          category: 'other' as const,
          name: 'leanSPHINCS',
          href: '/pqai/leansphincs',
          tags: [
            'pages',
            'pqai',
            'leansphincs',
            'sphincs',
            'hash-based signatures',
            'post-quantum',
          ],
        },
      ]
    : []),
  {
    category: 'other',
    name: 'Donate',
    href: '/donate',
    tags: ['pages'],
  },
  {
    category: 'other',
    name: 'Governance',
    href: '/governance',
    tags: ['pages'],
  },
  {
    category: 'other',
    name: 'Native rollups',
    href: '/native-rollups',
    tags: ['pages'],
  },
  {
    category: 'other',
    name: 'Glossary',
    href: '/glossary',
    tags: ['pages'],
  },
  {
    category: 'other',
    name: 'FAQ',
    href: '/faq',
    tags: ['pages'],
  },
])

function withIndex(arr: Omit<SearchBarPage, 'type'>[]): (SearchBarPage & {
  index: number
})[] {
  return arr.map((e, i) => ({ ...e, index: i, type: 'page' }))
}
export type SearchBarPage = SearchBarEntry & {
  type: 'page'
}
