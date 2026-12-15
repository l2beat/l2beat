import {
  ChevronRightIcon,
  ClipboardCheckIcon,
  CoinsIcon,
  LayersIcon,
  LinkIcon,
  PanelsTopLeftIcon,
  PieChartIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  SigmaIcon,
  TablePropertiesIcon,
} from 'lucide-react'
import { Link, matchPath, useLocation } from 'react-router'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarTrigger,
} from '~/components/core/Sidebar'
import { SidebarSearch } from '~/pages/token-db/components/SidebarSearch'
import { DAILY_CHECKS_DASHBOARD_URL } from '~/pages/website/daily-checks/DailyChecksRedirect'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './core/Collapsible'

type NavigationGroup = {
  title: string
  matcher: string
  /** Rendered above the group's items. */
  header?: React.ComponentType
  items: Item[]
}

type Item =
  | {
      type: 'collapsible'
      title: string
      icon: typeof LayersIcon
      items: { title: string; url: string }[]
    }
  | {
      type: 'single'
      title: string
      icon: typeof LayersIcon
      url: string
    }

const navGroups: NavigationGroup[] = [
  {
    title: 'General',
    matcher: '/',
    items: [
      {
        type: 'single',
        title: 'Home',
        icon: PanelsTopLeftIcon,
        url: '/',
      },
    ],
  },
  {
    title: 'Interop',
    matcher: '/interop',
    items: [
      {
        type: 'collapsible',
        title: 'Data',
        icon: LayersIcon,
        items: [
          {
            title: 'Overview',
            url: '/interop',
          },
          {
            title: 'Aggregates',
            url: '/interop/aggregates',
          },
          {
            title: 'Events',
            url: '/interop/events',
          },
          {
            title: 'Messages',
            url: '/interop/messages',
          },
          {
            title: 'Transfers',
            url: '/interop/transfers',
          },
          {
            title: 'Known apps',
            url: '/interop/known-apps',
          },
        ],
      },
      {
        type: 'collapsible',
        title: 'Indexing',
        icon: RefreshCwIcon,
        items: [
          {
            title: 'Plugin statuses',
            url: '/interop/indexing/plugin-statuses',
          },
          {
            title: 'Processor statuses',
            url: '/interop/indexing/processor-statuses',
          },
          {
            title: 'Financials',
            url: '/interop/financials',
          },
        ],
      },
      {
        type: 'collapsible',
        title: 'Insights',
        icon: PieChartIcon,
        items: [
          {
            title: 'Activity',
            url: '/interop/insights/activity',
          },
          {
            title: 'Suspicious transfers',
            url: '/interop/insights/activity/suspicious-transfers',
          },
          {
            title: 'Coverage',
            url: '/interop/insights/coverage',
          },
          {
            title: 'Highlights',
            url: '/interop/insights/highlights',
          },
          {
            title: 'Chains summary',
            url: '/interop/insights/chains-summary',
          },
          {
            title: 'Memory',
            url: '/interop/insights/memory',
          },
        ],
      },
      {
        type: 'single',
        title: 'Promotion',
        icon: ShieldCheckIcon,
        url: '/interop/promotion',
      },
    ],
  },
  {
    title: 'Token DB',
    matcher: '/token-db',
    header: SidebarSearch,
    items: [
      {
        type: 'collapsible',
        title: 'Tokens',
        icon: CoinsIcon,
        items: [
          {
            title: 'Summary',
            url: '/token-db/tokens',
          },
          {
            title: 'Add',
            url: '/token-db/tokens/new',
          },
          {
            title: 'Suggestions',
            url: '/token-db/tokens/suggestions',
          },
          {
            title: 'Queue',
            url: '/token-db/tokens/ingestion-queue',
          },
          {
            title: 'History',
            url: '/token-db/tokens/history',
          },
          {
            title: 'Graph',
            url: '/token-db/tokens/relations-graph',
          },
        ],
      },
      {
        type: 'collapsible',
        title: 'Chains',
        icon: LinkIcon,
        items: [
          {
            title: 'Summary',
            url: '/token-db/chains',
          },
          {
            title: 'Add',
            url: '/token-db/chains/new',
          },
        ],
      },
      {
        type: 'single',
        title: 'TVS gaps',
        icon: TablePropertiesIcon,
        url: '/token-db/tokens/tvs-coverage',
      },
    ],
  },
  {
    title: 'Website',
    matcher: '/website',
    items: [
      {
        type: 'single',
        title: 'Daily checks',
        icon: ClipboardCheckIcon,
        url: DAILY_CHECKS_DASHBOARD_URL,
      },
      {
        type: 'single',
        title: 'Interop aggregates',
        icon: SigmaIcon,
        url: '/website/interop-aggregates',
      },
      {
        type: 'collapsible',
        title: 'Status',
        icon: LayersIcon,
        items: [
          {
            title: 'Tracked txs',
            url: '/website/status/tracked-txs',
          },
          {
            title: 'DA tracking',
            url: '/website/status/da-tracking',
          },
          {
            title: 'UOPS coverage',
            url: '/website/status/uops',
          },
          { title: 'UOPS backfills', url: '/website/status/uops/backfills' },
        ],
      },
    ],
  },
]

export function AppSidebar() {
  const { pathname } = useLocation()

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader className="gap-3">
        <div className="flex min-h-8 items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate font-semibold text-sidebar-foreground text-sm">
              ETHBEAT Back Office
            </p>
          </div>
          <SidebarTrigger className="size-8 shrink-0" />
        </div>
        <SidebarSeparator className="mx-0" />
      </SidebarHeader>
      <SidebarContent>
        {navGroups.map((group) => {
          return (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarMenu>
                {group.header && <group.header />}
                {group.items.map((item) => {
                  if (item.type === 'single') {
                    const isExternal = item.url.startsWith('http')
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild tooltip={item.title}>
                          {isExternal ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noreferrer noopener"
                            >
                              <item.icon />
                              <span>{item.title}</span>
                            </a>
                          ) : (
                            <Link to={item.url}>
                              <item.icon />
                              <span>{item.title}</span>
                            </Link>
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  }

                  const isActive = isNavGroupActive(
                    pathname,
                    item.items,
                    group.matcher,
                  )
                  return (
                    <Collapsible
                      key={item.title}
                      asChild
                      defaultOpen={isActive}
                    >
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild className="group">
                          <div>
                            <SidebarMenuButton tooltip={item.title}>
                              <item.icon />
                              {item.title}
                            </SidebarMenuButton>
                            <SidebarMenuAction className="group-data-[state=open]:rotate-90">
                              <ChevronRightIcon />
                            </SidebarMenuAction>
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <Link to={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  )
                })}
              </SidebarMenu>
            </SidebarGroup>
          )
        })}
      </SidebarContent>
    </Sidebar>
  )
}

function isNavGroupActive(
  pathname: string,
  items: { url: string }[],
  match: string,
): boolean {
  return items.some((item) => {
    if (matchPath({ path: item.url, end: true }, pathname)) {
      return true
    }
    if (match === item.url) {
      return false
    }
    return matchPath({ path: `${item.url}/*`, end: false }, pathname) != null
  })
}
