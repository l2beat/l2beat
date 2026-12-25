import { Slot } from '@radix-ui/react-slot'
import * as React from 'react'

import {
  type Breakpoint,
  breakpointFromWidth,
  useBreakpoint,
} from '~/hooks/useBreakpoint'
import { cn } from '~/utils/cn'
import { deferModule, useDeferredModule } from '~/utils/deferredModule'
import { ScrollWithGradient } from '../ScrollWithGradient'
import { HorizontalSeparator } from './HorizontalSeparator'

const SIDEBAR_WIDTH = '15rem'
/** Lets the mobile menu buttons point `aria-controls` at the sheet. */
export const MOBILE_SIDEBAR_ID = 'mobile-sidebar'

// Built after hydration, and only below `lg`. Until it is in, the desktop
// sidebar the server rendered stays, hidden at these widths.
const mobileSheet = deferModule(() => import('./MobileSidebarSheet'), {
  start: () =>
    isMobile(breakpointFromWidth(window.innerWidth)) ? 'first' : 'on-use',
})

type SidebarContextProps = {
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)
// Apart from the open state, so the menu's own contents, which only close it,
// don't re-render each time it opens.
const SetSidebarOpenContext = React.createContext<
  ((open: boolean) => void) | null
>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.')
  }

  return context
}

function useSetSidebarOpen() {
  const setOpen = React.useContext(SetSidebarOpenContext)
  if (!setOpen) {
    throw new Error('useSetSidebarOpen must be used within a SidebarProvider.')
  }
  return setOpen
}

function SidebarProvider({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [openMobile, setOpenMobile] = React.useState(false)

  // A tap retries at once if the sheet failed to load, and it opens when in.
  React.useEffect(() => {
    if (openMobile) void mobileSheet.load()
  }, [openMobile])

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      openMobile,
      setOpenMobile,
    }),
    [openMobile],
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <SetSidebarOpenContext.Provider value={setOpenMobile}>
        <div
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            'group/sidebar-wrapper flex min-h-svh w-full flex-col bg-background',
            // A page that brings a `PageBackdrop` gets a stacking context, so the
            // scenery stays above this background and the nav paints none of its own.
            // An attribute, not `:has()`: under `:has()`, a node inserted
            // anywhere on the page restyles all of it.
            'data-with-backdrop:relative data-with-backdrop:isolate',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </SetSidebarOpenContext.Provider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const breakpoint = useBreakpoint()
  const { openMobile, setOpenMobile } = useSidebar()
  const { module: sheet } = useDeferredModule(mobileSheet, {
    enabled: isMobile(breakpoint),
  })

  if (isMobile(breakpoint) && sheet) {
    return (
      <sheet.MobileSidebarSheet open={openMobile} onOpenChange={setOpenMobile}>
        {children}
      </sheet.MobileSidebarSheet>
    )
  }

  return (
    <div className="group hidden text-primary lg:block">
      {/* This is what handles the sidebar gap on desktop */}
      <div className="relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear" />
      <div
        className={cn(
          'fixed inset-y-0 left-0 hidden h-svh w-(--sidebar-width) duration-200 ease-linear md:flex',
          className,
        )}
        {...props}
      >
        <div className="flex size-full flex-col gap-6 bg-background group-data-with-backdrop/sidebar-wrapper:bg-transparent">
          {children}
        </div>
      </div>
    </div>
  )
}

function isMobile(breakpoint: Breakpoint | undefined) {
  return breakpoint === 'xs' || breakpoint === 'sm' || breakpoint === 'md'
}

function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-2 px-5 pt-[18px]', className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-4 px-5 pb-5', className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof HorizontalSeparator>) {
  return (
    <HorizontalSeparator
      className={cn('my-1 max-lg:my-0.5', className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const list = ref.current
    if (!list) return
    // The list shrinks after hydration, when the client-only what's new
    // block mounts under it, so check again whenever its size changes.
    const observer = new ResizeObserver(() => scrollCurrentPageIntoView(list))
    observer.observe(list)
    return () => observer.disconnect()
  }, [])
  return (
    <ScrollWithGradient
      ref={ref}
      className={cn('flex min-h-0 flex-1 flex-col overflow-auto', className)}
      {...props}
    />
  )
}

/**
 * On a short window the current page's link can sit below the fold or under
 * the list's 48px fade, which leaves no sign of where you are. Centring it
 * clears both fades.
 */
function scrollCurrentPageIntoView(list: HTMLElement) {
  // A page's link comes after its group's, so the last match is the page.
  const active = [...list.querySelectorAll('[data-active="true"]')].at(-1)
  if (!active) return
  const listBox = list.getBoundingClientRect()
  const box = active.getBoundingClientRect()
  const fade = 48
  if (box.top >= listBox.top + fade && box.bottom <= listBox.bottom - fade) {
    return
  }
  list.scrollTop += box.top - listBox.top - (listBox.height - box.height) / 2
}

function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'relative flex w-full min-w-0 flex-col gap-1 px-5',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupItem({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('relative font-medium text-sm leading-none', className)}
      {...props}
    />
  )
}

/** A heading over a run of groups, e.g. "And more": sentence case, like the links under it. */
function SidebarGroupLabel({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'pl-1.5 font-medium text-label-value-13 text-secondary',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupLink({
  isActive = false,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  isActive?: boolean
}) {
  return (
    <a
      data-active={isActive}
      className={cn(
        'group flex h-8 w-full items-center gap-2 overflow-hidden rounded-md p-1.5 text-left text-base outline-none ring-brand focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:shrink-0',
        'data-[active=true]:text-nav-active',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupSub({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'ml-3.5 flex min-w-0 translate-x-px flex-col gap-0.5 border-divider border-l py-0.5 pl-[13px]',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupSubButton({
  asChild = false,
  isActive,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  asChild?: boolean
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      data-active={isActive}
      className={cn(
        '-translate-x-px flex h-7 min-w-0 items-center gap-2 overflow-hidden rounded px-2.5 py-1.5 text-primary outline-none ring-brand hover:bg-surface-tertiary hover:text-primary focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:shrink-0 [&>svg]:text-primary',
        'data-[active=true]:bg-brand data-[active=true]:text-primary-invert',
        className,
      )}
      {...props}
    />
  )
}

function SidebarGroupSubLink({
  isActive,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  isActive?: boolean
}) {
  return (
    <a
      data-active={isActive}
      className={cn(
        'font-medium text-label-value-14 max-lg:flex max-lg:h-7 max-lg:items-center',
        'data-[active=true]:text-nav-active',
        className,
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLink,
  SidebarGroupItem,
  SidebarGroupLabel,
  SidebarGroupSub,
  SidebarGroupSubButton,
  SidebarGroupSubLink,
  SidebarProvider,
  SidebarSeparator,
  useSetSidebarOpen,
  useSidebar,
}
