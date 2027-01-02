import { useDevice } from '~/hooks/useDevice'
import { useIsHydrated } from '~/hooks/useIsHydrated'
import { useLocalStorage } from '~/hooks/useLocalStorage'
import { useTracking } from '~/hooks/useTracking'
import { CloseIcon } from '~/icons/Close'
import { cn } from '~/utils/cn'
import { jsonForInlineScript } from '~/utils/jsonForInlineScript'
import { SidebarGroup, SidebarGroupLabel } from '../core/Sidebar'
import { handleWhatsNewBeforeHydration } from './handleWhatsNewBeforeHydration'
import { useWhatsNewItem } from './WhatsNewItemContext'

/**
 * The latest announcement at the bottom of the nav, on every page.
 *
 * Below md it is a row with a thumbnail, at the end of the mobile menu's
 * list. There a full-width image gets cut to a faded strip on most phones,
 * which reads as a rendering bug, not as more to scroll to. From md the menu
 * is as narrow as the desktop nav and keeps the card.
 *
 * Its image is often the largest paint on desktop, so the server renders it
 * rather than leave it to wait for React. Pages are cached at the edge, the
 * same for everyone, so an inline script hides a seen item before it paints.
 */
export function NavWhatsNew({
  onNavigate,
  className,
}: {
  onNavigate: () => void
  className?: string
}) {
  const item = useWhatsNewItem()
  const isHydrated = useIsHydrated()
  const { track } = useTracking()
  const { isDesktop } = useDevice()
  // Opening the item or dismissing it hides it until the next one.
  const storageKey = item ? (`whats-new-${item.id}` as const) : 'whats-new-none'
  const [seen, setSeen] = useLocalStorage(storageKey, false)
  // Until React has hydrated, a seen item has to match the server's markup.
  if (!item || (isHydrated && seen)) {
    return null
  }
  const device = isDesktop ? 'desktop' : 'mobile'
  return (
    // In the mobile menu it ends the list, a section break below the last
    // one; from lg it is pinned under the list.
    <SidebarGroup
      className={cn('max-lg:pt-4', className)}
      // The script sets `hidden`; React would log it in dev.
      suppressHydrationWarning
    >
      {!isHydrated && (
        <script
          ref={takeOverClicks}
          dangerouslySetInnerHTML={{
            __html: `(${handleWhatsNewBeforeHydration.toString()})(document.currentScript, ${jsonForInlineScript(storageKey)})`,
          }}
        />
      )}
      <div className="flex items-center justify-between">
        <SidebarGroupLabel>What&apos;s new</SidebarGroupLabel>
        <button
          type="button"
          onClick={() => {
            track('whatsNewClicked', { device, action: 'close' })
            setSeen(true)
          }}
          aria-label="Dismiss What's new"
          className="-my-1 after:-inset-1 relative grid size-6 place-items-center rounded-md text-secondary transition-colors after:absolute hover:bg-surface-tertiary hover:text-primary"
        >
          <CloseIcon className="size-3 fill-current" />
        </button>
      </div>
      <a
        href={item.href}
        onClick={() => {
          track('whatsNewClicked', { device, action: 'open' })
          setSeen(true)
          onNavigate()
        }}
        className="group/whats-new @container mt-1 flex flex-col gap-2 px-1.5 max-md:mt-2 max-md:flex-row max-md:items-start max-md:gap-3"
      >
        {/* 16:9, its height rounded down to a whole pixel so the text under
            it stays on the pixel grid (plain 16:9 without CSS round()). */}
        {/* Lazy, so it loads only where it shows: not for a seen item, nor
            on phones, where the nav is a closed menu. */}
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          className="aspect-video h-[round(down,56.25cqw,1px)] w-full rounded-md object-cover object-top-left max-md:h-[54px] max-md:w-24 max-md:shrink-0"
        />
        <span className="flex flex-col gap-0.5">
          <span className="font-medium text-sm underline-offset-2 group-hover/whats-new:underline">
            {item.title}
          </span>
          {item.description && (
            <span className="line-clamp-3 text-secondary text-xs leading-normal max-md:line-clamp-2">
              {item.description}
            </span>
          )}
        </span>
      </a>
    </SidebarGroup>
  )
}

/**
 * A ref runs as React's click handlers go live. React removes the script only
 * later, and a click in between would count twice.
 */
function takeOverClicks(script: HTMLScriptElement | null) {
  if (script) script.dataset.reactReady = ''
}
