import { Fragment, useMemo, useState } from 'react'
import { usePathname } from '~/hooks/usePathname'
import { ChevronIcon } from '~/icons/Chevron'
import { SoonBadge } from '~/pages/home/components/SoonBadge'
import { cn } from '~/utils/cn'
import { isLinkActive } from '~/utils/isLinkActive'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../../core/Collapsible'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupItem,
  SidebarGroupLabel,
  SidebarGroupLink,
  SidebarGroupSub,
  SidebarGroupSubButton,
  SidebarGroupSubLink,
  SidebarHeader,
  SidebarSeparator,
  useSetSidebarOpen,
} from '../../core/Sidebar'
import { DarkThemeToggle } from '../../DarkThemeToggle'
import { Logo } from '../../Logo'
import { NavPinnedProjects } from '../../pinned-projects/NavPinnedProjects'
import { SocialLinks } from '../../SocialLinks'
import { NavWhatsNew } from '../../whats-new/NavWhatsNew'
import { isNewLink } from '../isNewLink'
import { MobileNavTriggerClose } from '../mobile/MobileNavTrigger'
import { useToday } from '../TodayContext'
import type { NavGroup } from '../types'
import { NewBadge, NewDot } from './NewBadge'

interface Props {
  groups: NavGroup[]
  logoLink: string
  className?: string
}

