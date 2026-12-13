export type ProjectSection = 'Privacy' | 'ZK catalog' | 'Scaling' | 'DeFi'

export interface InternalProjectLink {
  slug: string
  href: string
  iconPath: string
  section: ProjectSection
}

export interface InternalProjectPreview {
  href: string
  name: string
  iconUrl: string
  section: ProjectSection
  description?: string
  meta?: { label: string; value: string }[]
}

/**
 * Internal ETHBEAT project pages linked inline in /pqai prose.
 * Only internal project pages get a logo and hover preview so they
 * stand apart from external links.
 */
export const INTERNAL_PROJECT_LINKS: Record<string, InternalProjectLink> = {
  '/privacy/projects/tornado-cash': {
    slug: 'tornado-cash',
    href: '/privacy/projects/tornado-cash',
    iconPath: '/icons/tornado-cash.png',
    section: 'Privacy',
  },
  '/privacy/projects/railgun': {
    slug: 'railgun',
    href: '/privacy/projects/railgun',
    iconPath: '/icons/railgun.png',
    section: 'Privacy',
  },
  '/privacy/projects/privacy-pools': {
    slug: 'privacy-pools',
    href: '/privacy/projects/privacy-pools',
    iconPath: '/icons/privacy-pools.png',
    section: 'Privacy',
  },
  '/zk-catalog/sp1turbo': {
    slug: 'sp1turbo',
    href: '/zk-catalog/sp1turbo',
    iconPath: '/icons/sp1turbo.png',
    section: 'ZK catalog',
  },
  '/zk-catalog/risc0': {
    slug: 'risc0',
    href: '/zk-catalog/risc0',
    iconPath: '/icons/risc0.png',
    section: 'ZK catalog',
  },
  '/zk-catalog/openvmprover': {
    slug: 'openvmprover',
    href: '/zk-catalog/openvmprover',
    iconPath: '/icons/openvmprover.png',
    section: 'ZK catalog',
  },
  '/layer2s/projects/starknet': {
    slug: 'starknet',
    href: '/layer2s/projects/starknet',
    iconPath: '/icons/starknet.png',
    section: 'Scaling',
  },
  '/layer2s/projects/paradex': {
    slug: 'paradex',
    href: '/layer2s/projects/paradex',
    iconPath: '/icons/paradex.png',
    section: 'Scaling',
  },
  '/defi/projects/lido': {
    slug: 'lido',
    href: '/defi/projects/lido',
    iconPath: '/icons/lido.png',
    section: 'DeFi',
  },
  '/defi/projects/safe': {
    slug: 'safe',
    href: '/defi/projects/safe',
    iconPath: '/icons/safe.png',
    section: 'DeFi',
  },
}
