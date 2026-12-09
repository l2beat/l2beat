import type { NavLink } from '~/components/nav/types'
import { externalLinks } from '~/consts/externalLinks'

export const navSecondaryLinks: NavLink[] = [
  {
    title: 'Changelog',
    href: '/changelog',
  },
  {
    title: 'Forum',
    href: externalLinks.forum,
  },
  {
    title: 'Native rollups',
    href: '/native-rollups',
  },
  {
    title: 'Post-quantum',
    href: '/pqai',
  },
  {
    title: 'FAQ',
    href: '/faq',
  },
]