export function NavSidebar({ groups, logoLink, className }: Props) {
  const setOpenMobile = useSetSidebarOpen()
  const closeMobileSidebar = () => setOpenMobile(false)
  return (
    <Sidebar className={className}>
      {/* On mobile the header mirrors MobileTopNavbar's geometry, so the logo
          and icons stay put when the sidebar covers the navbar. It is sticky
          because iOS Safari only re-tints its status bar from a sticky or
          fixed bar at the top; the full-screen sheet alone keeps the navbar's. */}
      <SidebarHeader className="max-lg:sticky max-lg:top-0 max-lg:h-16 short:max-lg:h-12 max-lg:bg-background max-lg:px-3.5 max-lg:pt-0 max-lg:pb-px">
        <div className="flex h-[38px] flex-row items-center justify-between max-lg:h-full">
          <a
            href={logoLink}
            onClick={closeMobileSidebar}
            aria-label="Go to home"
          >
            <Logo className="block h-8 w-auto" />
          </a>
          <div className="flex flex-row items-center gap-4 max-lg:gap-2 md:max-lg:gap-3">
            <DarkThemeToggle />
            <div className="size-6 lg:hidden">
              <MobileNavTriggerClose />
            </div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups
          .filter((group) => group.section !== 'more')
          .map((group) => (
            <NavGroupItem
              key={group.title}
              group={group}
              closeMobileSidebar={closeMobileSidebar}
            />
          ))}
        {/* Its rows sit as far below it as the projects under "Recently
            viewed" do below theirs, whose rows are 4px taller from lg. */}
        <SidebarGroup className="mt-5 mb-1 max-lg:mt-4 lg:mb-1.5">
          <SidebarGroupLabel>And more</SidebarGroupLabel>
        </SidebarGroup>
        {/* From lg its rows are tighter: the margin keeps the next section
            as far below their text as below the rows above. */}
        <div className="flex flex-col lg:mb-1">
          {groups
            .filter((group) => group.section === 'more')
            .map((group) => (
              <NavGroupItem
                key={group.title}
                group={group}
                closeMobileSidebar={closeMobileSidebar}
                small
              />
            ))}
        </div>
        <NavPinnedProjects onNavigate={closeMobileSidebar} />
        {/* In the mobile menu, the end of the list. */}
        <NavWhatsNew onNavigate={closeMobileSidebar} className="lg:hidden" />
      </SidebarContent>
      {/* From lg, pinned under the list, so it is always in full view and
          only the list scrolls. */}
      <NavWhatsNew onNavigate={closeMobileSidebar} className="max-lg:hidden" />
      <SidebarFooter>
        <div className="flex items-center gap-3.5 pl-1.5">
          <SocialLinks variant="gray" />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

/**
 * `small` draws the secondary sections, under "And more", a size down: no
 * icon, smaller text and tighter rows. In the mobile menu they are 28px, like
 * the other text-only rows: at the 32px of the rows with icons, lines of
 * plain text look further apart.
 */
function NavGroupItem({
  group,
  closeMobileSidebar,
  small,
}: {
  group: NavGroup
  closeMobileSidebar: () => void
  small?: boolean
}) {
  const pathname = usePathname()
  const today = useToday()
  return (
    <SidebarGroup>
      {group.type === 'multiple' && (
        <SidebarGroupItem>
          <NavCollapsibleItem
            group={group}
            closeMobileSidebar={closeMobileSidebar}
            small={small}
          />
        </SidebarGroupItem>
      )}
      {group.type === 'single' && group.disabled && (
        <SidebarGroupItem>
          <div
            className={cn(
              'flex h-8 items-center gap-2 p-1.5 text-base text-secondary [&>svg]:shrink-0 [&>svg]:stroke-secondary',
              small && 'h-6 py-1 text-sm max-lg:h-7',
            )}
          >
            {!small && group.icon}
            <span className="whitespace-nowrap">{group.title}</span>
            <SoonBadge className={NAV_SOON_BADGE_CLASS} />
          </div>
        </SidebarGroupItem>
      )}
      {group.type === 'single' && !group.disabled && (
        <SidebarGroupItem>
          <SidebarGroupLink
            href={group.href}
            isActive={isLinkActive({ href: group.href, pathname })}
            onClick={closeMobileSidebar}
            className={cn(small && 'h-6 py-1 text-sm max-lg:h-7')}
          >
            {!small && group.icon}
            <span>{group.title}</span>
            {isNewLink(group, today) && <NewBadge />}
          </SidebarGroupLink>
        </SidebarGroupItem>
      )}
    </SidebarGroup>
  )
}

function NavCollapsibleItem({
  group,
  closeMobileSidebar,
  small,
}: {
  group: Extract<NavGroup, { type: 'multiple' }>
  closeMobileSidebar: () => void
  small?: boolean
}) {
  const pathname = usePathname()
  const today = useToday()
  const allGroupLinks = useMemo(() => group.links.flat(), [group.links])
  const isAnyLinkActive = allGroupLinks.some((link) =>
    isLinkActive({ href: link.href, pathname, exact: link.exactMatch }),
  )
  // Its links too: a group's pages need not share its path, e.g. Security's
  // /zk-catalog and /ossification.
  const isGroupActive =
    pathname.startsWith('/' + group.match) || isAnyLinkActive

  const [open, setOpen] = useState(isAnyLinkActive)
  const isNewGroup = isNewLink(group, today)

  const titleHref = allGroupLinks.find((link) => !link.disabled)?.href
  if (!titleHref) return null

  return (
    <Collapsible className="flex flex-col" open={open} onOpenChange={setOpen}>
      {/* The title opens the group's first page, usually its summary; only the
          chevron folds the list, so it can be browsed without leaving. In the
          mobile menu the chevron is too small to aim at, so its hit area
          covers the whole row. */}
      <div
        className={cn(
          'group flex h-8 items-center gap-0.5 p-1.5 max-lg:relative',
          small && 'h-6 py-1 max-lg:h-7',
        )}
        data-active={isGroupActive}
        data-state={open ? 'open' : 'closed'}
      >
        <a
          href={titleHref}
          onClick={closeMobileSidebar}
          className="flex items-center gap-2"
        >
          {!small && <div>{group.icon}</div>}
          <span
            className={cn(
              'font-medium text-base text-primary tracking-tight transition-colors duration-300 group-data-[active=true]:text-nav-active',
              small && 'text-sm',
            )}
          >
            {group.title}
          </span>
        </a>
        <CollapsibleTrigger
          aria-label={`${open ? 'Hide' : 'Show'} ${group.title} pages`}
          className="flex size-6 items-center justify-center max-lg:size-8 max-lg:after:absolute max-lg:after:inset-0"
        >
          <ChevronIcon
            className={cn(
              '-rotate-90 size-3 fill-primary transition-[rotate,color,fill] duration-300 group-data-[state=open]:rotate-0 group-data-[active=true]:fill-nav-active',
              small && 'size-2.5',
            )}
          />
        </CollapsibleTrigger>
        {isNewGroup ? (
          <NewBadge />
        ) : (
          !open &&
          allGroupLinks.some((link) => isNewLink(link, today)) && <NewDot />
        )}
      </div>
      <CollapsibleContent>
        <SidebarGroupSub>
          {group.links.map((section, index) => (
            // Sections carry no identity of their own, so the index is the key.
            <Fragment key={index}>
              {index > 0 && <SidebarSeparator />}
              {section.map((item) => (
                <Fragment key={item.title}>
                  {item.disabled ? (
                    // Not out yet: drawn like Liquid staking, not a link.
                    <SidebarGroupSubButton
                      aria-disabled
                      className="text-secondary hover:bg-transparent hover:text-secondary aria-disabled:opacity-100"
                    >
                      <span className="leading-tight">{item.title}</span>
                      <SoonBadge className={NAV_SOON_BADGE_CLASS} />
                    </SidebarGroupSubButton>
                  ) : (
                    <SidebarGroupSubButton
                      href={item.href}
                      isActive={isLinkActive({
                        href: item.href,
                        pathname,
                        exact: item.exactMatch,
                      })}
                      onClick={closeMobileSidebar}
                    >
                      <span className="leading-tight">{item.title}</span>
                      {!isNewGroup && isNewLink(item, today) && (
                        <NewBadge
                          selected={isLinkActive({
                            href: item.href,
                            pathname,
                            exact: item.exactMatch,
                          })}
                        />
                      )}
                    </SidebarGroupSubButton>
                  )}
                  {item.subLinks && item.subLinks.length > 0 && (
                    <SidebarGroupSub className="mt-1 mb-1.5 gap-2 max-lg:my-0 max-lg:gap-0">
                      {item.subLinks.map((subItem) => (
                        <SidebarGroupSubLink
                          key={subItem.title}
                          href={subItem.href}
                          isActive={isLinkActive({
                            href: subItem.href,
                            pathname,
                            exact: subItem.exactMatch,
                          })}
                          onClick={closeMobileSidebar}
                        >
                          {subItem.title}
                        </SidebarGroupSubLink>
                      ))}
                    </SidebarGroupSub>
                  )}
                </Fragment>
              ))}
            </Fragment>
          ))}
        </SidebarGroupSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

/** The badge's own fill is the sidebar's grey in the light theme. */
const NAV_SOON_BADGE_CLASS = 'bg-surface-primary dark:bg-surface-secondary'
