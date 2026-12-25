import { Drawer } from '@base-ui/react/drawer'
import type { ReactNode } from 'react'
import { MOBILE_SIDEBAR_ID } from './Sidebar'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

export function MobileSidebarSheet({ open, onOpenChange, children }: Props) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="right">
      {/* Mounted and laid out from page load (see `keepRendered`), so
          opening only flips `data-closed` and the slide starts on the next
          frame. Building the menu on tap, and the frames Base UI holds a
          starting style for, made the tap feel unanswered. */}
      <Drawer.Portal keepMounted>
        {/* iPhone Safari tints its toolbars from the backdrop and swaps the
            tint in one frame, so on phones the backdrop matches the sheet and
            nothing animates. The 1% see-through keeps Chrome drawing the page
            beneath, so closing isn't delayed on Android. From `sm` the page
            beside the sheet stays dimmed and iPad Safari leaves its toolbar
            untinted, so the dim fades and the sheet slides; both follow a
            swipe. */}
        <Drawer.Backdrop
          className="fixed inset-0 z-998 bg-black/40 opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-[opacity,visibility] duration-450 ease-drawer data-closed:invisible data-closed:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*300ms)] data-swiping:duration-0 max-sm:bg-background/99 max-sm:transition-none"
          render={keepRendered}
        />
        {/* Hidden once the sheet has slid away: iPhone Duo Safari keeps
            tinting its side status bar and bottom toolbar grey from a sheet
            that is only off-screen. Hidden here, not on the sheet, because
            Safari re-tints only when a fixed element shows or hides. The
            delay runs only on closing, so tablets see the sheet slide out:
            on opening, Base UI focuses the sheet before a transition would
            have made it visible. */}
        <Drawer.Viewport
          className="fixed inset-0 z-999 flex justify-end data-closed:pointer-events-none data-closed:invisible sm:data-closed:transition-[visibility] sm:data-closed:duration-450"
          render={keepRendered}
        >
          {/* From the right, next to the menu button that opens it: the
              whole screen on phones, the desktop sidebar's width from
              tablets up. */}
          <Drawer.Popup
            id={MOBILE_SIDEBAR_ID}
            // Off-screen while closed, and out of reach from the moment it
            // starts closing.
            inert={!open}
            className="h-full w-full bg-background/99 text-primary shadow-lg outline-none transition-transform duration-450 ease-drawer [transform:translateX(var(--drawer-swipe-movement-x))] data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*300ms)] data-swiping:duration-0 max-sm:transition-none sm:max-w-sm md:max-w-60 data-closed:[transform:translateX(100%)] data-ending-style:[transform:translateX(100%)]"
            render={keepRendered}
          >
            <Drawer.Title className="sr-only">Menu</Drawer.Title>
            <div className="flex size-full flex-col gap-4">{children}</div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}

/**
 * Drops the `hidden` Base UI sets on a closed, kept-mounted drawer, which
 * Tailwind's preflight turns into an unbeatable `display: none`. The closed
 * menu stays laid out off-screen, so opening it only slides it in: styling,
 * laying out and painting it on tap stalled its first frames.
 */
function keepRendered({ hidden: _, ...props }: React.ComponentProps<'div'>) {
  return <div {...props} />
}
