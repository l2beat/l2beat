import * as DialogPrimitive from '@radix-ui/react-dialog'
import type * as React from 'react'

import { CloseIcon } from '~/icons/Close'
import { cn } from '~/utils/cn'

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = ({
  ref,
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogPrimitive.Close>, 'children'>) => (
  <DialogPrimitive.Close
    ref={ref}
    className={cn(
      'after:-inset-2 absolute top-4 right-4 z-50 rounded-sm opacity-70 transition-opacity after:absolute after:content-[""] hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none',
      className,
    )}
    {...props}
  >
    <CloseIcon className="size-4 fill-primary" />
    <span className="sr-only">Close</span>
  </DialogPrimitive.Close>
)
DialogClose.displayName = DialogPrimitive.Close.displayName

const DialogOverlay = ({
  ref,
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-999 bg-overlay data-[state=closed]:animate-out data-[state=open]:animate-in',
      className,
    )}
    {...props}
  />
)
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = ({
  ref,
  className,
  children,
  fullScreen,
  fullScreenMobile,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Full screen at every breakpoint; `fullScreenMobile` only below `md`. */
  fullScreen?: boolean
  fullScreenMobile?: boolean
}) => {
  const isFullScreenOnMobile = fullScreen || fullScreenMobile
  return (
    <DialogPortal>
      {/* iOS Safari tints its toolbars from the topmost fixed layer whose edges
          sit at the screen's edges. Full-screen on mobile therefore stretches
          with `inset-0` (`100vh` overshoots the bottom edge), shows a matching
          overlay, and doesn't fade in from zero, which Safari skips. */}
      <DialogOverlay
        className={cn(
          isFullScreenOnMobile &&
            'max-md:animate-none! max-md:bg-surface-primary',
        )}
      />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          '-translate-x-1/2 -translate-y-1/2 data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-1/2 left-1/2 z-999 grid w-full gap-4 overscroll-none border border-divider bg-surface-secondary p-6 shadow-popover duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in md:rounded-lg',
          isFullScreenOnMobile &&
            'max-md:inset-0 max-md:translate-x-0 max-md:translate-y-0 max-md:animate-none! max-md:rounded-none',
          !isFullScreenOnMobile &&
            'w-[calc(100%-1rem)] max-w-[calc(100vw-1rem)] max-md:w-[calc(100%-1rem)] max-md:rounded-md',
          // A dialog taller than a short screen scrolls instead of running
          // off both edges, where its close button is out of reach. Without a
          // variant, so a dialog's own `max-h-*` or `overflow-*` replaces it.
          !fullScreen && 'max-h-[calc(100dvh-2rem)] overflow-y-auto',
          fullScreenMobile && 'max-md:max-h-none',
          !fullScreen &&
            (fullScreenMobile ? 'md:dialog-in-segment' : 'dialog-in-segment'),
          fullScreen &&
            'inset-0 max-w-none translate-x-0 translate-y-0 rounded-none border-0 md:rounded-none',
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-1.5 text-center sm:text-left',
      className,
    )}
    {...props}
  />
)
DialogHeader.displayName = 'DialogHeader'

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
      className,
    )}
    {...props}
  />
)
DialogFooter.displayName = 'DialogFooter'

const DialogTitle = ({
  ref,
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-bold text-lg leading-none tracking-tight', className)}
    {...props}
  />
)
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = ({
  ref,
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-secondary text-sm', className)}
    {...props}
  />
)
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
