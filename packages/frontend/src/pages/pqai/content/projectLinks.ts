export interface InternalProjectLink {
  href: string
  iconPath: string
}

/**
 * Internal ETHBEAT project pages linked inline in /pqai prose.
 * Only internal project pages get a logo so they stand apart from external links.
 */
export const INTERNAL_PROJECT_LINKS: Record<string, InternalProjectLink> = {
  '/privacy/projects/tornado-cash': {
    href: '/privacy/projects/tornado-cash',
    iconPath: '/icons/tornado-cash.png',
  },
  '/privacy/projects/railgun': {
    href: '/privacy/projects/railgun',
    iconPath: '/icons/railgun.png',
  },
  '/privacy/projects/privacy-pools': {
    href: '/privacy/projects/privacy-pools',
    iconPath: '/icons/privacy-pools.png',
  },
  '/zk-catalog/sp1turbo': {
    href: '/zk-catalog/sp1turbo',
    iconPath: '/icons/sp1turbo.png',
  },
  '/zk-catalog/risc0': {
    href: '/zk-catalog/risc0',
    iconPath: '/icons/risc0.png',
  },
  '/zk-catalog/openvmprover': {
    href: '/zk-catalog/openvmprover',
    iconPath: '/icons/openvmprover.png',
  },
  '/scaling/projects/starknet': {
    href: '/scaling/projects/starknet',
    iconPath: '/icons/starknet.png',
  },
  '/scaling/projects/paradex': {
    href: '/scaling/projects/paradex',
    iconPath: '/icons/paradex.png',
  },
  '/defi/projects/lido': {
    href: '/defi/projects/lido',
    iconPath: '/icons/lido.png',
  },
  '/defi/projects/safe': {
    href: '/defi/projects/safe',
    iconPath: '/icons/safe.png',
  },
}

/** Resolve all internal project icons via the server asset manifest. */
export function resolveProjectIcons(
  getUrl: (url: string) => string,
): Record<string, string> {
  return Object.fromEntries(
    Object.values(INTERNAL_PROJECT_LINKS).map((project) => [
      project.href,
      getUrl(project.iconPath),
    ]),
  )
}
