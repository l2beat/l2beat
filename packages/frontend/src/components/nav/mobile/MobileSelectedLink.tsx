import { usePathname } from '~/hooks/usePathname'
import { isLinkActive } from '~/utils/isLinkActive'
import { VerticalSeparator } from '../../core/VerticalSeparator'
import type { NavGroup, NavLink } from '../types'

export function MobileSelectedLink({
  groups,
  sideLinks,
}: {
  groups: NavGroup[]
  sideLinks: NavLink[]
}) {
  const pathname = usePathname()

  const selectedGroup = groups.find((group) => {
    if (group.type === 'single') {
      return isLinkActive({ href: group.href, pathname })
    }
    return group.links
      .flat()
      .some((link) => isLinkActive({ href: link.href, pathname }))
  })

  const selectedSideLink = sideLinks.find((link) =>
    pathname.startsWith(link.href),
  )

  const title =
    (selectedGroup?.type === 'single' && selectedGroup.shortTitle) ||
    selectedGroup?.title ||
    selectedSideLink?.title
  if (!title) return null

  // A group without tabs on phones names its page here instead, e.g.
  // "Security | PQAI".
  const selectedLink =
    selectedGroup?.type === 'multiple' && selectedGroup.disableMobileTabs
      ? selectedGroup.links
          .flat()
          .find((link) => isLinkActive({ href: link.href, pathname }))
      : undefined
  const pageTitle = selectedLink?.shortTitle ?? selectedLink?.title

  return (
    <>
      <VerticalSeparator className="h-10" />
      <span className="truncate font-bold text-base">
        {title}
        {pageTitle && (
          <>
            <span className="mx-1.5 font-normal text-secondary">|</span>
            {pageTitle}
          </>
        )}
      </span>
    </>
  )
}
