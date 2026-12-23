export type NavGroup = (
  | {
      type: 'multiple'
      title: string
      match: string
      icon: React.ReactNode
      disableMobileTabs?: boolean
      /** The day this section went live in production: marks it as new for 14 days. */
      launchedOn?: `${number}-${number}-${number}`
      /** Link sections, rendered with a separator between consecutive sections. */
      links: NavLink[][]
    }
  | ({
      type: 'single'
      match: string
      icon: React.ReactNode
    } & NavLink)
) & {
  /** 'more' lists the group under the sidebar's "And more" label. */
  section?: 'more'
}

export interface NavLink {
  title: string
  shortTitle?: string
  href: string
  disabled?: boolean
  /** The day it went live in production: marks it as new for 14 days. */
  launchedOn?: `${number}-${number}-${number}`
  subLinks?: NavLink[]
  exactMatch?: boolean
}
